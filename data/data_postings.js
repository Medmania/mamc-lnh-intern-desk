// ============================================================
// UNIT POSTINGS — paste new unit-wise roster data here.
//
// One entry = one intern, in one unit, for one date range:
//
//   { sno: 149,                                  // S.No from data_interns.js
//     start: "2026-08-22", end: "2026-10-09",    // inclusive, YYYY-MM-DD
//     dept: "ObsGynae",                          // see the note on dept below
//     unit: "Unit 1",
//     incharge: "Dr. Latika Sahu",
//     co_snos: [150, 151] }                      // optional
//
// dept: use the same id the Schedule tab uses for that department —
// "medicine", "surgery", "anaesthesia", "ent", "ortho" and so on. Matching is
// case-insensitive, so "Anaesthesia" and "anaesthesia" both work. The one
// exception is gynae, whose data says "ObsGynae"; that alias (and any other
// you add later) lives in DEPT_ROSTER_KEYS in js/roster.js.
//
// co_snos: optional. Leave it out and the app shows whoever else this file
// places in the same unit on that date. Include it when the co-intern group
// is not simply "everyone in this unit" — an explicit list always wins.
//
// Adding rows is the only step. No code change is needed.
// ============================================================
const unitPostings = [
  // Example — delete these two comment lines and keep the brackets:
  // { sno: 149, start: "2026-08-22", end: "2026-10-09", dept: "ObsGynae",
  //   unit: "Unit 1", incharge: "Dr. Latika Sahu", co_snos: [150, 151] },
];
