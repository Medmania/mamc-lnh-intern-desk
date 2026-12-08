-- ============================================================
-- LNJP LabHub (mini-app) — Supabase RLS for public.profiles
-- Written 2026-12-08
--
-- The client (mini-app/index.html) does four things with this table:
--   1. select('*').eq('id', uid).maybeSingle()      -- own profile on login
--   2. upsert({ id, email, full_name, designation,
--               department, status:'approved',
--               role:'viewer', created_at })         -- onboarding
--   3. select('*').order('created_at')               -- admin panel
--   4. update({ status, role }).eq('id', userId)     -- admin panel buttons
--
-- Steps 2 and 4 run in the browser with the public anon key plus the
-- user's own JWT. Nothing server-side validates them, so without the
-- policies and trigger below any signed-in user can PATCH their own row
-- to {"role":"admin"} and the client's `currentProfile?.role === 'admin'`
-- check will hand them the admin panel.
--
-- Two mechanisms are needed, because RLS alone cannot do this:
--   * RLS decides WHICH ROWS you may touch.
--   * A trigger decides WHICH COLUMNS may change. RLS `with check` cannot
--     see the old row, so it cannot stop `role` changing from viewer to
--     admin while still allowing the row to be updated.
-- ============================================================


-- ------------------------------------------------------------
-- STEP 0 — inspect what is live right now.
-- Run this on its own first and read the output. If you see a policy
-- with qual = 'true' or roles = '{public}', that is your hole and it
-- must be dropped in step 1: policies are OR'd together, so adding
-- stricter ones alongside a permissive one changes nothing.
-- ------------------------------------------------------------
-- select policyname, cmd, roles, qual, with_check
--   from pg_policies
--  where schemaname = 'public' and tablename = 'profiles';


-- ------------------------------------------------------------
-- STEP 1 — start from a known state.
-- Drops EVERY existing policy on public.profiles, then rebuilds.
-- Comment this block out if you would rather drop them by name.
-- ------------------------------------------------------------
do $$
declare p record;
begin
  for p in
    select policyname from pg_policies
     where schemaname = 'public' and tablename = 'profiles'
  loop
    execute format('drop policy if exists %I on public.profiles', p.policyname);
  end loop;
end $$;

alter table public.profiles enable row level security;

-- Deliberately NOT using `force row level security` here. That would make
-- the table owner subject to RLS too, which breaks the SECURITY DEFINER
-- helper in step 2: the helper queries profiles, that query would then
-- re-evaluate the policies, and those policies call the helper — the
-- classic "infinite recursion detected in policy for relation profiles".


-- ------------------------------------------------------------
-- STEP 2 — admin check.
-- SECURITY DEFINER so the lookup inside runs without RLS, which is
-- what avoids the "infinite recursion detected in policy for relation
-- profiles" error you get when a policy on profiles queries profiles.
-- ------------------------------------------------------------
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
      from public.profiles p
     where p.id = auth.uid()
       and p.role = 'admin'
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;


-- ------------------------------------------------------------
-- STEP 3 — row policies.
-- All of them are scoped to `authenticated`: the anon role (a visitor
-- with only the public key, no login) gets nothing at all.
-- ------------------------------------------------------------

-- Read: your own row, or anything if you are an admin.
-- This is the same tightening the Firestore rules got — previously any
-- signed-in user could list every intern's name and email.
create policy "profiles_select_own_or_admin"
  on public.profiles
  for select
  to authenticated
  using (id = auth.uid() or public.is_admin());

-- Create: only your own row, and the id must be your auth uid.
create policy "profiles_insert_self"
  on public.profiles
  for insert
  to authenticated
  with check (id = auth.uid());

-- Update your own row (role/status are pinned by the trigger in step 4).
create policy "profiles_update_self"
  on public.profiles
  for update
  to authenticated
  using (id = auth.uid())
  with check (id = auth.uid());

-- Update anyone, admins only. This is what the admin panel's
-- updateUserRole() needs.
create policy "profiles_update_admin"
  on public.profiles
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- Delete: admins only. The client never deletes, so this is a
-- deliberate "no" for everyone else.
create policy "profiles_delete_admin"
  on public.profiles
  for delete
  to authenticated
  using (public.is_admin());


-- ------------------------------------------------------------
-- STEP 4 — pin the privilege columns.
-- Without this, the update policy above still lets a user rewrite
-- their own role and status, and the insert policy lets them create
-- themselves as an admin.
--
-- Behaviour on INSERT is deliberately identical to what the client
-- already sends (status 'approved', role 'viewer'), so onboarding
-- keeps working exactly as it does today. If you want new accounts
-- to wait for approval, change 'approved' to 'pending' below — the
-- client already gates on status and will show the pending screen.
-- ------------------------------------------------------------
create or replace function public.protect_profile_privileges()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if tg_op = 'INSERT' then
    new.role        := 'viewer';
    new.status      := 'approved';
    new.created_at  := coalesce(new.created_at, now());
    -- Take the email from the verified JWT, never from the request body.
    new.email       := coalesce(auth.jwt() ->> 'email', new.email);
    return new;
  end if;

  -- UPDATE: non-admins cannot change who they are or whether they are
  -- allowed in. Their own edits to full_name / designation / department
  -- still go through.
  --
  -- auth.uid() is null outside a client request: the SQL editor, a
  -- migration, or the service_role key. Those contexts are already
  -- trusted (service_role bypasses RLS entirely), so they are allowed
  -- through. Without this exception the bootstrap in step 7 would
  -- silently revert itself.
  if auth.uid() is not null and not public.is_admin() then
    new.role   := old.role;
    new.status := old.status;
    new.email  := old.email;
    new.id     := old.id;
  end if;

  return new;
end $$;

drop trigger if exists trg_protect_profile_privileges on public.profiles;
create trigger trg_protect_profile_privileges
  before insert or update on public.profiles
  for each row
  execute function public.protect_profile_privileges();


-- ------------------------------------------------------------
-- STEP 5 — optional but cheap: constrain the two values that matter.
-- Run the SELECT first; if it returns rows, fix the data before the
-- constraints go on, or the ALTER will fail.
-- ------------------------------------------------------------
-- select id, role, status from public.profiles
--  where role not in ('viewer','editor','admin')
--     or status not in ('approved','pending','rejected','banned');

-- alter table public.profiles
--   add constraint profiles_role_check
--     check (role in ('viewer','editor','admin'));
-- alter table public.profiles
--   add constraint profiles_status_check
--     check (status in ('approved','pending','rejected','banned'));


-- ------------------------------------------------------------
-- STEP 6 — verify the result.
-- Expect: 5 policies listed, all with roles = {authenticated}, none
-- with qual = true.
-- ------------------------------------------------------------
-- select policyname, cmd, roles, qual, with_check
--   from pg_policies
--  where schemaname = 'public' and tablename = 'profiles'
--  order by cmd, policyname;

-- Expect: t (you are an admin) or f (you are not).
-- select public.is_admin();


-- ------------------------------------------------------------
-- STEP 7 — the manual step that cannot be automated.
-- The first admin has to be created from the SQL editor, because the
-- trigger above will refuse to promote anyone through the client:
--
--   update public.profiles set role = 'admin'
--    where email = 'you@example.com';
--
-- In the SQL editor there is no JWT, so auth.uid() is null and the
-- trigger lets the change through (see the comment in step 4). Through
-- the client, the same statement would be reverted to 'viewer'.
-- ------------------------------------------------------------
