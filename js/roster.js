// ========== CORE HELPERS ==========
function getCoInternsNames(coSnos, userDept, selectedDate, currentSearchedSno) {
  if (!coSnos || coSnos.length === 0) return "";
  const isNightDuty = userDept && userDept.toLowerCase().includes("night");
  const currentSnoNum = Number(currentSearchedSno);
  const wardPartners = coSnos.map(sno => {
    let displayName = "";
    const isNum = !isNaN(sno);
    if (isNum) {
      const intern = interns.find(i => Number(i.sno) === Number(sno));
      displayName = intern ? `${intern.name} (S.No ${sno})` : `S.No ${sno}`;
    } else displayName = sno;
    const isCurrent = isNum && Number(sno) === currentSnoNum;
    return `<span class="partner-chip" ${isCurrent ? 'style="background:rgba(34,197,94,0.3); border-color:#22c55e;"' : ''}>${displayName}</span>`;
  }).join('');
  let resultHtml = `<div class="duty-roster-box"><div class="ward-team-card"><div class="ward-team-header">👥 Co-Interns on Duty (${coSnos.length}):</div><div class="partner-pills">${wardPartners}</div></div>`;
  if (isNightDuty && typeof burariDailyRoster !== 'undefined' && burariDailyRoster[selectedDate]) {
    const dayData = burariDailyRoster[selectedDate];
    const nightInterns = [];
    for (const [snoStr, info] of Object.entries(dayData)) {
      if (info.dept && info.dept.toLowerCase().includes("night")) {
        const isNum = !isNaN(snoStr);
        const snoNum = isNum ? Number(snoStr) : null;
        let internName = snoStr;
        if (isNum) {
          const intern = interns.find(i => Number(i.sno) === snoNum);
          internName = intern ? `${intern.name} (#${snoNum})` : `S.No ${snoNum}`;
        }
        nightInterns.push({ sno: isNum ? snoNum : snoStr, displayName: internName, dept: info.dept, isCurrent: isNum && snoNum === currentSnoNum });
      }
    }
    if (nightInterns.length > 0) {
      resultHtml += `<div class="night-roster-card"><div class="night-roster-header">🌙 Everyone on Night Duty Today (${nightInterns.length}):</div><div class="duty-grid">${nightInterns.map(item => `<div class="duty-item ${item.isCurrent ? 'active-user' : ''}"><span><strong>${item.displayName}</strong></span><span class="duty-dept-tag">${item.dept.replace(/night/i, '').trim()}</span></div>`).join('')}</div></div>`;
    }
  }
  resultHtml += `</div>`;
  return resultHtml;
}

function getPostingForSubdivision(subdiv, weekNum) {
  const weekKey = `Week${weekNum}`;
  return subdivisionRoster[subdiv]?.[weekKey] || 'General Duty';
}

// Some weeks are not ward postings at all: Dermatology, PSM (Burari, periphery
// or FMT) and Forensic. During those the intern holds no unit, so no badge
// should show and they must not appear in any unit list.
// subdivisionRoster carries this per batch per week, and the weeks are
// staggered — the DVL week alone runs C1 in Week14 through C9 in Week26.
const NON_WARD_WEEKS = new Set(['DVL', 'PSM', 'FORENSIC']);

// Readable labels for the weekly posting codes shown on the card.
const WEEKLY_LABELS = {
  DVL: 'Dermatology (DVL)',
  PSM: 'Community Medicine (PSM)',
  FORENSIC: 'Forensic Medicine (FMT)'
};
let _snoBatchMap = null;
function batchOf(sno) {
  if (!_snoBatchMap) {
    _snoBatchMap = new Map();
    (typeof interns !== 'undefined' && Array.isArray(interns) ? interns : [])
      .forEach(i => _snoBatchMap.set(Number(i.sno), i.batch));
  }
  return _snoBatchMap.get(Number(sno)) || null;
}

function weekForDate(dateStr) {
  if (typeof weeksData === 'undefined' || !Array.isArray(weeksData) || !dateStr) return null;
  return weeksData.find(w => dateStr >= w.start && dateStr <= w.end) || null;
}

function isNonWardWeek(sno, dateStr) {
  const batch = batchOf(sno);
  if (!batch) return false;
  const wk = weekForDate(dateStr);
  if (!wk) return false;
  return NON_WARD_WEEKS.has(String(getPostingForSubdivision(batch, wk.wk)).toUpperCase());
}

// kept as the older name used elsewhere
function isDvlWeek(sno, dateStr) { return isNonWardWeek(sno, dateStr); }

// Every posting row covering this person on this date.
// A name chip with the S.No beside it — several interns share a name (two
// Ankit Kumar, two Sakshi, two Nitesh Kumar), so the number is the only way to
// tell them apart in a list.
function dutyNameChip(p) {
  return `<span class="duty-name">${rosterEscapeHtml(p.name)}<span class="duty-sno">${rosterEscapeHtml(String(p.sno))}</span></span>`;
}

// Shift-roster departments use the shift name where other departments use a
// unit, so the card can tell the two apart.
const SHIFT_UNITS = new Set(['Morning', 'Evening', 'Night', 'OPD', 'Ward']);

// Which department a weekly posting code belongs to.
const WEEKLY_DEPT = {
  MED: 'Medicine', SURGERY: 'Surgery', OBSGYNAE: 'ObsGynae', ANAESTHESIA: 'Anaesthesia',
  PEDIATRICS: 'Paediatrics', ENT: 'ENT', OPHTHA: 'Ophtha', ORTHO: 'Ortho',
  PSYCHIATRY: 'Psychiatry', CASUALTY: 'Casualty', RADIOLOGY: 'Radiology',
  'PULM MED': 'Pulm Med'
};

// Two sheets can cover the same day — the Medicine orders and the Surgery Block
// III greyed week overlap for seven days, for instance. Rather than let array
// order decide, prefer the posting that matches the batch's weekly department
// in subdivisionRoster; fall back to the later start, as before.
function pickPosting(rows, sno, dateStr) {
  if (!rows.length) return null;
  if (rows.length === 1) return rows[0];
  const wk = weekForDate(dateStr);
  const code = wk ? String(getPostingForSubdivision(batchOf(sno), wk.wk)).toUpperCase() : '';
  const want = WEEKLY_DEPT[code] || null;
  return rows.reduce((best, r) => {
    const rMatch = want && r.dept === want;
    const bMatch = want && best.dept === want;
    if (rMatch && !bMatch) return r;
    if (rMatch === bMatch && r.start > best.start) return r;
    return best;
  });
}

// Which department the master rotation puts this intern in on this date.
// This is the authority: the department rosters say which UNIT an intern is in,
// not whether they are in the department at all. When a posting runs a week
// past the rotation — a derma week pushing one batch out while the next moves
// in — the rotation wins and the sheet's extra week is ignored.
function weeklyDeptFor(sno, dateStr) {
  const wk = weekForDate(dateStr);
  if (!wk) return null;
  const code = String(getPostingForSubdivision(batchOf(sno), wk.wk)).toUpperCase();
  return WEEKLY_DEPT[code] || null;
}

function postingsFor(sno, dateStr) {
  if (!dateStr || !sno) return [];
  return unitPostingIndex().filter(r => Number(r.sno) === Number(sno) && dateStr >= r.start && dateStr <= r.end);
}

