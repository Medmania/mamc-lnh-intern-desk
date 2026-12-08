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

  // ==========================================================
  // ANAESTHESIA & INTENSIVE CARE
  // ==========================================================

  // Anaesthesia — 07/11/2026 to 20/11/2026
  // Unit 1
  { sno: 35, start: "2026-11-07", end: "2026-11-20", dept: "Anaesthesia", unit: "Unit 1" },
  { sno: 39, start: "2026-11-07", end: "2026-11-20", dept: "Anaesthesia", unit: "Unit 6" },
  // Unit 2
  { sno: 36, start: "2026-11-07", end: "2026-11-20", dept: "Anaesthesia", unit: "Unit 2" },
  { sno: 40, start: "2026-11-07", end: "2026-11-20", dept: "Anaesthesia", unit: "Unit 4" },
  // Unit 3
  { sno: 37, start: "2026-11-07", end: "2026-11-20", dept: "Anaesthesia", unit: "Unit 3" },
  { sno: 41, start: "2026-11-07", end: "2026-11-20", dept: "Anaesthesia", unit: "Unit 5" },
  // Unit 4
  { sno: 38, start: "2026-11-07", end: "2026-11-20", dept: "Anaesthesia", unit: "Unit 4" },
  { sno: 42, start: "2026-11-07", end: "2026-11-20", dept: "Anaesthesia", unit: "Unit 6" },
  // Unit 5
  { sno: 213, start: "2026-11-07", end: "2026-11-20", dept: "Anaesthesia", unit: "Unit 5" },
  { sno: 214, start: "2026-11-07", end: "2026-11-20", dept: "Anaesthesia", unit: "Unit 1" },

  // Anaesthesia — 21/11/2026 to 04/12/2026
  // Unit 1
  { sno: 92, start: "2026-11-21", end: "2026-12-04", dept: "Anaesthesia", unit: "Unit 1" },
  { sno: 96, start: "2026-11-21", end: "2026-12-04", dept: "Anaesthesia", unit: "Unit 6" },
  // Unit 2
  { sno: 93, start: "2026-11-21", end: "2026-12-04", dept: "Anaesthesia", unit: "Unit 2" },
  { sno: 97, start: "2026-11-21", end: "2026-12-04", dept: "Anaesthesia", unit: "Unit 2" },
  // Unit 3
  { sno: 94, start: "2026-11-21", end: "2026-12-04", dept: "Anaesthesia", unit: "Unit 3" },
  { sno: 98, start: "2026-11-21", end: "2026-12-04", dept: "Anaesthesia", unit: "Unit 3" },
  // Unit 4
  { sno: 95, start: "2026-11-21", end: "2026-12-04", dept: "Anaesthesia", unit: "Unit 4" },
  { sno: 99, start: "2026-11-21", end: "2026-12-04", dept: "Anaesthesia", unit: "Unit 4" },
  // Unit 5
  { sno: 223, start: "2026-11-21", end: "2026-12-04", dept: "Anaesthesia", unit: "Unit 5" },
  { sno: 224, start: "2026-11-21", end: "2026-12-04", dept: "Anaesthesia", unit: "Unit 5" },

  // Anaesthesia — 12/12/2026 to 25/12/2026
  // Unit 1
  { sno: 51, start: "2026-12-12", end: "2026-12-25", dept: "Anaesthesia", unit: "Unit 1" },
  { sno: 57, start: "2026-12-12", end: "2026-12-25", dept: "Anaesthesia", unit: "Unit 1" },
  // Unit 2
  { sno: 52, start: "2026-12-12", end: "2026-12-25", dept: "Anaesthesia", unit: "Unit 2" },
  { sno: 58, start: "2026-12-12", end: "2026-12-25", dept: "Anaesthesia", unit: "Unit 2" },
  // Unit 3
  { sno: 53, start: "2026-12-12", end: "2026-12-25", dept: "Anaesthesia", unit: "Unit 3" },
  { sno: 59, start: "2026-12-12", end: "2026-12-25", dept: "Anaesthesia", unit: "Unit 3" },
  // Unit 4
  { sno: 54, start: "2026-12-12", end: "2026-12-25", dept: "Anaesthesia", unit: "Unit 4" },
  { sno: 200, start: "2026-12-12", end: "2026-12-25", dept: "Anaesthesia", unit: "Unit 4" },
  // Unit 5
  { sno: 55, start: "2026-12-12", end: "2026-12-25", dept: "Anaesthesia", unit: "Unit 5" },
  // Unit 6
  { sno: 242, start: "2026-12-12", end: "2026-12-25", dept: "Anaesthesia", unit: "Unit 6" },
  { sno: 56, start: "2026-12-12", end: "2026-12-25", dept: "Anaesthesia", unit: "Unit 6" },

  // Anaesthesia — 26/12/2026 to 08/01/2027
  // Unit 1
  { sno: 60, start: "2026-12-26", end: "2027-01-08", dept: "Anaesthesia", unit: "Unit 1" },
  { sno: 67, start: "2026-12-26", end: "2027-01-08", dept: "Anaesthesia", unit: "Unit 1" },
  // Unit 2
  { sno: 61, start: "2026-12-26", end: "2027-01-08", dept: "Anaesthesia", unit: "Unit 2" },
  { sno: 202, start: "2026-12-26", end: "2027-01-08", dept: "Anaesthesia", unit: "Unit 2" },
  // Unit 3
  { sno: 62, start: "2026-12-26", end: "2027-01-08", dept: "Anaesthesia", unit: "Unit 3" },
  // Unit 4
  { sno: 63, start: "2026-12-26", end: "2027-01-08", dept: "Anaesthesia", unit: "Unit 4" },
  // Unit 5
  { sno: 201, start: "2026-12-26", end: "2027-01-08", dept: "Anaesthesia", unit: "Unit 5" },
  { sno: 65, start: "2026-12-26", end: "2027-01-08", dept: "Anaesthesia", unit: "Unit 5" },
  // Unit 6
  { sno: 64, start: "2026-12-26", end: "2027-01-08", dept: "Anaesthesia", unit: "Unit 6" },
  { sno: 66, start: "2026-12-26", end: "2027-01-08", dept: "Anaesthesia", unit: "Unit 6" },

  // Anaesthesia — 09/01/2027 to 22/01/2027
  // Unit 1
  { sno: 68, start: "2027-01-09", end: "2027-01-22", dept: "Anaesthesia", unit: "Unit 1" },
  // Unit 2
  { sno: 69, start: "2027-01-09", end: "2027-01-22", dept: "Anaesthesia", unit: "Unit 2" },
  // Unit 3
  { sno: 70, start: "2027-01-09", end: "2027-01-22", dept: "Anaesthesia", unit: "Unit 3" },
  // Unit 4
  { sno: 71, start: "2027-01-09", end: "2027-01-22", dept: "Anaesthesia", unit: "Unit 4" },
  // Unit 5
  { sno: 217, start: "2027-01-09", end: "2027-01-22", dept: "Anaesthesia", unit: "Unit 5" },

  // Anaesthesia — 23/01/2027 to 05/02/2027
  // Unit 1
  { sno: 76, start: "2027-01-23", end: "2027-02-05", dept: "Anaesthesia", unit: "Unit 1" },
  { sno: 81, start: "2027-01-23", end: "2027-02-05", dept: "Anaesthesia", unit: "Unit 1" },
  // Unit 2
  { sno: 77, start: "2027-01-23", end: "2027-02-05", dept: "Anaesthesia", unit: "Unit 2" },
  { sno: 82, start: "2027-01-23", end: "2027-02-05", dept: "Anaesthesia", unit: "Unit 2" },
  // Unit 3
  { sno: 78, start: "2027-01-23", end: "2027-02-05", dept: "Anaesthesia", unit: "Unit 3" },
  { sno: 83, start: "2027-01-23", end: "2027-02-05", dept: "Anaesthesia", unit: "Unit 3" },
  // Unit 4
  { sno: 79, start: "2027-01-23", end: "2027-02-05", dept: "Anaesthesia", unit: "Unit 4" },
  { sno: 220, start: "2027-01-23", end: "2027-02-05", dept: "Anaesthesia", unit: "Unit 4" },
  // Unit 5
  { sno: 219, start: "2027-01-23", end: "2027-02-05", dept: "Anaesthesia", unit: "Unit 5" },
  // Unit 6
  { sno: 80, start: "2027-01-23", end: "2027-02-05", dept: "Anaesthesia", unit: "Unit 6" },

  // Anaesthesia — 06/02/2027 to 19/02/2027
  // Unit 1
  { sno: 84, start: "2027-02-06", end: "2027-02-19", dept: "Anaesthesia", unit: "Unit 1" },
  // Unit 2
  { sno: 85, start: "2027-02-06", end: "2027-02-19", dept: "Anaesthesia", unit: "Unit 2" },
  // Unit 3
  { sno: 86, start: "2027-02-06", end: "2027-02-19", dept: "Anaesthesia", unit: "Unit 3" },
  // Unit 4
  { sno: 87, start: "2027-02-06", end: "2027-02-19", dept: "Anaesthesia", unit: "Unit 4" },
  // Unit 5
  { sno: 221, start: "2027-02-06", end: "2027-02-19", dept: "Anaesthesia", unit: "Unit 5" },

  // Anaesthesia — 20/02/2027 to 05/03/2027
  // Unit 1
  { sno: 141, start: "2027-02-20", end: "2027-03-05", dept: "Anaesthesia", unit: "Unit 1" },
  // Unit 2
  { sno: 142, start: "2027-02-20", end: "2027-03-05", dept: "Anaesthesia", unit: "Unit 2" },
  // Unit 3
  { sno: 143, start: "2027-02-20", end: "2027-03-05", dept: "Anaesthesia", unit: "Unit 3" },
  // Unit 4
  { sno: 144, start: "2027-02-20", end: "2027-03-05", dept: "Anaesthesia", unit: "Unit 4" },
  // Unit 5
  { sno: 231, start: "2027-02-20", end: "2027-03-05", dept: "Anaesthesia", unit: "Unit 5" },

  // Anaesthesia — 13/03/2027 to 26/03/2027
  // Unit 1
  { sno: 100, start: "2027-03-13", end: "2027-03-26", dept: "Anaesthesia", unit: "Unit 1" },
  { sno: 105, start: "2027-03-13", end: "2027-03-26", dept: "Anaesthesia", unit: "Unit 1" },
  // Unit 2
  { sno: 101, start: "2027-03-13", end: "2027-03-26", dept: "Anaesthesia", unit: "Unit 2" },
  { sno: 106, start: "2027-03-13", end: "2027-03-26", dept: "Anaesthesia", unit: "Unit 2" },
  // Unit 3
  { sno: 102, start: "2027-03-13", end: "2027-03-26", dept: "Anaesthesia", unit: "Unit 3" },
  { sno: 107, start: "2027-03-13", end: "2027-03-26", dept: "Anaesthesia", unit: "Unit 3" },
  // Unit 4
  { sno: 103, start: "2027-03-13", end: "2027-03-26", dept: "Anaesthesia", unit: "Unit 4" },
  { sno: 108, start: "2027-03-13", end: "2027-03-26", dept: "Anaesthesia", unit: "Unit 4" },
  // Unit 5
  { sno: 104, start: "2027-03-13", end: "2027-03-26", dept: "Anaesthesia", unit: "Unit 5" },
  { sno: 203, start: "2027-03-13", end: "2027-03-26", dept: "Anaesthesia", unit: "Unit 5" },
  // Unit 6
  { sno: 243, start: "2027-03-13", end: "2027-03-26", dept: "Anaesthesia", unit: "Unit 6" },

  // Anaesthesia — 27/03/2027 to 09/04/2027
  // Unit 1
  { sno: 109, start: "2027-03-27", end: "2027-04-09", dept: "Anaesthesia", unit: "Unit 1" },
  // Unit 2
  { sno: 110, start: "2027-03-27", end: "2027-04-09", dept: "Anaesthesia", unit: "Unit 2" },
  // Unit 3
  { sno: 111, start: "2027-03-27", end: "2027-04-09", dept: "Anaesthesia", unit: "Unit 3" },
  // Unit 4
  { sno: 112, start: "2027-03-27", end: "2027-04-09", dept: "Anaesthesia", unit: "Unit 4" },
  // Unit 5
  { sno: 204, start: "2027-03-27", end: "2027-04-09", dept: "Anaesthesia", unit: "Unit 5" },

  // Anaesthesia — 10/04/2027 to 23/04/2027
  // Unit 1
  { sno: 117, start: "2027-04-10", end: "2027-04-23", dept: "Anaesthesia", unit: "Unit 1" },
  // Unit 2
  { sno: 118, start: "2027-04-10", end: "2027-04-23", dept: "Anaesthesia", unit: "Unit 2" },
  // Unit 3
  { sno: 119, start: "2027-04-10", end: "2027-04-23", dept: "Anaesthesia", unit: "Unit 3" },
  // Unit 4
  { sno: 120, start: "2027-04-10", end: "2027-04-23", dept: "Anaesthesia", unit: "Unit 4" },
  // Unit 5
  { sno: 225, start: "2027-04-10", end: "2027-04-23", dept: "Anaesthesia", unit: "Unit 5" },

  // Anaesthesia — 24/04/2027 to 07/05/2027
  // Unit 1
  { sno: 227, start: "2027-04-24", end: "2027-05-07", dept: "Anaesthesia", unit: "Unit 1" },
  { sno: 130, start: "2027-04-24", end: "2027-05-07", dept: "Anaesthesia", unit: "Unit 2" },
  // Unit 2
  { sno: 125, start: "2027-04-24", end: "2027-05-07", dept: "Anaesthesia", unit: "Unit 2" },
  { sno: 131, start: "2027-04-24", end: "2027-05-07", dept: "Anaesthesia", unit: "Unit 3" },
  // Unit 3
  { sno: 126, start: "2027-04-24", end: "2027-05-07", dept: "Anaesthesia", unit: "Unit 3" },
  { sno: 132, start: "2027-04-24", end: "2027-05-07", dept: "Anaesthesia", unit: "Unit 4" },
  // Unit 4
  { sno: 127, start: "2027-04-24", end: "2027-05-07", dept: "Anaesthesia", unit: "Unit 4" },
  { sno: 228, start: "2027-04-24", end: "2027-05-07", dept: "Anaesthesia", unit: "Unit 5" },
  // Unit 5
  { sno: 128, start: "2027-04-24", end: "2027-05-07", dept: "Anaesthesia", unit: "Unit 5" },
  // Unit 6
  { sno: 129, start: "2027-04-24", end: "2027-05-07", dept: "Anaesthesia", unit: "Unit 6" },

  // Anaesthesia — 08/05/2027 to 22/05/2027
  // Unit 1
  { sno: 133, start: "2027-05-08", end: "2027-05-22", dept: "Anaesthesia", unit: "Unit 1" },
  { sno: 138, start: "2027-05-08", end: "2027-05-22", dept: "Anaesthesia", unit: "Unit 6" },
  // Unit 2
  { sno: 134, start: "2027-05-08", end: "2027-05-22", dept: "Anaesthesia", unit: "Unit 2" },
  { sno: 139, start: "2027-05-08", end: "2027-05-22", dept: "Anaesthesia", unit: "Unit 1" },
  // Unit 3
  { sno: 135, start: "2027-05-08", end: "2027-05-22", dept: "Anaesthesia", unit: "Unit 3" },
  { sno: 140, start: "2027-05-08", end: "2027-05-22", dept: "Anaesthesia", unit: "Unit 2" },
  // Unit 4
  { sno: 136, start: "2027-05-08", end: "2027-05-22", dept: "Anaesthesia", unit: "Unit 4" },
  { sno: 230, start: "2027-05-08", end: "2027-05-22", dept: "Anaesthesia", unit: "Unit 3" },
  // Unit 5
  { sno: 229, start: "2027-05-08", end: "2027-05-22", dept: "Anaesthesia", unit: "Unit 5" },
  // Unit 6
  { sno: 137, start: "2027-05-08", end: "2027-05-22", dept: "Anaesthesia", unit: "Unit 6" },

  // ==========================================================
  // PAEDIATRICS — the ward IS the unit
  // ==========================================================

  // Paediatrics — 03/10/2026 to 09/10/2026
  // 13A
  { sno: 27, start: "2026-10-03", end: "2026-10-09", dept: "Paediatrics", unit: "13A" },
  // 13B
  { sno: 29, start: "2026-10-03", end: "2026-10-09", dept: "Paediatrics", unit: "13B" },
  // 15
  { sno: 31, start: "2026-10-03", end: "2026-10-09", dept: "Paediatrics", unit: "15" },
  // 17
  { sno: 32, start: "2026-10-03", end: "2026-10-09", dept: "Paediatrics", unit: "17" },
  // 19A
  { sno: 33, start: "2026-10-03", end: "2026-10-09", dept: "Paediatrics", unit: "19A" },
  // 19B
  { sno: 34, start: "2026-10-03", end: "2026-10-09", dept: "Paediatrics", unit: "19B" },
  // NSY(38)
  { sno: 30, start: "2026-10-03", end: "2026-10-09", dept: "Paediatrics", unit: "NSY(38)" },
  // PICU
  { sno: 28, start: "2026-10-03", end: "2026-10-09", dept: "Paediatrics", unit: "PICU" },

  // Paediatrics — 10/10/2026 to 16/10/2026
  // 13A
  { sno: 27, start: "2026-10-10", end: "2026-10-16", dept: "Paediatrics", unit: "13A" },
  // 13B
  { sno: 29, start: "2026-10-10", end: "2026-10-16", dept: "Paediatrics", unit: "13B" },
  // 15
  { sno: 31, start: "2026-10-10", end: "2026-10-16", dept: "Paediatrics", unit: "15" },
  // 17
  { sno: 32, start: "2026-10-10", end: "2026-10-16", dept: "Paediatrics", unit: "17" },
  // 19A
  { sno: 33, start: "2026-10-10", end: "2026-10-16", dept: "Paediatrics", unit: "19A" },
  // 19B
  { sno: 34, start: "2026-10-10", end: "2026-10-16", dept: "Paediatrics", unit: "19B" },
  // NSY(38)
  { sno: 30, start: "2026-10-10", end: "2026-10-16", dept: "Paediatrics", unit: "NSY(38)" },
  // PICU
  { sno: 28, start: "2026-10-10", end: "2026-10-16", dept: "Paediatrics", unit: "PICU" },

  // Paediatrics — 17/10/2026 to 23/10/2026
  // 13A
  { sno: 28, start: "2026-10-17", end: "2026-10-23", dept: "Paediatrics", unit: "13A" },
  // 13B
  { sno: 30, start: "2026-10-17", end: "2026-10-23", dept: "Paediatrics", unit: "13B" },
  // 15
  { sno: 32, start: "2026-10-17", end: "2026-10-23", dept: "Paediatrics", unit: "15" },
  // 17
  { sno: 31, start: "2026-10-17", end: "2026-10-23", dept: "Paediatrics", unit: "17" },
  // 19A
  { sno: 34, start: "2026-10-17", end: "2026-10-23", dept: "Paediatrics", unit: "19A" },
  // 19B
  { sno: 33, start: "2026-10-17", end: "2026-10-23", dept: "Paediatrics", unit: "19B" },
  // NSY(38)
  { sno: 29, start: "2026-10-17", end: "2026-10-23", dept: "Paediatrics", unit: "NSY(38)" },
  // PICU
  { sno: 27, start: "2026-10-17", end: "2026-10-23", dept: "Paediatrics", unit: "PICU" },

  // Paediatrics — 31/10/2026 to 06/11/2026
  // 13A
  { sno: 43, start: "2026-10-31", end: "2026-11-06", dept: "Paediatrics", unit: "13A" },
  // 13B
  { sno: 45, start: "2026-10-31", end: "2026-11-06", dept: "Paediatrics", unit: "13B" },
  // 15
  { sno: 47, start: "2026-10-31", end: "2026-11-06", dept: "Paediatrics", unit: "15" },
  // 16
  { sno: 216, start: "2026-10-31", end: "2026-11-06", dept: "Paediatrics", unit: "16" },
  // 17
  { sno: 48, start: "2026-10-31", end: "2026-11-06", dept: "Paediatrics", unit: "17" },
  // 19A
  { sno: 49, start: "2026-10-31", end: "2026-11-06", dept: "Paediatrics", unit: "19A" },
  // 19B
  { sno: 50, start: "2026-10-31", end: "2026-11-06", dept: "Paediatrics", unit: "19B" },
  // HDU
  { sno: 215, start: "2026-10-31", end: "2026-11-06", dept: "Paediatrics", unit: "HDU" },
  // NSY(38)
  { sno: 46, start: "2026-10-31", end: "2026-11-06", dept: "Paediatrics", unit: "NSY(38)" },
  // PICU
  { sno: 44, start: "2026-10-31", end: "2026-11-06", dept: "Paediatrics", unit: "PICU" },

  // Paediatrics — 07/11/2026 to 13/11/2026
  // 13A
  { sno: 43, start: "2026-11-07", end: "2026-11-13", dept: "Paediatrics", unit: "13A" },
  // 13B
  { sno: 45, start: "2026-11-07", end: "2026-11-13", dept: "Paediatrics", unit: "13B" },
  // 15
  { sno: 47, start: "2026-11-07", end: "2026-11-13", dept: "Paediatrics", unit: "15" },
  // 16
  { sno: 216, start: "2026-11-07", end: "2026-11-13", dept: "Paediatrics", unit: "16" },
  // 17
  { sno: 48, start: "2026-11-07", end: "2026-11-13", dept: "Paediatrics", unit: "17" },
  // 19A
  { sno: 49, start: "2026-11-07", end: "2026-11-13", dept: "Paediatrics", unit: "19A" },
  // 19B
  { sno: 50, start: "2026-11-07", end: "2026-11-13", dept: "Paediatrics", unit: "19B" },
  // HDU
  { sno: 215, start: "2026-11-07", end: "2026-11-13", dept: "Paediatrics", unit: "HDU" },
  // NSY(38)
  { sno: 46, start: "2026-11-07", end: "2026-11-13", dept: "Paediatrics", unit: "NSY(38)" },
  // PICU
  { sno: 44, start: "2026-11-07", end: "2026-11-13", dept: "Paediatrics", unit: "PICU" },

  // Paediatrics — 14/11/2026 to 20/11/2026
  // 13A
  { sno: 44, start: "2026-11-14", end: "2026-11-20", dept: "Paediatrics", unit: "13A" },
  // 13B
  { sno: 46, start: "2026-11-14", end: "2026-11-20", dept: "Paediatrics", unit: "13B" },
  // 15
  { sno: 48, start: "2026-11-14", end: "2026-11-20", dept: "Paediatrics", unit: "15" },
  // 16
  { sno: 215, start: "2026-11-14", end: "2026-11-20", dept: "Paediatrics", unit: "16" },
  // 17
  { sno: 47, start: "2026-11-14", end: "2026-11-20", dept: "Paediatrics", unit: "17" },
  // 19A
  { sno: 50, start: "2026-11-14", end: "2026-11-20", dept: "Paediatrics", unit: "19A" },
  // 19B
  { sno: 49, start: "2026-11-14", end: "2026-11-20", dept: "Paediatrics", unit: "19B" },
  // HDU
  { sno: 216, start: "2026-11-14", end: "2026-11-20", dept: "Paediatrics", unit: "HDU" },
  // NSY(38)
  { sno: 45, start: "2026-11-14", end: "2026-11-20", dept: "Paediatrics", unit: "NSY(38)" },
  // PICU
  { sno: 43, start: "2026-11-14", end: "2026-11-20", dept: "Paediatrics", unit: "PICU" },

  // Paediatrics — 21/11/2026 to 27/11/2026
  // 13A
  { sno: 51, start: "2026-11-21", end: "2026-11-27", dept: "Paediatrics", unit: "13A" },
  // 13B
  { sno: 53, start: "2026-11-21", end: "2026-11-27", dept: "Paediatrics", unit: "13B" },
  // 15
  { sno: 55, start: "2026-11-21", end: "2026-11-27", dept: "Paediatrics", unit: "15" },
  // 17
  { sno: 56, start: "2026-11-21", end: "2026-11-27", dept: "Paediatrics", unit: "17" },
  // 19A
  { sno: 57, start: "2026-11-21", end: "2026-11-27", dept: "Paediatrics", unit: "19A" },
  // 19B
  { sno: 58, start: "2026-11-21", end: "2026-11-27", dept: "Paediatrics", unit: "19B" },
  // HDU
  { sno: 59, start: "2026-11-21", end: "2026-11-27", dept: "Paediatrics", unit: "HDU" },
  // NSY(38)
  { sno: 54, start: "2026-11-21", end: "2026-11-27", dept: "Paediatrics", unit: "NSY(38)" },
  // PICU
  { sno: 52, start: "2026-11-21", end: "2026-11-27", dept: "Paediatrics", unit: "PICU" },

  // Paediatrics — 28/11/2026 to 04/12/2026
  // 13A
  { sno: 51, start: "2026-11-28", end: "2026-12-04", dept: "Paediatrics", unit: "13A" },
  // 13B
  { sno: 53, start: "2026-11-28", end: "2026-12-04", dept: "Paediatrics", unit: "13B" },
  // 15
  { sno: 55, start: "2026-11-28", end: "2026-12-04", dept: "Paediatrics", unit: "15" },
  // 17
  { sno: 56, start: "2026-11-28", end: "2026-12-04", dept: "Paediatrics", unit: "17" },
  // 19A
  { sno: 57, start: "2026-11-28", end: "2026-12-04", dept: "Paediatrics", unit: "19A" },
  // 19B
  { sno: 58, start: "2026-11-28", end: "2026-12-04", dept: "Paediatrics", unit: "19B" },
  // HDU
  { sno: 59, start: "2026-11-28", end: "2026-12-04", dept: "Paediatrics", unit: "HDU" },
  // NSY(38)
  { sno: 54, start: "2026-11-28", end: "2026-12-04", dept: "Paediatrics", unit: "NSY(38)" },
  // PICU
  { sno: 52, start: "2026-11-28", end: "2026-12-04", dept: "Paediatrics", unit: "PICU" },

  // Paediatrics — 05/12/2026 to 11/12/2026
  // 13A
  { sno: 52, start: "2026-12-05", end: "2026-12-11", dept: "Paediatrics", unit: "13A" },
  // 13B
  { sno: 54, start: "2026-12-05", end: "2026-12-11", dept: "Paediatrics", unit: "13B" },
  // 15
  { sno: 56, start: "2026-12-05", end: "2026-12-11", dept: "Paediatrics", unit: "15" },
  // 16
  { sno: 59, start: "2026-12-05", end: "2026-12-11", dept: "Paediatrics", unit: "16" },
  // 17
  { sno: 55, start: "2026-12-05", end: "2026-12-11", dept: "Paediatrics", unit: "17" },
  // 19A
  { sno: 58, start: "2026-12-05", end: "2026-12-11", dept: "Paediatrics", unit: "19A" },
  // 19B
  { sno: 57, start: "2026-12-05", end: "2026-12-11", dept: "Paediatrics", unit: "19B" },
  // NSY(38)
  { sno: 53, start: "2026-12-05", end: "2026-12-11", dept: "Paediatrics", unit: "NSY(38)" },
  // PICU
  { sno: 51, start: "2026-12-05", end: "2026-12-11", dept: "Paediatrics", unit: "PICU" },

  // ==========================================================
  // ENT
  // ==========================================================

  // ENT — 24/10/2026 to 06/11/2026
  // Unit 1
  { sno: 11, start: "2026-10-24", end: "2026-11-06", dept: "ENT", unit: "Unit 1" },
  { sno: 12, start: "2026-10-24", end: "2026-11-06", dept: "ENT", unit: "Unit 1" },
  { sno: 13, start: "2026-10-24", end: "2026-11-06", dept: "ENT", unit: "Unit 1" },
  { sno: 14, start: "2026-10-24", end: "2026-11-06", dept: "ENT", unit: "Unit 2" },
  { sno: 198, start: "2026-10-24", end: "2026-11-06", dept: "ENT", unit: "Unit 2" },
  // Unit 2
  { sno: 15, start: "2026-10-24", end: "2026-11-06", dept: "ENT", unit: "Unit 2" },
  { sno: 16, start: "2026-10-24", end: "2026-11-06", dept: "ENT", unit: "Unit 3" },
  { sno: 17, start: "2026-10-24", end: "2026-11-06", dept: "ENT", unit: "Unit 3" },
  { sno: 18, start: "2026-10-24", end: "2026-11-06", dept: "ENT", unit: "Unit 3" },
  // Unit 3
  { sno: 199, start: "2026-10-24", end: "2026-11-06", dept: "ENT", unit: "Unit 3" },

  // ==========================================================
  // SURGERY — BLOCK III (21/11/2026 to 19/02/2027)
  //
  // Read the way the sheet is actually written: every name in a column is
  // in that unit for the WHOLE column, and the parenthetical range beside a
  // name is that intern’s one Dermatology week — the week they are AWAY
  // from surgery, not the week they are present.
  //
  // Confirmed against the master rotation: all 25 ranges land exactly on
  // that intern’s DVL week in subdivisionRoster (D10 -> 12-18 Dec,
  // D11 -> 19-25 Dec, D12 -> 26 Dec-1 Jan, D5 -> 9-15 Jan, D6 -> 16-22 Jan).
  // So the range is encoded as a GAP: the unit keeps only the interns who
  // are actually on the ward that week.
  //
  // Two interns share a name and are split by these ranges:
  //   169 Siddhant Kumar (D5)  gap 9-15 Jan, Unit 5
  //   170 Siddharth Kumar (D6) gap 16-22 Jan, Unit 1
  // ==========================================================

  // ---- Surgery — 21/11/2026 to 01/01/2027 (6 weeks) ----
  // Unit 1
  { sno: 178, start: "2026-11-21", end: "2027-01-01", dept: "Surgery", unit: "Unit 1" },
  { sno: 183, start: "2026-11-21", end: "2027-01-01", dept: "Surgery", unit: "Unit 1" },
  { sno: 235, start: "2026-11-21", end: "2027-01-01", dept: "Surgery", unit: "Unit 1" },
  { sno: 188, start: "2026-11-21", end: "2026-12-11", dept: "Surgery", unit: "Unit 1" },
  { sno: 193, start: "2026-11-21", end: "2026-12-18", dept: "Surgery", unit: "Unit 1" },
  { sno: 188, start: "2026-12-19", end: "2027-01-01", dept: "Surgery", unit: "Unit 1" },
  { sno: 193, start: "2026-12-26", end: "2027-01-01", dept: "Surgery", unit: "Unit 1" },
  // Unit 2
  { sno: 175, start: "2026-11-21", end: "2027-01-01", dept: "Surgery", unit: "Unit 2" },
  { sno: 179, start: "2026-11-21", end: "2027-01-01", dept: "Surgery", unit: "Unit 2" },
  { sno: 184, start: "2026-11-21", end: "2027-01-01", dept: "Surgery", unit: "Unit 2" },
  { sno: 189, start: "2026-11-21", end: "2026-12-11", dept: "Surgery", unit: "Unit 2" },
  { sno: 240, start: "2026-11-21", end: "2026-12-25", dept: "Surgery", unit: "Unit 2" },
  { sno: 189, start: "2026-12-19", end: "2027-01-01", dept: "Surgery", unit: "Unit 2" },
  // Unit 3
  { sno: 174, start: "2026-11-21", end: "2027-01-01", dept: "Surgery", unit: "Unit 3" },
  { sno: 180, start: "2026-11-21", end: "2027-01-01", dept: "Surgery", unit: "Unit 3" },
  { sno: 185, start: "2026-11-21", end: "2027-01-01", dept: "Surgery", unit: "Unit 3" },
  { sno: 194, start: "2026-11-21", end: "2026-12-25", dept: "Surgery", unit: "Unit 3" },
  { sno: 239, start: "2026-11-21", end: "2026-12-18", dept: "Surgery", unit: "Unit 3" },
  { sno: 239, start: "2026-12-26", end: "2027-01-01", dept: "Surgery", unit: "Unit 3" },
  // Unit 4
  { sno: 176, start: "2026-11-21", end: "2027-01-01", dept: "Surgery", unit: "Unit 4" },
  { sno: 181, start: "2026-11-21", end: "2027-01-01", dept: "Surgery", unit: "Unit 4" },
  { sno: 238, start: "2026-11-21", end: "2026-12-11", dept: "Surgery", unit: "Unit 4" },
  { sno: 190, start: "2026-11-21", end: "2026-12-18", dept: "Surgery", unit: "Unit 4" },
  { sno: 195, start: "2026-11-21", end: "2026-12-25", dept: "Surgery", unit: "Unit 4" },
  { sno: 238, start: "2026-12-19", end: "2027-01-01", dept: "Surgery", unit: "Unit 4" },
  { sno: 190, start: "2026-12-26", end: "2027-01-01", dept: "Surgery", unit: "Unit 4" },
  // Unit 5
  { sno: 177, start: "2026-11-21", end: "2027-01-01", dept: "Surgery", unit: "Unit 5" },
  { sno: 236, start: "2026-11-21", end: "2027-01-01", dept: "Surgery", unit: "Unit 5" },
  { sno: 186, start: "2026-11-21", end: "2026-12-11", dept: "Surgery", unit: "Unit 5" },
  { sno: 191, start: "2026-11-21", end: "2026-12-18", dept: "Surgery", unit: "Unit 5" },
  { sno: 196, start: "2026-11-21", end: "2026-12-25", dept: "Surgery", unit: "Unit 5" },
  { sno: 186, start: "2026-12-19", end: "2027-01-01", dept: "Surgery", unit: "Unit 5" },
  { sno: 191, start: "2026-12-26", end: "2027-01-01", dept: "Surgery", unit: "Unit 5" },
  // Unit 6
  { sno: 237, start: "2026-11-21", end: "2027-01-01", dept: "Surgery", unit: "Unit 6" },
  { sno: 182, start: "2026-11-21", end: "2027-01-01", dept: "Surgery", unit: "Unit 6" },
  { sno: 187, start: "2026-11-21", end: "2026-12-11", dept: "Surgery", unit: "Unit 6" },
  { sno: 192, start: "2026-11-21", end: "2026-12-18", dept: "Surgery", unit: "Unit 6" },
  { sno: 197, start: "2026-11-21", end: "2026-12-25", dept: "Surgery", unit: "Unit 6" },
  { sno: 187, start: "2026-12-19", end: "2027-01-01", dept: "Surgery", unit: "Unit 6" },
  { sno: 192, start: "2026-12-26", end: "2027-01-01", dept: "Surgery", unit: "Unit 6" },

  // ---- Surgery — 02/01 to 08/01/2027 (the greyed week) ----
  // Unit 1
  { sno: 188, start: "2027-01-02", end: "2027-01-08", dept: "Surgery", unit: "Unit 1" },
  { sno: 193, start: "2027-01-02", end: "2027-01-08", dept: "Surgery", unit: "Unit 1" },
  { sno: 233, start: "2027-01-02", end: "2027-01-08", dept: "Surgery", unit: "Unit 1" },
  { sno: 170, start: "2027-01-02", end: "2027-01-08", dept: "Surgery", unit: "Unit 1" },
  // Unit 2
  { sno: 189, start: "2027-01-02", end: "2027-01-08", dept: "Surgery", unit: "Unit 2" },
  { sno: 240, start: "2027-01-02", end: "2027-01-08", dept: "Surgery", unit: "Unit 2" },
  { sno: 166, start: "2027-01-02", end: "2027-01-08", dept: "Surgery", unit: "Unit 2" },
  { sno: 171, start: "2027-01-02", end: "2027-01-08", dept: "Surgery", unit: "Unit 2" },
  // Unit 3
  { sno: 194, start: "2027-01-02", end: "2027-01-08", dept: "Surgery", unit: "Unit 3" },
  { sno: 239, start: "2027-01-02", end: "2027-01-08", dept: "Surgery", unit: "Unit 3" },
  { sno: 167, start: "2027-01-02", end: "2027-01-08", dept: "Surgery", unit: "Unit 3" },
  { sno: 172, start: "2027-01-02", end: "2027-01-08", dept: "Surgery", unit: "Unit 3" },
  // Unit 4
  { sno: 238, start: "2027-01-02", end: "2027-01-08", dept: "Surgery", unit: "Unit 4" },
  { sno: 190, start: "2027-01-02", end: "2027-01-08", dept: "Surgery", unit: "Unit 4" },
  { sno: 195, start: "2027-01-02", end: "2027-01-08", dept: "Surgery", unit: "Unit 4" },
  { sno: 168, start: "2027-01-02", end: "2027-01-08", dept: "Surgery", unit: "Unit 4" },
  { sno: 173, start: "2027-01-02", end: "2027-01-08", dept: "Surgery", unit: "Unit 4" },
  // Unit 5
  { sno: 186, start: "2027-01-02", end: "2027-01-08", dept: "Surgery", unit: "Unit 5" },
  { sno: 191, start: "2027-01-02", end: "2027-01-08", dept: "Surgery", unit: "Unit 5" },
  { sno: 196, start: "2027-01-02", end: "2027-01-08", dept: "Surgery", unit: "Unit 5" },
  { sno: 169, start: "2027-01-02", end: "2027-01-08", dept: "Surgery", unit: "Unit 5" },
  // Unit 6
  { sno: 187, start: "2027-01-02", end: "2027-01-08", dept: "Surgery", unit: "Unit 6" },
  { sno: 192, start: "2027-01-02", end: "2027-01-08", dept: "Surgery", unit: "Unit 6" },
  { sno: 197, start: "2027-01-02", end: "2027-01-08", dept: "Surgery", unit: "Unit 6" },
  { sno: 234, start: "2027-01-02", end: "2027-01-08", dept: "Surgery", unit: "Unit 6" },

  // ---- Surgery — 09/01 to 19/02/2027 (6 weeks) ----
  // Unit 1
  { sno: 170, start: "2027-01-09", end: "2027-01-15", dept: "Surgery", unit: "Unit 1" },
  { sno: 149, start: "2027-01-09", end: "2027-02-19", dept: "Surgery", unit: "Unit 1" },
  { sno: 154, start: "2027-01-09", end: "2027-02-19", dept: "Surgery", unit: "Unit 1" },
  { sno: 159, start: "2027-01-09", end: "2027-02-19", dept: "Surgery", unit: "Unit 1" },
  { sno: 233, start: "2027-01-16", end: "2027-02-19", dept: "Surgery", unit: "Unit 1" },
  { sno: 170, start: "2027-01-23", end: "2027-02-19", dept: "Surgery", unit: "Unit 1" },
  // Unit 2
  { sno: 171, start: "2027-01-09", end: "2027-01-15", dept: "Surgery", unit: "Unit 2" },
  { sno: 155, start: "2027-01-09", end: "2027-02-19", dept: "Surgery", unit: "Unit 2" },
  { sno: 160, start: "2027-01-09", end: "2027-02-19", dept: "Surgery", unit: "Unit 2" },
  { sno: 165, start: "2027-01-09", end: "2027-02-19", dept: "Surgery", unit: "Unit 2" },
  { sno: 166, start: "2027-01-16", end: "2027-02-19", dept: "Surgery", unit: "Unit 2" },
  { sno: 171, start: "2027-01-23", end: "2027-02-19", dept: "Surgery", unit: "Unit 2" },
  // Unit 3
  { sno: 172, start: "2027-01-09", end: "2027-01-15", dept: "Surgery", unit: "Unit 3" },
  { sno: 151, start: "2027-01-09", end: "2027-02-19", dept: "Surgery", unit: "Unit 3" },
  { sno: 156, start: "2027-01-09", end: "2027-02-19", dept: "Surgery", unit: "Unit 3" },
  { sno: 161, start: "2027-01-09", end: "2027-02-19", dept: "Surgery", unit: "Unit 3" },
  { sno: 167, start: "2027-01-16", end: "2027-02-19", dept: "Surgery", unit: "Unit 3" },
  { sno: 172, start: "2027-01-23", end: "2027-02-19", dept: "Surgery", unit: "Unit 3" },
  // Unit 4
  { sno: 173, start: "2027-01-09", end: "2027-01-15", dept: "Surgery", unit: "Unit 4" },
  { sno: 152, start: "2027-01-09", end: "2027-02-19", dept: "Surgery", unit: "Unit 4" },
  { sno: 157, start: "2027-01-09", end: "2027-02-19", dept: "Surgery", unit: "Unit 4" },
  { sno: 208, start: "2027-01-09", end: "2027-02-19", dept: "Surgery", unit: "Unit 4" },
  { sno: 168, start: "2027-01-16", end: "2027-02-19", dept: "Surgery", unit: "Unit 4" },
  { sno: 173, start: "2027-01-23", end: "2027-02-19", dept: "Surgery", unit: "Unit 4" },
  // Unit 5
  { sno: 153, start: "2027-01-09", end: "2027-02-19", dept: "Surgery", unit: "Unit 5" },
  { sno: 206, start: "2027-01-09", end: "2027-02-19", dept: "Surgery", unit: "Unit 5" },
  { sno: 162, start: "2027-01-09", end: "2027-02-19", dept: "Surgery", unit: "Unit 5" },
  { sno: 164, start: "2027-01-09", end: "2027-02-19", dept: "Surgery", unit: "Unit 5" },
  { sno: 169, start: "2027-01-16", end: "2027-02-19", dept: "Surgery", unit: "Unit 5" },
  // Unit 6
  { sno: 234, start: "2027-01-09", end: "2027-01-15", dept: "Surgery", unit: "Unit 6" },
  { sno: 205, start: "2027-01-09", end: "2027-02-19", dept: "Surgery", unit: "Unit 6" },
  { sno: 158, start: "2027-01-09", end: "2027-02-19", dept: "Surgery", unit: "Unit 6" },
  { sno: 163, start: "2027-01-09", end: "2027-02-19", dept: "Surgery", unit: "Unit 6" },
  { sno: 150, start: "2027-01-09", end: "2027-02-19", dept: "Surgery", unit: "Unit 6" },
  { sno: 234, start: "2027-01-23", end: "2027-02-19", dept: "Surgery", unit: "Unit 6" },

  // ==========================================================
  // ANAESTHESIA — the remaining groups
  // Transcribed from the clearer photos. Unit VI carries two (and in C-6,
  // three) interns in some weeks, exactly as the sheet prints it — that is
  // the department's own allocation, not a transcription slip.
  // ==========================================================

  // B6 — 09/01/2027 to 22/01/2027
  { sno: 73, start: "2027-01-09", end: "2027-01-22", dept: "Anaesthesia", unit: "Unit 3" },
  { sno: 74, start: "2027-01-09", end: "2027-01-22", dept: "Anaesthesia", unit: "Unit 4" },
  { sno: 75, start: "2027-01-09", end: "2027-01-22", dept: "Anaesthesia", unit: "Unit 5" },
  { sno: 72, start: "2027-01-09", end: "2027-01-22", dept: "Anaesthesia", unit: "Unit 6" },
  { sno: 218, start: "2027-01-09", end: "2027-01-22", dept: "Anaesthesia", unit: "Unit 6" },

  // B10 — 06/02/2027 to 19/02/2027
  { sno: 91, start: "2027-02-06", end: "2027-02-19", dept: "Anaesthesia", unit: "Unit 1" },
  { sno: 222, start: "2027-02-06", end: "2027-02-19", dept: "Anaesthesia", unit: "Unit 2" },
  { sno: 89, start: "2027-02-06", end: "2027-02-19", dept: "Anaesthesia", unit: "Unit 5" },
  { sno: 88, start: "2027-02-06", end: "2027-02-19", dept: "Anaesthesia", unit: "Unit 6" },
  { sno: 90, start: "2027-02-06", end: "2027-02-19", dept: "Anaesthesia", unit: "Unit 6" },

  // C12 — 20/02/2027 to 05/03/2027
  { sno: 146, start: "2027-02-20", end: "2027-03-05", dept: "Anaesthesia", unit: "Unit 3" },
  { sno: 147, start: "2027-02-20", end: "2027-03-05", dept: "Anaesthesia", unit: "Unit 4" },
  { sno: 148, start: "2027-02-20", end: "2027-03-05", dept: "Anaesthesia", unit: "Unit 5" },
  { sno: 145, start: "2027-02-20", end: "2027-03-05", dept: "Anaesthesia", unit: "Unit 6" },
  { sno: 232, start: "2027-02-20", end: "2027-03-05", dept: "Anaesthesia", unit: "Unit 6" },

  // C4 — 27/03/2027 to 09/04/2027
  { sno: 115, start: "2027-03-27", end: "2027-04-09", dept: "Anaesthesia", unit: "Unit 1" },
  { sno: 116, start: "2027-03-27", end: "2027-04-09", dept: "Anaesthesia", unit: "Unit 2" },
  { sno: 207, start: "2027-03-27", end: "2027-04-09", dept: "Anaesthesia", unit: "Unit 3" },
  { sno: 113, start: "2027-03-27", end: "2027-04-09", dept: "Anaesthesia", unit: "Unit 6" },
  { sno: 114, start: "2027-03-27", end: "2027-04-09", dept: "Anaesthesia", unit: "Unit 6" },

  // C6 — 10/04/2027 to 23/04/2027
  { sno: 226, start: "2027-04-10", end: "2027-04-23", dept: "Anaesthesia", unit: "Unit 1" },
  { sno: 122, start: "2027-04-10", end: "2027-04-23", dept: "Anaesthesia", unit: "Unit 4" },
  { sno: 121, start: "2027-04-10", end: "2027-04-23", dept: "Anaesthesia", unit: "Unit 6" },
  { sno: 123, start: "2027-04-10", end: "2027-04-23", dept: "Anaesthesia", unit: "Unit 5" },
  { sno: 124, start: "2027-04-10", end: "2027-04-23", dept: "Anaesthesia", unit: "Unit 6" },

  // ==========================================================
  // ANAESTHESIA — 24/10/2026 to 06/11/2026 (groups A7 and A8)
  // Handwritten list shared by Dr Mona Arya. Unit VI carries two interns,
  // as printed.
  // ==========================================================
  // Unit 1
  { sno: 27, start: "2026-10-24", end: "2026-11-06", dept: "Anaesthesia", unit: "Unit 1" },
  { sno: 33, start: "2026-10-24", end: "2026-11-06", dept: "Anaesthesia", unit: "Unit 1" },
  // Unit 2
  { sno: 28, start: "2026-10-24", end: "2026-11-06", dept: "Anaesthesia", unit: "Unit 2" },
  { sno: 34, start: "2026-10-24", end: "2026-11-06", dept: "Anaesthesia", unit: "Unit 2" },
  // Unit 3
  { sno: 29, start: "2026-10-24", end: "2026-11-06", dept: "Anaesthesia", unit: "Unit 3" },
  { sno: 212, start: "2026-10-24", end: "2026-11-06", dept: "Anaesthesia", unit: "Unit 3" },
  // Unit 4
  { sno: 30, start: "2026-10-24", end: "2026-11-06", dept: "Anaesthesia", unit: "Unit 4" },
  // Unit 5
  { sno: 211, start: "2026-10-24", end: "2026-11-06", dept: "Anaesthesia", unit: "Unit 5" },
  // Unit 6
  { sno: 31, start: "2026-10-24", end: "2026-11-06", dept: "Anaesthesia", unit: "Unit 6" },
  { sno: 32, start: "2026-10-24", end: "2026-11-06", dept: "Anaesthesia", unit: "Unit 6" },

  // ==========================================================
  // MEDICINE — D batch
  //
  // Office of the Head of Medicine, both orders dated 06/11/26:
  //   No. 1230/med  D1-D6   21/11/2026 to 08/01/2027
  //   No. 1231/med  D7-D12  02/01/2027 to 19/02/2027
  //
  // The two periods overlap for one week (02/01 - 08/01), and that same week
  // is the greyed column of the Surgery Block III sheet, which lists 25 of
  // these interns. The master rotation says Surgery for exactly those 25 that
  // week, so pickPosting() prefers the row matching the weekly posting and
  // they stay on the surgical side. See the note there.
  // ==========================================================

  // ---- D1-D6 — 21/11/2026 to 08/01/2027 ----
  // Unit 1
  { sno: 149, start: "2026-11-21", end: "2027-01-08", dept: "Medicine", unit: "Unit 1" },
  { sno: 155, start: "2026-11-21", end: "2027-01-08", dept: "Medicine", unit: "Unit 1" },
  { sno: 161, start: "2026-11-21", end: "2027-01-08", dept: "Medicine", unit: "Unit 1" },
  { sno: 167, start: "2026-11-21", end: "2027-01-08", dept: "Medicine", unit: "Unit 1" },
  { sno: 173, start: "2026-11-21", end: "2027-01-08", dept: "Medicine", unit: "Unit 1" },
  // Unit 2
  { sno: 150, start: "2026-11-21", end: "2027-01-08", dept: "Medicine", unit: "Unit 2" },
  { sno: 156, start: "2026-11-21", end: "2027-01-08", dept: "Medicine", unit: "Unit 2" },
  { sno: 162, start: "2026-11-21", end: "2027-01-08", dept: "Medicine", unit: "Unit 2" },
  { sno: 168, start: "2026-11-21", end: "2027-01-08", dept: "Medicine", unit: "Unit 2" },
  { sno: 205, start: "2026-11-21", end: "2027-01-08", dept: "Medicine", unit: "Unit 2" },
  // Unit 3
  { sno: 151, start: "2026-11-21", end: "2027-01-08", dept: "Medicine", unit: "Unit 3" },
  { sno: 157, start: "2026-11-21", end: "2027-01-08", dept: "Medicine", unit: "Unit 3" },
  { sno: 163, start: "2026-11-21", end: "2027-01-08", dept: "Medicine", unit: "Unit 3" },
  { sno: 169, start: "2026-11-21", end: "2027-01-08", dept: "Medicine", unit: "Unit 3" },
  { sno: 206, start: "2026-11-21", end: "2027-01-08", dept: "Medicine", unit: "Unit 3" },
  // Unit 4
  { sno: 152, start: "2026-11-21", end: "2027-01-08", dept: "Medicine", unit: "Unit 4" },
  { sno: 158, start: "2026-11-21", end: "2027-01-08", dept: "Medicine", unit: "Unit 4" },
  { sno: 164, start: "2026-11-21", end: "2027-01-08", dept: "Medicine", unit: "Unit 4" },
  { sno: 170, start: "2026-11-21", end: "2027-01-08", dept: "Medicine", unit: "Unit 4" },
  { sno: 208, start: "2026-11-21", end: "2027-01-08", dept: "Medicine", unit: "Unit 4" },
  // Unit 5
  { sno: 153, start: "2026-11-21", end: "2027-01-08", dept: "Medicine", unit: "Unit 5" },
  { sno: 159, start: "2026-11-21", end: "2027-01-08", dept: "Medicine", unit: "Unit 5" },
  { sno: 165, start: "2026-11-21", end: "2027-01-08", dept: "Medicine", unit: "Unit 5" },
  { sno: 171, start: "2026-11-21", end: "2027-01-08", dept: "Medicine", unit: "Unit 5" },
  { sno: 233, start: "2026-11-21", end: "2027-01-08", dept: "Medicine", unit: "Unit 5" },
  // Unit 6
  { sno: 154, start: "2026-11-21", end: "2027-01-08", dept: "Medicine", unit: "Unit 6" },
  { sno: 160, start: "2026-11-21", end: "2027-01-08", dept: "Medicine", unit: "Unit 6" },
  { sno: 166, start: "2026-11-21", end: "2027-01-08", dept: "Medicine", unit: "Unit 6" },
  { sno: 172, start: "2026-11-21", end: "2027-01-08", dept: "Medicine", unit: "Unit 6" },
  { sno: 234, start: "2026-11-21", end: "2027-01-08", dept: "Medicine", unit: "Unit 6" },

  // ---- D7-D12 — 02/01/2027 to 19/02/2027 ----
  // Unit 1
  { sno: 179, start: "2027-01-02", end: "2027-02-19", dept: "Medicine", unit: "Unit 1" },
  { sno: 185, start: "2027-01-02", end: "2027-02-19", dept: "Medicine", unit: "Unit 1" },
  { sno: 191, start: "2027-01-02", end: "2027-02-19", dept: "Medicine", unit: "Unit 1" },
  { sno: 197, start: "2027-01-02", end: "2027-02-19", dept: "Medicine", unit: "Unit 1" },
  { sno: 240, start: "2027-01-02", end: "2027-02-19", dept: "Medicine", unit: "Unit 1" },
  // Unit 2
  { sno: 178, start: "2027-01-02", end: "2027-02-19", dept: "Medicine", unit: "Unit 2" },
  { sno: 184, start: "2027-01-02", end: "2027-02-19", dept: "Medicine", unit: "Unit 2" },
  { sno: 190, start: "2027-01-02", end: "2027-02-19", dept: "Medicine", unit: "Unit 2" },
  { sno: 196, start: "2027-01-02", end: "2027-02-19", dept: "Medicine", unit: "Unit 2" },
  { sno: 239, start: "2027-01-02", end: "2027-02-19", dept: "Medicine", unit: "Unit 2" },
  // Unit 3
  { sno: 177, start: "2027-01-02", end: "2027-02-19", dept: "Medicine", unit: "Unit 3" },
  { sno: 183, start: "2027-01-02", end: "2027-02-19", dept: "Medicine", unit: "Unit 3" },
  { sno: 189, start: "2027-01-02", end: "2027-02-19", dept: "Medicine", unit: "Unit 3" },
  { sno: 195, start: "2027-01-02", end: "2027-02-19", dept: "Medicine", unit: "Unit 3" },
  { sno: 238, start: "2027-01-02", end: "2027-02-19", dept: "Medicine", unit: "Unit 3" },
  // Unit 4
  { sno: 176, start: "2027-01-02", end: "2027-02-19", dept: "Medicine", unit: "Unit 4" },
  { sno: 182, start: "2027-01-02", end: "2027-02-19", dept: "Medicine", unit: "Unit 4" },
  { sno: 188, start: "2027-01-02", end: "2027-02-19", dept: "Medicine", unit: "Unit 4" },
  { sno: 194, start: "2027-01-02", end: "2027-02-19", dept: "Medicine", unit: "Unit 4" },
  { sno: 237, start: "2027-01-02", end: "2027-02-19", dept: "Medicine", unit: "Unit 4" },
  // Unit 5
  { sno: 175, start: "2027-01-02", end: "2027-02-19", dept: "Medicine", unit: "Unit 5" },
  { sno: 181, start: "2027-01-02", end: "2027-02-19", dept: "Medicine", unit: "Unit 5" },
  { sno: 187, start: "2027-01-02", end: "2027-02-19", dept: "Medicine", unit: "Unit 5" },
  { sno: 193, start: "2027-01-02", end: "2027-02-19", dept: "Medicine", unit: "Unit 5" },
  { sno: 236, start: "2027-01-02", end: "2027-02-19", dept: "Medicine", unit: "Unit 5" },
  // Unit 6
  { sno: 174, start: "2027-01-02", end: "2027-02-19", dept: "Medicine", unit: "Unit 6" },
  { sno: 180, start: "2027-01-02", end: "2027-02-19", dept: "Medicine", unit: "Unit 6" },
  { sno: 186, start: "2027-01-02", end: "2027-02-19", dept: "Medicine", unit: "Unit 6" },
  { sno: 192, start: "2027-01-02", end: "2027-02-19", dept: "Medicine", unit: "Unit 6" },
  { sno: 235, start: "2027-01-02", end: "2027-02-19", dept: "Medicine", unit: "Unit 6" },

];
