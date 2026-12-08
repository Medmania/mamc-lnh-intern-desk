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
// Overlaps: if one person has two postings covering the same date, the one
// with the LATER start date wins. That is what handles the Surgery transition
// week below, where six interns start Surgery on 03/10 while their Medicine
// posting runs to 09/10.
//
// Adding rows is the only step. No code change is needed.
// ============================================================
const unitPostings = [

  // ==========================================================
  // MEDICINE — C1 to C6 batch
  // 22/08/2026 to 09/10/2026  (Sr. No. 100-124, plus 203, 204, 207)
  // Source: Office of the Head of Medicine, MAMC & LNJP, dated 30/07/26
  // ==========================================================

  // Unit-I — Dr. Anurag Rohtagi
  { sno: 100, start: "2026-08-22", end: "2026-10-09", dept: "Medicine", unit: "Unit 1", incharge: "Dr. Anurag Rohtagi" },
  { sno: 106, start: "2026-08-22", end: "2026-10-09", dept: "Medicine", unit: "Unit 1", incharge: "Dr. Anurag Rohtagi" },
  { sno: 112, start: "2026-08-22", end: "2026-10-09", dept: "Medicine", unit: "Unit 1", incharge: "Dr. Anurag Rohtagi" },
  { sno: 118, start: "2026-08-22", end: "2026-10-09", dept: "Medicine", unit: "Unit 1", incharge: "Dr. Anurag Rohtagi" },
  { sno: 124, start: "2026-08-22", end: "2026-10-09", dept: "Medicine", unit: "Unit 1", incharge: "Dr. Anurag Rohtagi" },

  // Unit-II — Dr. S. Anuradha
  { sno: 101, start: "2026-08-22", end: "2026-10-09", dept: "Medicine", unit: "Unit 2", incharge: "Dr. S. Anuradha" },
  { sno: 107, start: "2026-08-22", end: "2026-10-09", dept: "Medicine", unit: "Unit 2", incharge: "Dr. S. Anuradha" },
  { sno: 113, start: "2026-08-22", end: "2026-10-09", dept: "Medicine", unit: "Unit 2", incharge: "Dr. S. Anuradha" },
  { sno: 119, start: "2026-08-22", end: "2026-10-09", dept: "Medicine", unit: "Unit 2", incharge: "Dr. S. Anuradha" },
  { sno: 203, start: "2026-08-22", end: "2026-10-09", dept: "Medicine", unit: "Unit 2", incharge: "Dr. S. Anuradha" },

  // Unit-III — Dr. Sunita Aggarwal
  { sno: 102, start: "2026-08-22", end: "2026-10-09", dept: "Medicine", unit: "Unit 3", incharge: "Dr. Sunita Aggarwal" },
  { sno: 108, start: "2026-08-22", end: "2026-10-09", dept: "Medicine", unit: "Unit 3", incharge: "Dr. Sunita Aggarwal" },
  { sno: 114, start: "2026-08-22", end: "2026-10-09", dept: "Medicine", unit: "Unit 3", incharge: "Dr. Sunita Aggarwal" },
  { sno: 120, start: "2026-08-22", end: "2026-10-09", dept: "Medicine", unit: "Unit 3", incharge: "Dr. Sunita Aggarwal" },
  { sno: 204, start: "2026-08-22", end: "2026-10-09", dept: "Medicine", unit: "Unit 3", incharge: "Dr. Sunita Aggarwal" },

  // Unit-IV — Dr. Sandeep Garg
  { sno: 103, start: "2026-08-22", end: "2026-10-09", dept: "Medicine", unit: "Unit 4", incharge: "Dr. Sandeep Garg" },
  { sno: 109, start: "2026-08-22", end: "2026-10-09", dept: "Medicine", unit: "Unit 4", incharge: "Dr. Sandeep Garg" },
  { sno: 115, start: "2026-08-22", end: "2026-10-09", dept: "Medicine", unit: "Unit 4", incharge: "Dr. Sandeep Garg" },
  { sno: 121, start: "2026-08-22", end: "2026-10-09", dept: "Medicine", unit: "Unit 4", incharge: "Dr. Sandeep Garg" },
  { sno: 207, start: "2026-08-22", end: "2026-10-09", dept: "Medicine", unit: "Unit 4", incharge: "Dr. Sandeep Garg" },

  // Unit-V — Dr. Sanjay Pandit
  { sno: 104, start: "2026-08-22", end: "2026-10-09", dept: "Medicine", unit: "Unit 5", incharge: "Dr. Sanjay Pandit" },
  { sno: 110, start: "2026-08-22", end: "2026-10-09", dept: "Medicine", unit: "Unit 5", incharge: "Dr. Sanjay Pandit" },
  { sno: 116, start: "2026-08-22", end: "2026-10-09", dept: "Medicine", unit: "Unit 5", incharge: "Dr. Sanjay Pandit" },
  { sno: 122, start: "2026-08-22", end: "2026-10-09", dept: "Medicine", unit: "Unit 5", incharge: "Dr. Sanjay Pandit" },

  // Unit-VI — Dr. Sumeet Singla
  { sno: 105, start: "2026-08-22", end: "2026-10-09", dept: "Medicine", unit: "Unit 6", incharge: "Dr. Sumeet Singla" },
  { sno: 111, start: "2026-08-22", end: "2026-10-09", dept: "Medicine", unit: "Unit 6", incharge: "Dr. Sumeet Singla" },
  { sno: 117, start: "2026-08-22", end: "2026-10-09", dept: "Medicine", unit: "Unit 6", incharge: "Dr. Sumeet Singla" },
  { sno: 123, start: "2026-08-22", end: "2026-10-09", dept: "Medicine", unit: "Unit 6", incharge: "Dr. Sumeet Singla" },

];