// The posting that counts when two overlap: the one that started most
// recently. This is what makes the Surgery transition week work — six interns
// join Surgery on 03/10 while their Medicine posting nominally runs to 09/10,
// and the later posting is the real one for that week.
// Every posting this person holds on this date, after the department conflict
// is settled. A shift roster can give two — OPD and Night on the same day — so
// callers that want all of them use this rather than getSpecialUnitInfo.
function getDutiesOn(sno, dateStr) {
  const rows = postingsFor(sno, dateStr);
  if (!rows.length) return [];
  if (isNonWardWeek(sno, dateStr)) return [];
  const picked = pickPosting(rows, sno, dateStr);
  const want = weeklyDeptFor(sno, dateStr);
  if (want && picked.dept !== want && rows.some(r => r.dept === want)) return [];
  return rows.filter(r => r.dept === picked.dept)
             .sort((a, b) => String(a.unit).localeCompare(String(b.unit)));
}

function getSpecialUnitInfo(sno, dateStr) {
  const rows = postingsFor(sno, dateStr);
  if (!rows.length) return null;
  if (isNonWardWeek(sno, dateStr)) return null;
  const picked = pickPosting(rows, sno, dateStr);
  const want = weeklyDeptFor(sno, dateStr);
  // Suppress only when the rotation's department actually has a roster for this
  // person that day. Otherwise the row is the only information we hold and
  // hiding it would leave a blank where there is real data.
  if (want && picked.dept !== want && rows.some(r => r.dept === want)) return null;
  // Only ObsGynae's rows carry an incharge; fill the rest from the schedule so
  // the badge can show the unit head for every department.
  const out = Object.assign({}, picked);
  if (!out.incharge) out.incharge = inchargeFromSchedule(out.dept, out.unit);
  return out;
}

// ============================================================
// UNIT POSTINGS — who is posted in which unit, on a given date.
//
// The unit data lives in several arrays in data/data_units.js, each entry:
//   { sno: 149, start: "2026-08-22", end: "2026-10-09",
//     dept: "ObsGynae", unit: "Unit 1", incharge: "Dr. Latika Sahu",
//     co_snos: [150, 151] }        <- co_snos is optional
//
// Every array below is read, in this order, and the first entry that covers
// a date wins. To add a new array, add one line to unitPostingSources().
// New data can also simply go into data/data_postings.js as `unitPostings`.
// ============================================================
const DEPT_ROSTER_KEYS = {
  medicine: 'Medicine',
  surgery: 'Surgery',
  gynae: 'ObsGynae',
  peds_med: 'Paediatrics'
};

function unitPostingSources() {
  const srcs = [];
  const add = (name, value) => {
    if (typeof value !== 'undefined' && Array.isArray(value)) srcs.push({ name, rows: value });
  };
  // `const` at the top level of a <script> is not a property of window, so
  // each source has to be named explicitly here rather than discovered.
  try { add('unitPostings', typeof unitPostings !== 'undefined' ? unitPostings : undefined); } catch (e) {}
  try { add('obsGynaeCorrigendum_22Aug_03Oct', typeof obsGynaeCorrigendum_22Aug_03Oct !== 'undefined' ? obsGynaeCorrigendum_22Aug_03Oct : undefined); } catch (e) {}
  try { add('surgeryBlockI', typeof surgeryBlockI !== 'undefined' ? surgeryBlockI : undefined); } catch (e) {}
  try { add('medicine_C7_C12_03Oct_20Nov', typeof medicine_C7_C12_03Oct_20Nov !== 'undefined' ? medicine_C7_C12_03Oct_20Nov : undefined); } catch (e) {}
  try { add('specialUnitRoster', typeof specialUnitRoster !== 'undefined' ? specialUnitRoster : undefined); } catch (e) {}
  return srcs;
}

// Flattened, de-duplicated view of every posting row. Cached; the data files
// are static, so there is nothing to invalidate.
let _unitPostingIndex = null;
function unitPostingIndex() {
  if (_unitPostingIndex) return _unitPostingIndex;
  const seen = new Set();
  const rows = [];
  unitPostingSources().forEach(src => {
    src.rows.forEach(r => {
      if (!r || r.sno == null || !r.unit || !r.start || !r.end) return;
      const key = [r.sno, r.start, r.end, r.dept, r.unit].join('|');
      if (seen.has(key)) return;
      seen.add(key);
      rows.push(r);
    });
  });
  _unitPostingIndex = rows;
  return rows;
}

