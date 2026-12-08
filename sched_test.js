const fs=require('fs'), vm=require('vm');
global.window={}; global.document={getElementById:()=>null,querySelector:()=>null,addEventListener:()=>{}};
for (const f of ['data/data_interns.js','data/data_burari.js','data/data_periphery.js','data/data_labs.js',
                 'data/data_schedules.js','data/data_units.js','data/data_postings.js','js/roster.js'])
  vm.runInThisContext(fs.readFileSync(f,'utf8'),{filename:f});

const html=fs.readFileSync('index.html','utf8');
const start=html.indexOf('function unitPostedCellHtml');
let i=html.indexOf('{',start), d=0, end=i;
do { if(html[end]==='{')d++; else if(html[end]==='}')d--; end++; } while(d>0);
const unitPostedCellHtml=new Function('rosterEscapeHtml','formatDateShort','isLoggedIn',
  'return '+html.slice(start,end))(rosterEscapeHtml, formatDateShort, isLoggedIn);

global.currentUser={uid:'u1'};

function show(catId, date) {
  const cat = deptSchedules.find(c=>c.id===catId);
  if (!cat) { console.log('no category', catId); return null; }
  console.log(`\n=== ${cat.name} — ${formatDateShort(date)} ===`);
  cat.units.forEach(u => {
    const rosterDept = resolveRosterDept(catId, cat.name);
    const unitKey = unitKeyFromTitle(u.title);
    const posted = (rosterDept && unitKey) ? getUnitInterns(rosterDept, unitKey, date) : null;
    const label = (unitKey || '(no unit no.)').padEnd(14);
    if (posted === null) { console.log(`  ${label} no roster data for this department`); return; }
    console.log(`  ${label} ${String(posted.length).padStart(2)} : ${posted.map(p=>p.name).join(', ') || 'Unit not entered yet'}`);
  });
  return cat;
}

const surg = show('surgery','2026-11-10');
show('medicine','2026-09-01');
show('gynae','2026-09-15');

const u1 = surg.units.find(u=>/Unit 1/.test(u.title));
const cell = unitPostedCellHtml(getUnitInterns('Surgery','Unit 1','2026-11-10'), unitKeyFromTitle(u1.title), '2026-11-10');
console.log('\n--- Surgery Unit 1 cell, top of the block ---');
console.log(cell.replace(/\s+/g,' ').trim().slice(0,240));
console.log('\nstarts with the intern block:', cell.trimStart().startsWith('<div style="margin-bottom:10px">'));

global.currentUser=null;
const locked = unitPostedCellHtml(getUnitInterns('Surgery','Unit 1','2026-11-10'),'Unit 1','2026-11-10');
console.log('signed out -> lock shown:', locked.includes('Log in'), '| any names leaked:', /Maimuna|Nandini|Megha|Mandava|Nitin|Pragati/.test(locked));
console.log('dept with no data -> empty cell:', unitPostedCellHtml(null,'Unit 1','2026-11-10')==='');