// Reads the unit out of a Schedule tab title, in any of the shapes the data
// actually uses:
//   "Unit 1 <span>(Dr. Anurag Rohatgi)</span>"      (Medicine)
//   "Surgery Unit 1 <span>(Dr. C.B. Singh)</span>"  (Surgery)
//   "Unit I <span>(Dr. Latika Sahu)</span>"         (Obs & Gynae, roman)
// Returns "Unit 1" in every case, which is the form used in the posting data.
// Clinic rows with no unit number return null and simply get no intern list.
// Paediatrics has no numbered units — the WARD is the unit, and the schedule
// carries it in the location ("OPD (Rooms 517...) Ward: Ward 13B") rather than
// in the title. Matches only the structured "Ward: 13B" form, so a passing
// mention like "(Near Ward 13B Area)" does not attach a roster.
function unitKeyFromWard(text) {
  const plain = String(text || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ');
  const m = plain.match(/\bWard\s*:\s*(?:Ward\s*)?([0-9]{1,2}\s*[A-Z]?)\b/i);
  if (!m) return null;
  return m[1].replace(/\s+/g, '').toUpperCase();
}

function unitKeyFromTitle(title) {
  const text = String(title || '').replace(/<[^>]*>/g, ' ');
  // The letter form needs a real space and a capital: without that, "Wards &
  // Units" matches as "Unit" + "s" and every ward row claims "Unit S".
  const mLetter = text.match(/\bUnit\s+([A-Z])\b/);
  if (mLetter && !/^[IVX]$/.test(mLetter[1])) {
    // Psychiatry names its units A and B rather than 1 and 2
    return 'Unit ' + mLetter[1];
  }
  const m = text.match(/\bUnit\s*([0-9]{1,2}|[IVX]{1,4})\b/i);
  if (!m) return null;
  const token = m[1];
  let n;
  if (/^[0-9]+$/.test(token)) {
    n = parseInt(token, 10);
  } else {
    const value = { I: 1, V: 5, X: 10 };
    const up = token.toUpperCase();
    n = 0;
    for (let i = 0; i < up.length; i++) {
      const cur = value[up[i]] || 0;
      const next = value[up[i + 1]] || 0;
      n += cur < next ? -cur : cur;
    }
  }
  return n > 0 ? `Unit ${n}` : null;
}

// Unit postings are for signed-in users only; the Schedule tab is public.
function isLoggedIn() {
  try {
    return typeof currentUser !== 'undefined' && !!currentUser;
  } catch (e) {
    return false;
  }
}

function rosterEscapeHtml(v) {
  return String(v == null ? '' : v)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

// The department writes an intern's batch year into their name for the few who
// are not 2021 batch — "Arpit Yadav (20)", "Deepak Kumar Meena (19)". It stays
// in the stored name but is not shown: the S.No beside the name already
// identifies the person, and two bare numbers side by side only confuse.
function displayName(raw) {
  return String(raw || '').replace(/\s*\(\d+\)\s*$/, '').trim();
}

function internNameFor(sno) {
  const list = (typeof interns !== 'undefined' && Array.isArray(interns)) ? interns : [];
  const hit = list.find(x => Number(x.sno) === Number(sno));
  return hit ? displayName(hit.name) : `S.No ${sno}`;
}

// Resolves a deptSchedules id to the `dept` value used in the roster data.
function resolveRosterDept(deptId, deptName) {
  if (!deptId && !deptName) return null;
  if (DEPT_ROSTER_KEYS[deptId]) return DEPT_ROSTER_KEYS[deptId];
  const known = [...new Set(unitPostingIndex().map(r => r.dept).filter(Boolean))];
  const id = String(deptId || '').toLowerCase();
  const nm = String(deptName || '').toLowerCase();
  return known.find(d => d.toLowerCase() === id)
      || known.find(d => d.toLowerCase() === nm)
      || null;
}

// Everyone the data places in this unit on this date, sorted by S.No.
// Each person counts once: their winning posting for the date is resolved
// first, so someone mid-transition between two departments appears only in
// the unit they have actually moved to.
// Only ObsGynae's posting rows carry an incharge. Every other department
// already has the consultant in its schedule title ("Unit 2 (Dr. H.C. Taneja)"),
// so read it from there instead of leaving the badge bare.
const DEPT_TO_SCHEDULE = {
  Medicine: 'medicine',
  Surgery: 'surgery',
  ENT: 'ent',
  Ortho: 'ortho',
  ObsGynae: 'gynae',
  Paediatrics: 'peds_med',
  Anaesthesia: 'anaesthesia',
  Psychiatry: 'gbp_psychiatry'
};

function inchargeFromSchedule(dept, unit) {
  if (!dept || !unit) return '';
  const catId = DEPT_TO_SCHEDULE[dept];
  if (!catId || typeof deptSchedules === 'undefined' || !Array.isArray(deptSchedules)) return '';
  const cat = deptSchedules.find(c => c.id === catId);
  if (!cat) return '';

  for (let i = 0; i < cat.units.length; i++) {
    const u = cat.units[i];
    const key = unitKeyFromTitle(u.title) || unitKeyFromWard(u.location);
    if (key !== unit) continue;

    const plain = String(u.title).replace(/<[^>]*>/g, ' ');
    const m = plain.match(/\(([^)]+)\)/);
    if (!m) continue;

    // Anaesthesia lists six consultants per unit; keep the badge short.
    const names = m[1].split(',').map(x => x.trim()).filter(Boolean);
    if (names.length > 1) return names[0] + ' +' + (names.length - 1);
    return names[0];
  }
  return '';
}

function getUnitInterns(deptKey, unitLabel, dateStr) {
  if (!deptKey || !unitLabel || !dateStr) return [];
  const bySno = new Map();
  unitPostingIndex().forEach(r => {
    if (!(dateStr >= r.start && dateStr <= r.end)) return;
    const sno = Number(r.sno);
    if (!bySno.has(sno)) bySno.set(sno, []);
    bySno.get(sno).push(r);
  });
  const winners = new Map();
  bySno.forEach((rows, sno) => {
    const picked = pickPosting(rows, sno, dateStr);
    if (!picked) return;
    // keep every row of the winning department: a shift roster can give two
    winners.set(sno, rows.filter(r => r.dept === picked.dept));
  });
  const out = [];
  winners.forEach((rows, sno) => {
    const hit = rows.find(r => r.dept === deptKey && r.unit === unitLabel);
    if (!hit) return;
    if (isNonWardWeek(sno, dateStr)) return;   // not a ward week (DVL / PSM / Forensic)
    const want = weeklyDeptFor(sno, dateStr);
    if (want && want !== hit.dept) {
      const alt = postingsFor(sno, dateStr).some(x => x.dept === want);
      if (alt) return;                          // the rotation has a roster elsewhere
    }
    out.push({ sno, name: internNameFor(sno), incharge: hit.incharge || inchargeFromSchedule(hit.dept, hit.unit) });
  });
  return out.sort((a, b) => a.sno - b.sno);
}

// Co-interns for one person on a date. An explicit co_snos list on their
// posting entry wins; otherwise fall back to whoever else the data places in
// the same unit that day. Returns names: [] when the data has nothing.
function getCoInternsFor(sno, dateStr) {
  const me = getSpecialUnitInfo(sno, dateStr);
  if (!me) return { unit: null, incharge: null, names: [], source: null };

  if (Array.isArray(me.co_snos) && me.co_snos.length) {
    return {
      unit: me.unit || null,
      incharge: me.incharge || inchargeFromSchedule(me.dept, me.unit) || null,
      names: me.co_snos.filter(x => Number(x) !== Number(sno)).map(internNameFor),
      source: 'data'
    };
  }

  const others = getUnitInterns(me.dept, me.unit, dateStr).filter(p => p.sno !== Number(sno));
  return {
    unit: me.unit || null,
    incharge: me.incharge || null,
    names: others.map(p => p.name),
    source: others.length ? 'unit' : null
  };
}

// ============================================================
// BURARI (PSM) — daily duty roster
//
// Burari issues its own serial numbers for each batch; data_burari_c.js
// already resolves them to LNJP S.No, so everything here works on S.No.
// The block's working days are the keys of burariDailyRoster inside the
// block range. Anyone absent from a working day is either on periphery
// (data_periphery.js) or on their FMT week — that is how FMT is derived,
// with no separate dataset.
// ============================================================
const BURARI_DEPTS = [
  'Medicine OPD', 'Psychiatry', 'Dermatology', 'Medicine Ward', 'Surgery OPD',
  'ENT', 'Ophthalmology', 'Orthopaedics', 'Obstetrics & Gynaecology OPD',
  'Labour Room', 'Paediatrics', 'HPU', 'Operation Theatre', 'ICU', 'Casualty'
];

function burariBlockMeta() {
  return (typeof burariBlock !== 'undefined' && burariBlock) ? burariBlock : null;
}

function isBurariBlockDate(dateStr) {
  const b = burariBlockMeta();
  return !!(b && dateStr && dateStr >= b.start && dateStr <= b.end);
}

function burariDayMap(dateStr) {
  if (typeof burariDailyRoster === 'undefined' || !burariDailyRoster) return null;
  return burariDailyRoster[dateStr] || null;
}

function peripheryFor(batch, dateStr) {
  if (typeof peripheryRosterMap === 'undefined' || !peripheryRosterMap || !batch) return null;
  const list = peripheryRosterMap[batch];
  if (!list) return null;
  return list.find(p => dateStr >= p.start && dateStr <= p.end) || null;
}

// Everyone on a given Burari duty on a given date.
function burariDeptInterns(dept, dateStr) {
  const dayMap = burariDayMap(dateStr);
  if (!dayMap) return [];
  const out = [];
  Object.keys(dayMap).forEach(k => {
    const e = dayMap[k];
    if (e && e.dept === dept) out.push({ sno: Number(k), name: internNameFor(k) });
  });
  return out.sort((a, b) => a.sno - b.sno);
}

// Where is this intern on this date? burari / periphery / fmt / off
function burariPostingFor(sno, dateStr) {
  if (!isBurariBlockDate(dateStr)) return null;
  const b = burariBlockMeta();
  const who = (typeof interns !== 'undefined' && Array.isArray(interns))
    ? interns.find(i => Number(i.sno) === Number(sno)) : null;
  if (!who || (b.batches && !b.batches.includes(who.batch))) return null;
  const dayMap = burariDayMap(dateStr);
  if (!dayMap) return { kind: 'off' };
  const info = dayMap[String(sno)] || dayMap[sno];
  if (info && info.dept) return { kind: 'burari', dept: info.dept, co_snos: info.co_snos || [] };
  const per = peripheryFor(who.batch, dateStr);
  if (per) return { kind: 'periphery', center: per.center };
  return { kind: 'fmt' };
}

// Every Burari duty this intern has in the block, oldest first.
function burariBlockDuties(sno) {
  const b = burariBlockMeta();
  if (!b || typeof burariDailyRoster === 'undefined' || !burariDailyRoster) return [];
  const out = [];
  Object.keys(burariDailyRoster).sort().forEach(dateStr => {
    if (dateStr < b.start || dateStr > b.end) return;
    const info = burariDailyRoster[dateStr][String(sno)];
    if (info && info.dept) out.push({ date: dateStr, dept: info.dept, co_snos: info.co_snos || [] });
  });
  return out;
}

// The block's periphery windows and FMT week for one intern, as ranges.
function burariBlockSpans(sno) {
  const b = burariBlockMeta();
  if (!b) return { periphery: [], fmt: [] };
  const intern = (typeof interns !== 'undefined' && Array.isArray(interns))
    ? interns.find(i => Number(i.sno) === Number(sno)) : null;
  if (!intern || (b.batches && !b.batches.includes(intern.batch))) return { periphery: [], fmt: [] };

  const periphery = ((typeof peripheryRosterMap !== 'undefined' && peripheryRosterMap[intern.batch]) || [])
    .filter(p => p.end >= b.start && p.start <= b.end)
    .map(p => ({ start: p.start < b.start ? b.start : p.start, end: p.end > b.end ? b.end : p.end, center: p.center }));

  const fmt = [];
  let run = null;
  Object.keys(burariDailyRoster).sort().forEach(dateStr => {
    if (dateStr < b.start || dateStr > b.end) return;
    const onBurari = !!burariDailyRoster[dateStr][String(sno)];
    const onPeriphery = !!peripheryFor(intern.batch, dateStr);
    if (!onBurari && !onPeriphery) {
      if (run && new Date(dateStr) - new Date(run.end) <= 4 * 864e5) run.end = dateStr;
      else { run = { start: dateStr, end: dateStr }; fmt.push(run); }
    } else { run = null; }
  });
  return { periphery, fmt };
}

// Past and future duties inside the current PSM block, for the person card.
// The selected date is shown on its own with co-interns; the rest of the block
// sits in a fixed-height scroll box so the card does not become a wall of dates.
function burariBlockSectionHtml(sno, selectedDate) {
  if (!isLoggedIn() || !isBurariBlockDate(selectedDate)) return '';
  const b = burariBlockMeta();
  const duties = burariBlockDuties(sno);
  const spans = burariBlockSpans(sno);
  const cur = burariPostingFor(sno, selectedDate);
  if (!duties.length && !spans.periphery.length && !spans.fmt.length) return '';

  const label = (txt) => `<div style="font-size:10.5px;font-weight:800;letter-spacing:.5px;text-transform:uppercase;color:var(--text-muted)">${txt}</div>`;
  let now = '';

  if (!cur || cur.kind === 'off') {
    now = `<div style="background:var(--box-bg);border:1px solid var(--border);border-radius:14px;padding:12px 14px">
      ${label(formatDateShort(selectedDate))}
      <div style="font-size:15px;font-weight:800;margin-top:3px">No duty — Sunday or holiday</div>
    </div>`;
  } else if (cur.kind === 'burari') {
    const co = (cur.co_snos || []).filter(x => Number(x) !== Number(sno)).map(internNameFor);
    now = `<div style="background:rgba(22,163,74,0.08);border:1.5px solid rgba(22,163,74,0.35);border-radius:14px;padding:12px 14px">
      ${label('On duty ' + formatDateShort(selectedDate))}
      <div style="font-size:17px;font-weight:800;margin-top:3px;color:var(--text)">🏥 ${rosterEscapeHtml(cur.dept)}</div>
      ${co.length ? `<div style="font-size:12px;font-weight:800;margin-top:10px;color:#16a34a">🤝 With you (${co.length}):</div>
        <div class="partner-pills" style="margin-top:6px">${co.map(n => `<span class="partner-chip">${rosterEscapeHtml(n)}</span>`).join('')}</div>` : ''}
    </div>`;
  } else if (cur.kind === 'periphery') {
    now = `<div style="background:rgba(2,132,199,0.08);border:1.5px solid rgba(2,132,199,0.35);border-radius:14px;padding:12px 14px">
      ${label('On duty ' + formatDateShort(selectedDate))}
      <div style="font-size:16px;font-weight:800;margin-top:3px">🚌 Periphery — ${rosterEscapeHtml(cur.center)}</div>
    </div>`;
  } else if (cur.kind === 'fmt') {
    now = `<div style="background:rgba(245,158,11,0.10);border:1.5px solid rgba(245,158,11,0.35);border-radius:14px;padding:12px 14px">
      ${label('On duty ' + formatDateShort(selectedDate))}
      <div style="font-size:16px;font-weight:800;margin-top:3px">🔬 FMT — Forensic Medicine</div>
    </div>`;
  }

  // One row per duty, the current one marked so the box can open on it. Each
  // row carries the co-interns for that day, which is the thing you actually
  // want to know — who else is on with you.
  const rows = duties.map(d => {
    const isCur = d.date === selectedDate;
    const co = (d.co_snos || []).filter(x => Number(x) !== Number(sno)).map(internNameFor);
    const shown = co.slice(0, 3);
    const extra = co.length - shown.length;
    const coLine = co.length
      ? `with ${shown.map(n => rosterEscapeHtml(n)).join(', ')}${extra > 0 ? ` +${extra}` : ''}`
      : 'alone';
    return `<div class="duty-line${isCur ? ' is-current' : ''}" data-date="${d.date}"${isCur ? ' data-cur="1"' : ''}>
      <div class="duty-line-top">
        <span class="duty-line-date">${formatDateShort(d.date)}</span>
        <span class="duty-line-dept">${rosterEscapeHtml(d.dept)}</span>
      </div>
      <div class="duty-line-co">${coLine}</div>
    </div>`;
  }).join('');

  const per = spans.periphery.map(x =>
    `<span class="timeline-day-chip"><span class="dlabel">${formatDateShort(x.start)}–${formatDateShort(x.end)}</span> ${rosterEscapeHtml(x.center)}</span>`).join('');
  const fmt = spans.fmt.map(x =>
    `<span class="timeline-day-chip pdo"><span class="dlabel">${formatDateShort(x.start)}–${formatDateShort(x.end)}</span> FMT</span>`).join('');

  return `
    <div style="margin-top:14px">
      ${now}
      <div style="display:flex;justify-content:space-between;align-items:baseline;margin-top:14px">
        <div style="font-size:12.5px;font-weight:800;color:var(--text)">📅 All ${duties.length} duties this block</div>
        <div style="font-size:11px;color:var(--text-muted)">${formatDateShort(b.start)} – ${formatDateShort(b.end)}</div>
      </div>
      <div class="timeline-burari-days" style="display:block;position:relative;max-height:230px;overflow-y:auto;overscroll-behavior:contain;padding:8px;margin-top:8px;border:1px solid var(--border);border-radius:12px;background:var(--box-bg)">
        ${rows || '<div style="color:var(--text-muted);font-size:12px;padding:4px">No Burari duties in this block</div>'}
      </div>
      ${per ? `<div style="font-size:12px;font-weight:800;margin-top:12px;color:var(--text)">🚌 Periphery</div><div class="timeline-burari-days" style="margin-top:6px">${per}</div>` : ''}
      ${fmt ? `<div style="font-size:12px;font-weight:800;margin-top:12px;color:var(--text)">🔬 FMT (Forensic Medicine)</div><div class="timeline-burari-days" style="margin-top:6px">${fmt}</div>` : ''}
    </div>`;
}

// A scrollable list of every day of a shift posting, the current one centred.
// Casualty and Pulmonary Medicine change shift daily, so the intern wants the
// fortnight, not just today. Unit-based departments are skipped: their posting
// does not vary by day, so a list would just repeat one line.
// Psychiatry puts one intern from each unit on duty each day, which is not the
// same as the unit they are posted in. Reads the separate roster and says who
// has it.
function psychiatryDutyHtml(sno, dateStr) {
  if (typeof psychiatryDuty === 'undefined' || !psychiatryDuty) return '';
  const day = psychiatryDuty[dateStr];
  if (!day) return '';
  const me = getSpecialUnitInfo(sno, dateStr);
  if (!me || me.dept !== 'Psychiatry') return '';
  const letter = String(me.unit || '').replace(/^Unit\s*/i, '').trim().toUpperCase();
  const dutySno = day[letter];
  if (!dutySno) return '';
  const mine = Number(dutySno) === Number(sno);
  return `<div style="margin-top:8px;background:${mine ? 'rgba(34,197,94,0.12)' : 'var(--box-bg)'};border:1px solid ${mine ? 'rgba(34,197,94,0.45)' : 'var(--border)'};border-radius:11px;padding:8px 11px">
    <div style="font-size:10.5px;font-weight:800;letter-spacing:.4px;text-transform:uppercase;color:var(--text-muted)">🩺 ${rosterEscapeHtml(me.unit)} duty · ${formatDateShort(dateStr)}</div>
    <div style="font-size:13px;font-weight:800;color:var(--text);margin-top:2px">${rosterEscapeHtml(internNameFor(dutySno))}${mine ? ' <span style="color:#16a34a">— that\'s you</span>' : ''}</div>
  </div>`;
}

function shiftDutyTimelineHtml(sno, dateStr) {
  if (!isLoggedIn()) return '';

  const all = unitPostingIndex().filter(r =>
    Number(r.sno) === Number(sno) && SHIFT_UNITS.has(String(r.unit)));
  if (!all.length) return '';

  // Consecutive duty days form one posting; a gap of more than ten days starts
  // another, so Casualty's October order and its November order stay apart.
  function blocksOf(rows) {
    const sorted = rows.slice().sort((a, b) => a.start < b.start ? -1 : 1);
    const out = [];
    sorted.forEach(r => {
      const last = out[out.length - 1];
      const gap = last ? (new Date(r.start) - new Date(last.end)) / 86400000 : 0;
      if (last && gap <= 10) {
        if (r.end > last.end) last.end = r.end;
      } else {
        out.push({ dept: r.dept, start: r.start, end: r.end });
      }
    });
    return out;
  }

  // Only the block that actually covers the chosen date. The old code fell
  // back to the next block, then to the last one, which is how a finished
  // posting kept showing: on 19/12 the intern had moved to Psychiatry, so
  // Pulm Med (ended 18/12) was the last block and got displayed as if current.
  const hisBlocks = blocksOf(all);
  const win = hisBlocks.find(b => dateStr >= b.start && dateStr <= b.end);
  if (!win) return '';

  // Show the department's posting period, not his own sparse days: he is in
  // Pulm Med for the fortnight even if his first shift is on day four.
  const deptBlocks = blocksOf(unitPostingIndex().filter(r => r.dept === win.dept));
  const deptWin = deptBlocks.find(b => !(b.end < win.start || b.start > win.end));
  const start = deptWin ? deptWin.start : win.start;
  const end = deptWin ? deptWin.end : win.end;

  const dayList = [];
  const d = new Date(start + 'T00:00:00');
  const stop = new Date(end + 'T00:00:00');
  while (d <= stop) {
    const iso = d.toISOString().slice(0, 10);
    const shifts = getDutiesOn(sno, iso).filter(x => SHIFT_UNITS.has(String(x.unit)));
    if (shifts.length) {
      const co = new Set();
      shifts.forEach(sh => getUnitInterns(sh.dept, sh.unit, iso).forEach(p => {
        if (Number(p.sno) !== Number(sno)) co.add(p.name);
      }));
      dayList.push({ date: iso, label: shifts.map(x => x.unit).join(' + '), co: [...co] });
    }
    d.setDate(d.getDate() + 1);
  }
  if (!dayList.length) return '';

  const rows = dayList.map(x => {
    const isCur = x.date === dateStr;
    const shown = x.co.slice(0, 3);
    const extra = x.co.length - shown.length;
    const coLine = x.co.length
      ? `with ${shown.map(rosterEscapeHtml).join(', ')}${extra > 0 ? ` +${extra}` : ''}`
      : 'alone';
    return `<div class="duty-line${isCur ? ' is-current' : ''}" data-date="${x.date}"${isCur ? ' data-cur="1"' : ''}>
      <div class="duty-line-top">
        <span class="duty-line-date">${formatDateShort(x.date)}</span>
        <span class="duty-line-dept">${rosterEscapeHtml(x.label)}</span>
      </div>
      <div class="duty-line-co">${coLine}</div>
    </div>`;
  }).join('');

  return `<div style="margin-top:12px">
    <div style="display:flex;justify-content:space-between;align-items:baseline">
      <div style="font-size:12.5px;font-weight:800;color:var(--text)">📅 ${rosterEscapeHtml(win.dept)} — your ${dayList.length} duty days</div>
      <div style="font-size:11px;color:var(--text-muted)">${formatDateShort(start)} – ${formatDateShort(end)}</div>
    </div>
    <div class="timeline-burari-days" style="display:block;position:relative;max-height:230px;overflow-y:auto;overscroll-behavior:contain;padding:8px;margin-top:8px;border:1px solid var(--border);border-radius:12px;background:var(--box-bg)">${rows}</div>
  </div>`;
}

// Departments that roster SHIFTS instead of units (Casualty, Pulmonary
// Medicine) get a shift-by-shift view for the chosen date. Returns null when
// the department is not one of those, so the normal roster branch runs.
function shiftDeptViewHtml(dept, dateStr) {
  const rows = unitPostingIndex().filter(r => r.dept === dept && dateStr >= r.start && dateStr <= r.end);
  if (!rows.length) return null;
  const shifts = [...new Set(rows.map(r => r.unit))];
  if (!shifts.every(u => SHIFT_UNITS.has(u))) return null;

  // keep the order the department prints them in (Morning/Evening/Night,
  // OPD/Ward/Night) rather than forcing one list onto both

  if (!isLoggedIn()) {
    return `<div class="result-card duty-card">
      <div class="duty-card-head">
        <div class="duty-card-title">🏥 ${rosterEscapeHtml(dept)}</div>
        <div class="duty-card-sub">${formatDateShort(dateStr)}</div>
      </div>
      <div class="duty-locked">🔒 Log in to see which interns are on each shift.</div>
    </div>`;
  }

  const shiftNote = { Morning: '9am–3pm', Evening: '3pm–9pm', Night: '9pm–9am', OPD: '9am–1pm', Ward: '8am–8pm' };
  let html = `
    <div class="result-card duty-card">
      <div class="duty-card-head">
        <div class="duty-card-title">🏥 ${rosterEscapeHtml(dept)} — Duty Roster</div>
        <div class="duty-card-sub">${formatDateShort(dateStr)}</div>
      </div>`;

  shifts.forEach(sh => {
    const posted = getUnitInterns(dept, sh, dateStr);
    html += `
      <div class="duty-row${posted.length ? '' : ' duty-row-empty'}">
        <div class="duty-row-head">
          <span class="duty-row-name">${rosterEscapeHtml(sh)}${shiftNote[sh] ? ` <span style="font-weight:600;color:var(--text-muted)">${shiftNote[sh]}</span>` : ''}</span>
        </div>
        ${posted.length
          ? `<div class="duty-names">${posted.map(dutyNameChip).join('')}</div>`
          : '<div class="duty-none">Nobody on this shift</div>'}
      </div>`;
  });
  return html + '</div>';
}

// The Burari tab: one collapsible block per duty, with who is posted there.
function burariDeptViewHtml(dateStr) {
  if (!isBurariBlockDate(dateStr)) {
    const b = burariBlockMeta();
    const range = b ? `${formatDateShort(b.start)} to ${formatDateShort(b.end)}` : '';
    return `<p style="padding:16px;color:var(--text-muted);text-align:center">
      No Burari roster for ${formatDateShort(dateStr)}. The current PSM block runs ${range}.</p>`;
  }
  const dayMap = burariDayMap(dateStr);
  if (!dayMap) {
    return `<p style="padding:16px;color:var(--text-muted);text-align:center">
      No duties on ${formatDateShort(dateStr)} — Sunday or holiday.</p>`;
  }
  if (!isLoggedIn()) {
    return `<div class="result-card duty-card">
      <div class="duty-card-head">
        <div class="duty-card-title">🏥 Burari Hospital</div>
        <div class="duty-card-sub">${formatDateShort(dateStr)}</div>
      </div>
      <div class="duty-locked">🔒 Log in to see which interns are posted on each duty.</div>
    </div>`;
  }

  const b = burariBlockMeta();
  const total = Object.keys(dayMap).length;
  let html = `
    <div class="result-card duty-card">
      <div class="duty-card-head">
        <div class="duty-card-title">🏥 Burari Hospital — Duty Roster</div>
        <div class="duty-card-sub">${formatDateShort(dateStr)}</div>
      </div>`;

  BURARI_DEPTS.forEach(dept => {
    const posted = burariDeptInterns(dept, dateStr);
    html += `
      <div class="duty-row${posted.length ? '' : ' duty-row-empty'}">
        <div class="duty-row-head">
          <span class="duty-row-name">${rosterEscapeHtml(dept)}</span>
        </div>
        ${posted.length
          ? `<div class="duty-names">${posted.map(dutyNameChip).join('')}</div>`
          : '<div class="duty-none">Nobody posted</div>'}
      </div>`;
  });
  return html + '</div>';
}

function formatDateShort(dateStr) {
  if (!dateStr) return "";
  const [year, month, day] = dateStr.split("-");
  return `${day}/${month}/${year.slice(2)}`;
}

function getBurariDutiesForWeek(sno, weekStart, weekEnd) {
  if (typeof burariDailyRoster === 'undefined' || !burariDailyRoster || !sno || !weekStart || !weekEnd) return [];
  const duties = [];
  const cur = new Date(weekStart + 'T00:00:00');
  const end = new Date(weekEnd + 'T00:00:00');
  const snoKey = String(sno);
  const snoNum = Number(sno);
  while (cur <= end) {
    const y = cur.getFullYear();
    const m = String(cur.getMonth() + 1).padStart(2, '0');
    const d = String(cur.getDate()).padStart(2, '0');
    const dateStr = `${y}-${m}-${d}`;
    const dayMap = burariDailyRoster[dateStr];
    if (dayMap) {
      const info = dayMap[snoKey] || dayMap[snoNum] || dayMap[sno];
      if (info && info.dept) duties.push({ date: dateStr, dept: info.dept, co_snos: info.co_snos || [] });
    }
    cur.setDate(cur.getDate() + 1);
  }
  return duties;
}

function renderBurariWeekBreakdown(sno, weekStart, weekEnd) {
  const duties = getBurariDutiesForWeek(sno, weekStart, weekEnd);
  if (!duties.length) return '<div class="timeline-burari-empty">Daily Burari roster not yet updated for this week</div>';
  const chips = duties.map(du => {
    const low = (du.dept || '').toLowerCase();
    let cls = 'timeline-day-chip';
    if (low.includes('night')) cls += ' night';
    else if (low.includes('pdo')) cls += ' pdo';
    return `<span class="${cls}"><span class="dlabel">${formatDateShort(du.date)}</span> ${du.dept}</span>`;
  }).join('');
  return `<div class="timeline-burari-days">${chips}</div>`;
}

function getSelectedWeek() {
  const selectedDate = document.getElementById('dutyDate')?.value || "2026-05-23";
  for (let w of weeksData) {
    if (selectedDate >= w.start && selectedDate <= w.end) return w;
  }
  return weeksData[0];
}

window.onload = async function() {
  setTodayDate();
  renderUserHistory();
  if (typeof loadRemoteWhatsNew === 'function') await loadRemoteWhatsNew();
  if (typeof loadExtraFaqs === 'function') await loadExtraFaqs();
  if (typeof checkForSiteUpdate === 'function') checkForSiteUpdate();
};

// ========== REDESIGNED COMPACT SMART SEARCH ==========
// Centres the scroll box on the chosen day — or the next one coming up, so an
// intern on periphery or a holiday still lands near "now".
function scrollDutyBoxesIntoView(root, selectedDate) {
  if (!root) return;
  root.querySelectorAll('.timeline-burari-days').forEach(box => {
    const cur = box.querySelector('.duty-line[data-cur="1"]')
      || [...box.querySelectorAll('.duty-line')].find(el => el.dataset.date > selectedDate);
    if (!cur) return;
    // measured, not offsetTop: offsetTop is relative to the nearest positioned
    // ancestor, which is not necessarily the scroll box
    const boxRect = box.getBoundingClientRect();
    const curRect = cur.getBoundingClientRect();
    const delta = (curRect.top - boxRect.top) - (box.clientHeight - curRect.height) / 2;
    box.scrollTop = Math.max(0, box.scrollTop + delta);
  });
}

// The intern list now comes from Firestore behind sign-in. Before a session
// exists it is empty, and "no intern matching X" would be misleading.
function internsUnavailableNotice() {
  if (typeof interns !== 'undefined' && interns.length) return '';
  const wrap = (msg, sub) => '<p style="padding:16px;color:var(--text-muted);text-align:center">' + msg
    + (sub ? '<br><span style="font-size:12px">' + sub + '</span>' : '') + '</p>';

  if (typeof isLoggedIn === 'function' && isLoggedIn()) {
    // Signed in but the list did not arrive: saying "loading" forever is the
    // one thing worse than saying nothing, because it never resolves.
    if (window.internsLoadFailed) {
      return wrap('⚠️ Could not load the intern list.',
                  'Check your connection and reload. If it keeps happening, tell the admin.');
    }
    return wrap('Loading the intern list…');
  }

  return wrap('🔒 Sign in to see names, rosters and duty details.',
              'The list is only available to signed-in interns.');
}

function executeSmartSearch() {
  const personQuery = document.getElementById('universalPersonInput')?.value.toLowerCase().trim() || "";
  const deptQuery = document.getElementById('universalDeptSelect')?.value || "";
  const selectedDate = document.getElementById('dutyDate')?.value || "2026-05-23";
  const resDiv = document.getElementById('smartSearchResults');
  if (!resDiv) return;

  const weekInfo = getSelectedWeek();
  const unitsVisible = isLoggedIn();
  if (!personQuery && !deptQuery) {
    resDiv.innerHTML = '<p style="padding:16px;color:var(--text-muted);text-align:center">Type an intern name/S.No or select a department to see postings.</p>';
    return;
  }

  // 1. SEARCH PERSON + DEPARTMENT COMBINATION
  //    Burari is not an LNJP department, so a person search with Burari chosen
  //    falls through to the person card below instead of being matched against
  //    the subdivision rotation (which is why it used to say "not posted").
  if (personQuery && deptQuery && deptQuery !== 'Burari') {
    const matchedInterns = interns.filter(i => 
      i.name.toLowerCase().includes(personQuery) || 
      i.roll.includes(personQuery) || 
      i.batch.toLowerCase() === personQuery || 
      i.sno.toString() === personQuery
    );

    if (matchedInterns.length === 0) {
      const locked = internsUnavailableNotice();
      if (locked) { resDiv.innerHTML = locked; return; }
      resDiv.innerHTML = `<p style="padding:16px;color:var(--text-muted);text-align:center">No intern matching "<strong>${personQuery}</strong>" found.</p>`;
      return;
    }

    let html = '';
    matchedInterns.forEach(student => {
      const matchingWeeks = weeksData.filter(w => getPostingForSubdivision(student.batch, w.wk).toLowerCase() === deptQuery.toLowerCase());
      if (matchingWeeks.length === 0) {
        html += `<div class="result-card" style="padding:16px"><h3>${displayName(student.name)} (S.No ${student.sno} • Subdivision ${student.batch})</h3><p style="color:var(--text-muted);margin-top:6px">Not posted in <strong>${deptQuery}</strong> during the 2026–2027 internship year.</p></div>`;
        return;
      }
      html += `
        <div class="result-card">
          <div class="result-card-header">
            <h3>👤 ${displayName(student.name)} &nbsp;➔&nbsp; 🏥 ${deptQuery}</h3>
            <span class="badge badge-sub">Subdivision ${student.batch} • S.No ${student.sno}</span>
          </div>
          <div class="result-card-meta">Posted in <strong>${deptQuery}</strong> for <strong>${matchingWeeks.length} week(s)</strong>:</div>
          <div class="result-card-body">`;
      
      matchingWeeks.forEach(w => {
        const unitInfo = unitsVisible ? getSpecialUnitInfo(student.sno, w.start) : null;
        const currentUnitName = unitInfo ? unitInfo.unit : null;
        const activeSubdivisions = [];
        ['A', 'B', 'C', 'D'].forEach(g => { 
          for (let i = 1; i <= 12; i++) { 
            const sub = g + i; 
            if (getPostingForSubdivision(sub, w.wk).toLowerCase() === deptQuery.toLowerCase()) activeSubdivisions.push(sub); 
          } 
        });
        const allDeptInterns = interns.filter(i => activeSubdivisions.includes(i.batch));
        const sameUnitPartners = currentUnitName ? allDeptInterns.filter(i => getSpecialUnitInfo(i.sno, w.start)?.unit === currentUnitName) : [];
        
        html += `
          <div class="week-box">
            <div class="week-box-header">
              <div>
                <span style="font-weight:800;color:var(--primary);font-size:14.5px">🗓️ Week ${w.wk}</span>
                <span style="font-size:12.5px;color:var(--text-muted);margin-left:6px">(${formatDateShort(w.start)} – ${formatDateShort(w.end)})</span>
              </div>
              ${!unitsVisible ? '' : (unitInfo ? `<span class="badge badge-unit">${rosterEscapeHtml(unitInfo.unit)} • ${rosterEscapeHtml(unitInfo.incharge)}</span>` : '<span class="badge badge-sub">General Duty</span>')}
            </div>`;
        
        if (sameUnitPartners.length > 0) {
          html += `
            <div class="unit-partner-section">
              <div style="font-size:12px;font-weight:700;color:#16a34a">🤝 Posted in ${currentUnitName} with ${displayName(student.name).split(' ')[0]} (${sameUnitPartners.length}):</div>
              <div class="partner-pills">
                ${sameUnitPartners.map(p => `<span class="partner-chip" ${p.sno === student.sno ? 'style="background:rgba(34,197,94,0.3);border-color:#22c55e"' : ''}>${p.name} <span style="font-size:10.5px;opacity:0.8">(S.No ${p.sno})</span></span>`).join('')}
              </div>
            </div>`;
        }

        html += `
            <details class="co-intern-toggle">
              <summary>👥 View all ${allDeptInterns.length} interns in ${deptQuery} this week</summary>
              <div class="co-intern-grid">
                ${allDeptInterns.map(ci => `<span class="co-intern-chip" ${ci.sno === student.sno ? 'style="background:rgba(56,189,248,0.2);border-color:#38bdf8;font-weight:bold"' : ''}>${ci.name} (${ci.batch})${getSpecialUnitInfo(ci.sno, w.start) ? ` <strong style="color:#d97706">[${getSpecialUnitInfo(ci.sno, w.start).unit}]</strong>` : ''}</span>`).join('')}
              </div>
            </details>
          </div>`;
      });
      html += `</div></div>`;
    });
    resDiv.innerHTML = html;
    return;
  }

  // 1b. BURARI (PSM) — its own sub-departments, not LNJP units
  if (!personQuery && deptQuery === 'Burari') {
    resDiv.innerHTML = burariDeptViewHtml(selectedDate);
    return;
  }

  // 2. SEARCH BY DEPARTMENT ONLY (COMPACT TIGHT CARDS REDESIGN)
  if (!personQuery && deptQuery) {
    const shiftView = shiftDeptViewHtml(deptQuery, selectedDate);
    if (shiftView) { resDiv.innerHTML = shiftView; return; }
    const activeSubdivisions = [];
    ['A', 'B', 'C', 'D'].forEach(g => { 
      for (let i = 1; i <= 12; i++) { 
        const sub = g + i; 
        if (getPostingForSubdivision(sub, weekInfo.wk).toLowerCase() === deptQuery.toLowerCase()) {
          activeSubdivisions.push(sub); 
        }
      } 
    });

    // Without the intern list this branch would draw a "0 Interns" header and
    // then claim nobody is posted in the department. Say why instead.
    const deptLocked = internsUnavailableNotice();
    if (deptLocked) { resDiv.innerHTML = deptLocked; return; }

    const activeInterns = interns.filter(i => activeSubdivisions.includes(i.batch)).sort((a, b) => a.sno - b.sno);

    let html = `
      <div class="result-card" style="margin-bottom:12px">
        <div class="schedule-header">🏥 ${deptQuery} Roster</div>
        <div style="padding:12px 16px">
          <div style="font-size:13.5px;color:var(--text-muted);margin-bottom:8px">
            <strong>Week ${weekInfo.wk}</strong> • ${formatDateShort(weekInfo.start)} to ${formatDateShort(weekInfo.end)}
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center">
            <span style="font-weight:700;font-size:13px;color:var(--text)">Active Subdivisions (${activeInterns.length} Interns):</span>
            ${activeSubdivisions.length > 0 ? activeSubdivisions.map(s => `<span class="badge badge-sub">${s}</span>`).join('') : '<span style="color:var(--text-muted)">None</span>'}
          </div>
        </div>
      </div>`;

    if (activeInterns.length === 0) {
      html += `<p style="padding:16px;color:var(--text-muted);text-align:center">No interns are posted in ${deptQuery} during Week ${weekInfo.wk}.</p>`;
    } else {
      html += `<div class="intern-compact-list">`;
      activeInterns.forEach(i => {
        const unitInfo = unitsVisible ? getSpecialUnitInfo(i.sno, selectedDate) : null;
        html += `
          <div class="intern-compact-card">
            <div class="intern-left">
              <span class="intern-sno">#${i.sno}</span>
              <div class="intern-details">
                <span class="intern-name">${i.name}</span>
                <span class="intern-roll">Roll No: ${i.roll}</span>
              </div>
            </div>
            <div class="intern-right">
              <span class="badge badge-sub">${i.batch}</span>
              ${!unitsVisible
                ? ''
                : (unitInfo
                  ? `<span class="badge badge-unit" title="${rosterEscapeHtml(unitInfo.incharge || '')}">${rosterEscapeHtml(unitInfo.unit)}${unitInfo.incharge ? ' • ' + rosterEscapeHtml(unitInfo.incharge) : ''}</span>`
                  : `<span class="badge badge-sub" style="opacity:0.7" title="No unit data for this date yet">Unit not entered yet</span>`)}
            </div>
          </div>
        `;
      });
      html += `</div>`;
    }

    resDiv.innerHTML = html;
    return;
  }

  // 3. SEARCH BY PERSON ONLY (also used for "person + Burari")
  if (personQuery && (!deptQuery || deptQuery === 'Burari')) {
    const matches = interns.filter(i => 
      i.name.toLowerCase().includes(personQuery) || 
      i.roll.includes(personQuery) || 
      i.batch.toLowerCase() === personQuery || 
      i.sno.toString() === personQuery
    );

    if (matches.length === 0) {
      resDiv.innerHTML = internsUnavailableNotice()
        || '<p style="padding:16px;color:var(--text-muted);text-align:center">No interns found matching your search.</p>';
      return;
    }

    let html = '';
    matches.forEach(student => {
      let activePosting = getPostingForSubdivision(student.batch, weekInfo.wk);
      let burariDutyInfo = null, peripheryInfo = null, isPDO = false;
      const studentSno = Number(student.sno);

      if (typeof burariDailyRoster !== 'undefined' && burariDailyRoster[selectedDate]?.[studentSno]) {
        burariDutyInfo = burariDailyRoster[selectedDate][studentSno];
      }
      if (!burariDutyInfo && typeof burariDailyRoster !== 'undefined') {
        const prevDate = new Date(selectedDate);
        prevDate.setDate(prevDate.getDate() - 1);
        if (burariDailyRoster[prevDate.toISOString().split('T')[0]]?.[studentSno]?.dept?.toLowerCase().includes("night")) isPDO = true;
      }
      if (!burariDutyInfo && !isPDO && typeof peripheryRosterMap !== 'undefined' && peripheryRosterMap[student.batch]) {
        const pMatch = peripheryRosterMap[student.batch].find(p => selectedDate >= p.start && selectedDate <= p.end);
        if (pMatch) peripheryInfo = pMatch.center;
      }

      let displayDuty = activePosting;
      const bPost = burariPostingFor(student.sno, selectedDate);
      if (burariDutyInfo) displayDuty = `PSM - ${burariDutyInfo.dept}`;
      else if (isPDO) displayDuty = `PSM - PDO (Post Duty Off)`;
      else if (peripheryInfo) displayDuty = `PSM (${peripheryInfo.toUpperCase()})`;
      else if (bPost && bPost.kind === 'fmt') displayDuty = 'PSM - FMT (Forensic Medicine)';
      const wkLabel = WEEKLY_LABELS[String(displayDuty).toUpperCase()];
      if (wkLabel) displayDuty = wkLabel;

      const unitInfo = unitsVisible ? getSpecialUnitInfo(student.sno, selectedDate) : null;
      // Casualty and Pulmonary Medicine roster shifts rather than units, and a
      // person can hold two on the same day (OPD and Night). Show every shift.
      const dutiesToday = unitsVisible ? getDutiesOn(student.sno, selectedDate) : [];
      const shiftDuties = dutiesToday.filter(d => SHIFT_UNITS.has(String(d.unit)));
      if (shiftDuties.length && !burariDutyInfo && !peripheryInfo && !isPDO) {
        displayDuty = `${shiftDuties[0].dept} — ${shiftDuties.map(d => d.unit).join(' + ')}`;
      }
      const coInfo = unitsVisible ? getCoInternsFor(student.sno, selectedDate)
                                  : { unit: null, incharge: null, names: [], source: null };
      const coHtml = (!burariDutyInfo && coInfo.names.length) ? `
            <div class="unit-partner-section" style="margin-top:8px">
              <div style="font-size:12px;font-weight:700;color:#16a34a">
                🤝 In ${rosterEscapeHtml(coInfo.unit)}${coInfo.incharge ? ' (' + rosterEscapeHtml(coInfo.incharge) + ')' : ''} with you (${coInfo.names.length}):
              </div>
              <div class="partner-pills">
                ${coInfo.names.map(n => `<span class="partner-chip">${rosterEscapeHtml(n)}</span>`).join('')}
              </div>
            </div>` : '';
      const shiftTimeline = shiftDutyTimelineHtml(student.sno, selectedDate);
      const unitBadgeHtml = unitInfo
        ? `<span class="badge badge-unit" style="margin-left:8px">${rosterEscapeHtml(unitInfo.unit)}</span>`
          + (unitInfo.incharge ? `<span style="font-size:11.5px;color:var(--text-muted);margin-left:6px">(${rosterEscapeHtml(unitInfo.incharge)})</span>` : '')
        : '';

      html += `
        <div class="result-card">
          <div class="result-card-header">
            <h3>👤 ${displayName(student.name)}</h3>
            <span class="badge badge-sub">Subdivision ${student.batch} • S.No ${student.sno}</span>
          </div>
          <div class="result-card-meta">
            <strong>Roll No:</strong> ${student.roll}
          </div>
          <div class="result-card-body">
            <div class="posting-chip">
              📍 
              <div>
                <div style="font-size:11px;font-weight:600;opacity:0.85;margin-bottom:1px">Posting on ${formatDateShort(selectedDate)}</div>
                <div style="font-size:14px;font-weight:800;display:flex;align-items:center;flex-wrap:wrap;gap:4px">${displayDuty}${unitBadgeHtml}</div>
                <div style="font-size:11px;font-weight:500;opacity:0.75;margin-top:1px">Week ${weekInfo.wk} • ${weekInfo.block}</div>
              </div>
            </div>
            
            ${coHtml}
            ${psychiatryDutyHtml(student.sno, selectedDate)}
            ${shiftTimeline}

            ${burariDutyInfo && !isBurariBlockDate(selectedDate)
              ? getCoInternsNames(burariDutyInfo.co_snos, burariDutyInfo.dept, selectedDate, studentSno)
              : ''}

            ${burariBlockSectionHtml(student.sno, selectedDate)}
            
            <details class="roster-timeline-details" style="margin-top:14px" data-focus-week="${weekInfo.wk}">
              <summary>▶ View 52-Week Full Roster Timeline</summary>
              <p class="timeline-hint">Showing from Week ${weekInfo.wk} (selected date). Scroll up/down for other weeks.</p>
              <div class="timeline-scroll">
                <table>
                  <thead>
                    <tr>
                      <th>Wk</th>
                      <th>Date Range</th>
                      <th>Department Posting</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${weeksData.map(w => {
                      const post = getPostingForSubdivision(student.batch, w.wk);
                      const isSelected = w.wk === weekInfo.wk;
                      let timelineDisplay = post;
                      const weekUnit = unitsVisible ? getSpecialUnitInfo(studentSno, w.start) : null;
                      if (weekUnit && weekUnit.dept.toLowerCase() === post.toLowerCase()) {
                        timelineDisplay = `<b>${post} (${rosterEscapeHtml(weekUnit.unit)})</b>`
                          + (weekUnit.incharge ? `<br><span style="font-size:11px;color:var(--text-muted)">${rosterEscapeHtml(weekUnit.incharge)}</span>` : '');
                      }
                      const isPsmWeek = (post || '').toLowerCase().includes('psm') || (post || '').toLowerCase().includes('community');
                      if (isPsmWeek) {
                        timelineDisplay = `<div style="font-weight:800">${timelineDisplay}</div>` + renderBurariWeekBreakdown(studentSno, w.start, w.end);
                      }
                      return `
                        <tr class="${isSelected ? 'selected-week-row' : ''}" data-week="${w.wk}">
                          <td>W${w.wk}</td>
                          <td>${formatDateShort(w.start)} to ${formatDateShort(w.end)}</td>
                          <td>${timelineDisplay}</td>
                        </tr>`;
                    }).join('')}
                  </tbody>
                </table>
              </div>
            </details>
          </div>
        </div>`;
    });

    resDiv.innerHTML = html;

    // Open the duty list on the current duty rather than at the top of the
    // block — otherwise the row you care about is scrolled out of sight.
    scrollDutyBoxesIntoView(resDiv, selectedDate);

    resDiv.querySelectorAll('details.roster-timeline-details').forEach(det => {
      det.addEventListener('toggle', function() {
        if (!det.open) return;
        const scrollToSelected = () => {
          const scrollBox = det.querySelector('.timeline-scroll');
          const row = det.querySelector('tr.selected-week-row');
          if (!scrollBox || !row) return;
          const headerH = scrollBox.querySelector('thead')?.offsetHeight || 40;
          const target = Math.max(0, row.offsetTop - headerH - 6);
          scrollBox.scrollTo({ top: target, behavior: 'smooth' });
        };
        requestAnimationFrame(() => setTimeout(scrollToSelected, 40));
      });
    });
  }
}
