// ============================================================
// UNIT POSTINGS — paste new unit-wise roster data here.
//
// One entry = one intern, in one unit, for one date range:
//
//   { sno: 149,                                  // S.No from the intern list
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

  // ==========================================================
  // ENT — B11 and B12, 19/12/2026 to 01/01/2027
  //
  // "LIST OF INTERNS POSTED IN ENT dept.", effective 19/12/26 to 1/1/27,
  // signed 17/12/26. Three groups, Roman numerals on the sheet.
  // Matches the rotation: B11 and B12 are in ENT for weeks 31-32.
  // ==========================================================

  { sno: 92, start: "2026-12-19", end: "2027-01-01", dept: "ENT", unit: "Unit 1" },
  { sno: 93, start: "2026-12-19", end: "2027-01-01", dept: "ENT", unit: "Unit 1" },
  { sno: 94, start: "2026-12-19", end: "2027-01-01", dept: "ENT", unit: "Unit 1" },
  { sno: 224, start: "2026-12-19", end: "2027-01-01", dept: "ENT", unit: "Unit 1" },

  { sno: 95, start: "2026-12-19", end: "2027-01-01", dept: "ENT", unit: "Unit 2" },
  { sno: 223, start: "2026-12-19", end: "2027-01-01", dept: "ENT", unit: "Unit 2" },
  { sno: 96, start: "2026-12-19", end: "2027-01-01", dept: "ENT", unit: "Unit 2" },

  { sno: 97, start: "2026-12-19", end: "2027-01-01", dept: "ENT", unit: "Unit 3" },
  { sno: 98, start: "2026-12-19", end: "2027-01-01", dept: "ENT", unit: "Unit 3" },
  { sno: 99, start: "2026-12-19", end: "2027-01-01", dept: "ENT", unit: "Unit 3" },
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


  // ==========================================================
  // MEDICINE — B1-B6, 23/05/2026 to 10/07/2026
  //
  // Handwritten Medicine intern roster: "B1-B6 batch, 23.5.26 to 10.7.26,
  // internship S.No. (51-75)". Five per unit, contiguous 51-75.
  //
  // The six supplementary members of B1-B6 (200, 201, 202, 217, 218, 242)
  // are not on the sheet, so they are not encoded.
  // ==========================================================
  // Unit 1
  { sno: 51, start: "2026-05-23", end: "2026-07-10", dept: "Medicine", unit: "Unit 1" },
  { sno: 57, start: "2026-05-23", end: "2026-07-10", dept: "Medicine", unit: "Unit 1" },
  { sno: 63, start: "2026-05-23", end: "2026-07-10", dept: "Medicine", unit: "Unit 1" },
  { sno: 69, start: "2026-05-23", end: "2026-07-10", dept: "Medicine", unit: "Unit 1" },
  { sno: 75, start: "2026-05-23", end: "2026-07-10", dept: "Medicine", unit: "Unit 1" },
  // Unit 2
  { sno: 52, start: "2026-05-23", end: "2026-07-10", dept: "Medicine", unit: "Unit 2" },
  { sno: 58, start: "2026-05-23", end: "2026-07-10", dept: "Medicine", unit: "Unit 2" },
  { sno: 64, start: "2026-05-23", end: "2026-07-10", dept: "Medicine", unit: "Unit 2" },
  { sno: 70, start: "2026-05-23", end: "2026-07-10", dept: "Medicine", unit: "Unit 2" },
  // Unit 3
  { sno: 53, start: "2026-05-23", end: "2026-07-10", dept: "Medicine", unit: "Unit 3" },
  { sno: 59, start: "2026-05-23", end: "2026-07-10", dept: "Medicine", unit: "Unit 3" },
  { sno: 65, start: "2026-05-23", end: "2026-07-10", dept: "Medicine", unit: "Unit 3" },
  { sno: 71, start: "2026-05-23", end: "2026-07-10", dept: "Medicine", unit: "Unit 3" },
  // Unit 4
  { sno: 54, start: "2026-05-23", end: "2026-07-10", dept: "Medicine", unit: "Unit 4" },
  { sno: 60, start: "2026-05-23", end: "2026-07-10", dept: "Medicine", unit: "Unit 4" },
  { sno: 66, start: "2026-05-23", end: "2026-07-10", dept: "Medicine", unit: "Unit 4" },
  { sno: 72, start: "2026-05-23", end: "2026-07-10", dept: "Medicine", unit: "Unit 4" },
  // Unit 5
  { sno: 55, start: "2026-05-23", end: "2026-07-10", dept: "Medicine", unit: "Unit 5" },
  { sno: 61, start: "2026-05-23", end: "2026-07-10", dept: "Medicine", unit: "Unit 5" },
  { sno: 67, start: "2026-05-23", end: "2026-07-10", dept: "Medicine", unit: "Unit 5" },
  { sno: 73, start: "2026-05-23", end: "2026-07-10", dept: "Medicine", unit: "Unit 5" },
  // Unit 6
  { sno: 56, start: "2026-05-23", end: "2026-07-10", dept: "Medicine", unit: "Unit 6" },
  { sno: 62, start: "2026-05-23", end: "2026-07-10", dept: "Medicine", unit: "Unit 6" },
  { sno: 68, start: "2026-05-23", end: "2026-07-10", dept: "Medicine", unit: "Unit 6" },
  { sno: 74, start: "2026-05-23", end: "2026-07-10", dept: "Medicine", unit: "Unit 6" },

  // ==========================================================
  // PAEDIATRICS — the remaining periods, generated from the pattern
  //
  // The department posts two batches at a time for 3 weeks, a new pair
  // starting every 2 weeks. Ward sequence:
  //   13A, PICU, 13B, NSY(38), 15, 17, 19A, 19B, HDU, 16
  // Interns ordered by S.No, contiguous block first; weeks 1 and 2 identical,
  // week 3 swaps each adjacent pair.
  //
  // Verified against the three transcribed orders and then against the five
  // A-batch orders that arrived later: 123 of 135 rotations matched exactly,
  // the rest being the duplicate names and supplementary ordering. Those five
  // are now sourced below rather than generated.
  //
  // These periods are DERIVED. Replace each when the order arrives.
  // ==========================================================

  // ---- D1+D2 — 2026-05-23 to 2026-06-12 (10 interns) ----
  // week 1: 2026-05-23 to 2026-05-29
  { sno: 149, start: "2026-05-23", end: "2026-05-29", dept: "Paediatrics", unit: "13A" },
  { sno: 150, start: "2026-05-23", end: "2026-05-29", dept: "Paediatrics", unit: "PICU" },
  { sno: 151, start: "2026-05-23", end: "2026-05-29", dept: "Paediatrics", unit: "13B" },
  { sno: 152, start: "2026-05-23", end: "2026-05-29", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 153, start: "2026-05-23", end: "2026-05-29", dept: "Paediatrics", unit: "15" },
  { sno: 154, start: "2026-05-23", end: "2026-05-29", dept: "Paediatrics", unit: "17" },
  { sno: 155, start: "2026-05-23", end: "2026-05-29", dept: "Paediatrics", unit: "19A" },
  { sno: 156, start: "2026-05-23", end: "2026-05-29", dept: "Paediatrics", unit: "19B" },
  { sno: 157, start: "2026-05-23", end: "2026-05-29", dept: "Paediatrics", unit: "HDU" },
  { sno: 205, start: "2026-05-23", end: "2026-05-29", dept: "Paediatrics", unit: "16" },
  // week 2: 2026-05-30 to 2026-06-05
  { sno: 149, start: "2026-05-30", end: "2026-06-05", dept: "Paediatrics", unit: "13A" },
  { sno: 150, start: "2026-05-30", end: "2026-06-05", dept: "Paediatrics", unit: "PICU" },
  { sno: 151, start: "2026-05-30", end: "2026-06-05", dept: "Paediatrics", unit: "13B" },
  { sno: 152, start: "2026-05-30", end: "2026-06-05", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 153, start: "2026-05-30", end: "2026-06-05", dept: "Paediatrics", unit: "15" },
  { sno: 154, start: "2026-05-30", end: "2026-06-05", dept: "Paediatrics", unit: "17" },
  { sno: 155, start: "2026-05-30", end: "2026-06-05", dept: "Paediatrics", unit: "19A" },
  { sno: 156, start: "2026-05-30", end: "2026-06-05", dept: "Paediatrics", unit: "19B" },
  { sno: 157, start: "2026-05-30", end: "2026-06-05", dept: "Paediatrics", unit: "HDU" },
  { sno: 205, start: "2026-05-30", end: "2026-06-05", dept: "Paediatrics", unit: "16" },
  // week 3: 2026-06-06 to 2026-06-12
  { sno: 149, start: "2026-06-06", end: "2026-06-12", dept: "Paediatrics", unit: "PICU" },
  { sno: 150, start: "2026-06-06", end: "2026-06-12", dept: "Paediatrics", unit: "13A" },
  { sno: 151, start: "2026-06-06", end: "2026-06-12", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 152, start: "2026-06-06", end: "2026-06-12", dept: "Paediatrics", unit: "13B" },
  { sno: 153, start: "2026-06-06", end: "2026-06-12", dept: "Paediatrics", unit: "17" },
  { sno: 154, start: "2026-06-06", end: "2026-06-12", dept: "Paediatrics", unit: "15" },
  { sno: 155, start: "2026-06-06", end: "2026-06-12", dept: "Paediatrics", unit: "19B" },
  { sno: 156, start: "2026-06-06", end: "2026-06-12", dept: "Paediatrics", unit: "19A" },
  { sno: 157, start: "2026-06-06", end: "2026-06-12", dept: "Paediatrics", unit: "16" },
  { sno: 205, start: "2026-06-06", end: "2026-06-12", dept: "Paediatrics", unit: "HDU" },

  // ---- D3+D4 — 2026-06-06 to 2026-06-26 (10 interns) ----
  // week 1: 2026-06-06 to 2026-06-12
  { sno: 158, start: "2026-06-06", end: "2026-06-12", dept: "Paediatrics", unit: "13A" },
  { sno: 159, start: "2026-06-06", end: "2026-06-12", dept: "Paediatrics", unit: "PICU" },
  { sno: 160, start: "2026-06-06", end: "2026-06-12", dept: "Paediatrics", unit: "13B" },
  { sno: 161, start: "2026-06-06", end: "2026-06-12", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 162, start: "2026-06-06", end: "2026-06-12", dept: "Paediatrics", unit: "15" },
  { sno: 163, start: "2026-06-06", end: "2026-06-12", dept: "Paediatrics", unit: "17" },
  { sno: 164, start: "2026-06-06", end: "2026-06-12", dept: "Paediatrics", unit: "19A" },
  { sno: 165, start: "2026-06-06", end: "2026-06-12", dept: "Paediatrics", unit: "19B" },
  { sno: 206, start: "2026-06-06", end: "2026-06-12", dept: "Paediatrics", unit: "HDU" },
  { sno: 208, start: "2026-06-06", end: "2026-06-12", dept: "Paediatrics", unit: "16" },
  // week 2: 2026-06-13 to 2026-06-19
  { sno: 158, start: "2026-06-13", end: "2026-06-19", dept: "Paediatrics", unit: "13A" },
  { sno: 159, start: "2026-06-13", end: "2026-06-19", dept: "Paediatrics", unit: "PICU" },
  { sno: 160, start: "2026-06-13", end: "2026-06-19", dept: "Paediatrics", unit: "13B" },
  { sno: 161, start: "2026-06-13", end: "2026-06-19", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 162, start: "2026-06-13", end: "2026-06-19", dept: "Paediatrics", unit: "15" },
  { sno: 163, start: "2026-06-13", end: "2026-06-19", dept: "Paediatrics", unit: "17" },
  { sno: 164, start: "2026-06-13", end: "2026-06-19", dept: "Paediatrics", unit: "19A" },
  { sno: 165, start: "2026-06-13", end: "2026-06-19", dept: "Paediatrics", unit: "19B" },
  { sno: 206, start: "2026-06-13", end: "2026-06-19", dept: "Paediatrics", unit: "HDU" },
  { sno: 208, start: "2026-06-13", end: "2026-06-19", dept: "Paediatrics", unit: "16" },
  // week 3: 2026-06-20 to 2026-06-26
  { sno: 158, start: "2026-06-20", end: "2026-06-26", dept: "Paediatrics", unit: "PICU" },
  { sno: 159, start: "2026-06-20", end: "2026-06-26", dept: "Paediatrics", unit: "13A" },
  { sno: 160, start: "2026-06-20", end: "2026-06-26", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 161, start: "2026-06-20", end: "2026-06-26", dept: "Paediatrics", unit: "13B" },
  { sno: 162, start: "2026-06-20", end: "2026-06-26", dept: "Paediatrics", unit: "17" },
  { sno: 163, start: "2026-06-20", end: "2026-06-26", dept: "Paediatrics", unit: "15" },
  { sno: 164, start: "2026-06-20", end: "2026-06-26", dept: "Paediatrics", unit: "19B" },
  { sno: 165, start: "2026-06-20", end: "2026-06-26", dept: "Paediatrics", unit: "19A" },
  { sno: 206, start: "2026-06-20", end: "2026-06-26", dept: "Paediatrics", unit: "16" },
  { sno: 208, start: "2026-06-20", end: "2026-06-26", dept: "Paediatrics", unit: "HDU" },

  // ---- D5+D6 — 2026-06-20 to 2026-07-10 (10 interns) ----
  // week 1: 2026-06-20 to 2026-06-26
  { sno: 166, start: "2026-06-20", end: "2026-06-26", dept: "Paediatrics", unit: "13A" },
  { sno: 167, start: "2026-06-20", end: "2026-06-26", dept: "Paediatrics", unit: "PICU" },
  { sno: 168, start: "2026-06-20", end: "2026-06-26", dept: "Paediatrics", unit: "13B" },
  { sno: 169, start: "2026-06-20", end: "2026-06-26", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 170, start: "2026-06-20", end: "2026-06-26", dept: "Paediatrics", unit: "15" },
  { sno: 171, start: "2026-06-20", end: "2026-06-26", dept: "Paediatrics", unit: "17" },
  { sno: 172, start: "2026-06-20", end: "2026-06-26", dept: "Paediatrics", unit: "19A" },
  { sno: 173, start: "2026-06-20", end: "2026-06-26", dept: "Paediatrics", unit: "19B" },
  { sno: 233, start: "2026-06-20", end: "2026-06-26", dept: "Paediatrics", unit: "HDU" },
  { sno: 234, start: "2026-06-20", end: "2026-06-26", dept: "Paediatrics", unit: "16" },
  // week 2: 2026-06-27 to 2026-07-03
  { sno: 166, start: "2026-06-27", end: "2026-07-03", dept: "Paediatrics", unit: "13A" },
  { sno: 167, start: "2026-06-27", end: "2026-07-03", dept: "Paediatrics", unit: "PICU" },
  { sno: 168, start: "2026-06-27", end: "2026-07-03", dept: "Paediatrics", unit: "13B" },
  { sno: 169, start: "2026-06-27", end: "2026-07-03", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 170, start: "2026-06-27", end: "2026-07-03", dept: "Paediatrics", unit: "15" },
  { sno: 171, start: "2026-06-27", end: "2026-07-03", dept: "Paediatrics", unit: "17" },
  { sno: 172, start: "2026-06-27", end: "2026-07-03", dept: "Paediatrics", unit: "19A" },
  { sno: 173, start: "2026-06-27", end: "2026-07-03", dept: "Paediatrics", unit: "19B" },
  { sno: 233, start: "2026-06-27", end: "2026-07-03", dept: "Paediatrics", unit: "HDU" },
  { sno: 234, start: "2026-06-27", end: "2026-07-03", dept: "Paediatrics", unit: "16" },
  // week 3: 2026-07-04 to 2026-07-10
  { sno: 166, start: "2026-07-04", end: "2026-07-10", dept: "Paediatrics", unit: "PICU" },
  { sno: 167, start: "2026-07-04", end: "2026-07-10", dept: "Paediatrics", unit: "13A" },
  { sno: 168, start: "2026-07-04", end: "2026-07-10", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 169, start: "2026-07-04", end: "2026-07-10", dept: "Paediatrics", unit: "13B" },
  { sno: 170, start: "2026-07-04", end: "2026-07-10", dept: "Paediatrics", unit: "17" },
  { sno: 171, start: "2026-07-04", end: "2026-07-10", dept: "Paediatrics", unit: "15" },
  { sno: 172, start: "2026-07-04", end: "2026-07-10", dept: "Paediatrics", unit: "19B" },
  { sno: 173, start: "2026-07-04", end: "2026-07-10", dept: "Paediatrics", unit: "19A" },
  { sno: 233, start: "2026-07-04", end: "2026-07-10", dept: "Paediatrics", unit: "16" },
  { sno: 234, start: "2026-07-04", end: "2026-07-10", dept: "Paediatrics", unit: "HDU" },

  // ---- D7+D8 — 2026-07-04 to 2026-07-24 (10 interns) ----
  // week 1: 2026-07-04 to 2026-07-10
  { sno: 174, start: "2026-07-04", end: "2026-07-10", dept: "Paediatrics", unit: "13A" },
  { sno: 175, start: "2026-07-04", end: "2026-07-10", dept: "Paediatrics", unit: "PICU" },
  { sno: 176, start: "2026-07-04", end: "2026-07-10", dept: "Paediatrics", unit: "13B" },
  { sno: 177, start: "2026-07-04", end: "2026-07-10", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 178, start: "2026-07-04", end: "2026-07-10", dept: "Paediatrics", unit: "15" },
  { sno: 179, start: "2026-07-04", end: "2026-07-10", dept: "Paediatrics", unit: "17" },
  { sno: 180, start: "2026-07-04", end: "2026-07-10", dept: "Paediatrics", unit: "19A" },
  { sno: 181, start: "2026-07-04", end: "2026-07-10", dept: "Paediatrics", unit: "19B" },
  { sno: 235, start: "2026-07-04", end: "2026-07-10", dept: "Paediatrics", unit: "HDU" },
  { sno: 236, start: "2026-07-04", end: "2026-07-10", dept: "Paediatrics", unit: "16" },
  // week 2: 2026-07-11 to 2026-07-17
  { sno: 174, start: "2026-07-11", end: "2026-07-17", dept: "Paediatrics", unit: "13A" },
  { sno: 175, start: "2026-07-11", end: "2026-07-17", dept: "Paediatrics", unit: "PICU" },
  { sno: 176, start: "2026-07-11", end: "2026-07-17", dept: "Paediatrics", unit: "13B" },
  { sno: 177, start: "2026-07-11", end: "2026-07-17", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 178, start: "2026-07-11", end: "2026-07-17", dept: "Paediatrics", unit: "15" },
  { sno: 179, start: "2026-07-11", end: "2026-07-17", dept: "Paediatrics", unit: "17" },
  { sno: 180, start: "2026-07-11", end: "2026-07-17", dept: "Paediatrics", unit: "19A" },
  { sno: 181, start: "2026-07-11", end: "2026-07-17", dept: "Paediatrics", unit: "19B" },
  { sno: 235, start: "2026-07-11", end: "2026-07-17", dept: "Paediatrics", unit: "HDU" },
  { sno: 236, start: "2026-07-11", end: "2026-07-17", dept: "Paediatrics", unit: "16" },
  // week 3: 2026-07-18 to 2026-07-24
  { sno: 174, start: "2026-07-18", end: "2026-07-24", dept: "Paediatrics", unit: "PICU" },
  { sno: 175, start: "2026-07-18", end: "2026-07-24", dept: "Paediatrics", unit: "13A" },
  { sno: 176, start: "2026-07-18", end: "2026-07-24", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 177, start: "2026-07-18", end: "2026-07-24", dept: "Paediatrics", unit: "13B" },
  { sno: 178, start: "2026-07-18", end: "2026-07-24", dept: "Paediatrics", unit: "17" },
  { sno: 179, start: "2026-07-18", end: "2026-07-24", dept: "Paediatrics", unit: "15" },
  { sno: 180, start: "2026-07-18", end: "2026-07-24", dept: "Paediatrics", unit: "19B" },
  { sno: 181, start: "2026-07-18", end: "2026-07-24", dept: "Paediatrics", unit: "19A" },
  { sno: 235, start: "2026-07-18", end: "2026-07-24", dept: "Paediatrics", unit: "16" },
  { sno: 236, start: "2026-07-18", end: "2026-07-24", dept: "Paediatrics", unit: "HDU" },

  // ---- D10+D9 — 2026-07-18 to 2026-08-07 (10 interns) ----
  // week 1: 2026-07-18 to 2026-07-24
  { sno: 182, start: "2026-07-18", end: "2026-07-24", dept: "Paediatrics", unit: "13A" },
  { sno: 183, start: "2026-07-18", end: "2026-07-24", dept: "Paediatrics", unit: "PICU" },
  { sno: 184, start: "2026-07-18", end: "2026-07-24", dept: "Paediatrics", unit: "13B" },
  { sno: 185, start: "2026-07-18", end: "2026-07-24", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 186, start: "2026-07-18", end: "2026-07-24", dept: "Paediatrics", unit: "15" },
  { sno: 187, start: "2026-07-18", end: "2026-07-24", dept: "Paediatrics", unit: "17" },
  { sno: 188, start: "2026-07-18", end: "2026-07-24", dept: "Paediatrics", unit: "19A" },
  { sno: 189, start: "2026-07-18", end: "2026-07-24", dept: "Paediatrics", unit: "19B" },
  { sno: 237, start: "2026-07-18", end: "2026-07-24", dept: "Paediatrics", unit: "HDU" },
  { sno: 238, start: "2026-07-18", end: "2026-07-24", dept: "Paediatrics", unit: "16" },
  // week 2: 2026-07-25 to 2026-07-31
  { sno: 182, start: "2026-07-25", end: "2026-07-31", dept: "Paediatrics", unit: "13A" },
  { sno: 183, start: "2026-07-25", end: "2026-07-31", dept: "Paediatrics", unit: "PICU" },
  { sno: 184, start: "2026-07-25", end: "2026-07-31", dept: "Paediatrics", unit: "13B" },
  { sno: 185, start: "2026-07-25", end: "2026-07-31", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 186, start: "2026-07-25", end: "2026-07-31", dept: "Paediatrics", unit: "15" },
  { sno: 187, start: "2026-07-25", end: "2026-07-31", dept: "Paediatrics", unit: "17" },
  { sno: 188, start: "2026-07-25", end: "2026-07-31", dept: "Paediatrics", unit: "19A" },
  { sno: 189, start: "2026-07-25", end: "2026-07-31", dept: "Paediatrics", unit: "19B" },
  { sno: 237, start: "2026-07-25", end: "2026-07-31", dept: "Paediatrics", unit: "HDU" },
  { sno: 238, start: "2026-07-25", end: "2026-07-31", dept: "Paediatrics", unit: "16" },
  // week 3: 2026-08-01 to 2026-08-07
  { sno: 182, start: "2026-08-01", end: "2026-08-07", dept: "Paediatrics", unit: "PICU" },
  { sno: 183, start: "2026-08-01", end: "2026-08-07", dept: "Paediatrics", unit: "13A" },
  { sno: 184, start: "2026-08-01", end: "2026-08-07", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 185, start: "2026-08-01", end: "2026-08-07", dept: "Paediatrics", unit: "13B" },
  { sno: 186, start: "2026-08-01", end: "2026-08-07", dept: "Paediatrics", unit: "17" },
  { sno: 187, start: "2026-08-01", end: "2026-08-07", dept: "Paediatrics", unit: "15" },
  { sno: 188, start: "2026-08-01", end: "2026-08-07", dept: "Paediatrics", unit: "19B" },
  { sno: 189, start: "2026-08-01", end: "2026-08-07", dept: "Paediatrics", unit: "19A" },
  { sno: 237, start: "2026-08-01", end: "2026-08-07", dept: "Paediatrics", unit: "16" },
  { sno: 238, start: "2026-08-01", end: "2026-08-07", dept: "Paediatrics", unit: "HDU" },

  // ---- D11+D12 — 2026-08-01 to 2026-08-21 (10 interns) ----
  // week 1: 2026-08-01 to 2026-08-07
  { sno: 190, start: "2026-08-01", end: "2026-08-07", dept: "Paediatrics", unit: "13A" },
  { sno: 191, start: "2026-08-01", end: "2026-08-07", dept: "Paediatrics", unit: "PICU" },
  { sno: 192, start: "2026-08-01", end: "2026-08-07", dept: "Paediatrics", unit: "13B" },
  { sno: 193, start: "2026-08-01", end: "2026-08-07", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 194, start: "2026-08-01", end: "2026-08-07", dept: "Paediatrics", unit: "15" },
  { sno: 195, start: "2026-08-01", end: "2026-08-07", dept: "Paediatrics", unit: "17" },
  { sno: 196, start: "2026-08-01", end: "2026-08-07", dept: "Paediatrics", unit: "19A" },
  { sno: 197, start: "2026-08-01", end: "2026-08-07", dept: "Paediatrics", unit: "19B" },
  { sno: 239, start: "2026-08-01", end: "2026-08-07", dept: "Paediatrics", unit: "HDU" },
  { sno: 240, start: "2026-08-01", end: "2026-08-07", dept: "Paediatrics", unit: "16" },
  // week 2: 2026-08-08 to 2026-08-14
  { sno: 190, start: "2026-08-08", end: "2026-08-14", dept: "Paediatrics", unit: "13A" },
  { sno: 191, start: "2026-08-08", end: "2026-08-14", dept: "Paediatrics", unit: "PICU" },
  { sno: 192, start: "2026-08-08", end: "2026-08-14", dept: "Paediatrics", unit: "13B" },
  { sno: 193, start: "2026-08-08", end: "2026-08-14", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 194, start: "2026-08-08", end: "2026-08-14", dept: "Paediatrics", unit: "15" },
  { sno: 195, start: "2026-08-08", end: "2026-08-14", dept: "Paediatrics", unit: "17" },
  { sno: 196, start: "2026-08-08", end: "2026-08-14", dept: "Paediatrics", unit: "19A" },
  { sno: 197, start: "2026-08-08", end: "2026-08-14", dept: "Paediatrics", unit: "19B" },
  { sno: 239, start: "2026-08-08", end: "2026-08-14", dept: "Paediatrics", unit: "HDU" },
  { sno: 240, start: "2026-08-08", end: "2026-08-14", dept: "Paediatrics", unit: "16" },
  // week 3: 2026-08-15 to 2026-08-21
  { sno: 190, start: "2026-08-15", end: "2026-08-21", dept: "Paediatrics", unit: "PICU" },
  { sno: 191, start: "2026-08-15", end: "2026-08-21", dept: "Paediatrics", unit: "13A" },
  { sno: 192, start: "2026-08-15", end: "2026-08-21", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 193, start: "2026-08-15", end: "2026-08-21", dept: "Paediatrics", unit: "13B" },
  { sno: 194, start: "2026-08-15", end: "2026-08-21", dept: "Paediatrics", unit: "17" },
  { sno: 195, start: "2026-08-15", end: "2026-08-21", dept: "Paediatrics", unit: "15" },
  { sno: 196, start: "2026-08-15", end: "2026-08-21", dept: "Paediatrics", unit: "19B" },
  { sno: 197, start: "2026-08-15", end: "2026-08-21", dept: "Paediatrics", unit: "19A" },
  { sno: 239, start: "2026-08-15", end: "2026-08-21", dept: "Paediatrics", unit: "16" },
  { sno: 240, start: "2026-08-15", end: "2026-08-21", dept: "Paediatrics", unit: "HDU" },

  // ---- B3+B4 — 2026-12-05 to 2026-12-25 (10 interns) ----
  // week 1: 2026-12-05 to 2026-12-11
  { sno: 60, start: "2026-12-05", end: "2026-12-11", dept: "Paediatrics", unit: "13A" },
  { sno: 61, start: "2026-12-05", end: "2026-12-11", dept: "Paediatrics", unit: "PICU" },
  { sno: 62, start: "2026-12-05", end: "2026-12-11", dept: "Paediatrics", unit: "13B" },
  { sno: 63, start: "2026-12-05", end: "2026-12-11", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 64, start: "2026-12-05", end: "2026-12-11", dept: "Paediatrics", unit: "15" },
  { sno: 65, start: "2026-12-05", end: "2026-12-11", dept: "Paediatrics", unit: "17" },
  { sno: 66, start: "2026-12-05", end: "2026-12-11", dept: "Paediatrics", unit: "19A" },
  { sno: 67, start: "2026-12-05", end: "2026-12-11", dept: "Paediatrics", unit: "19B" },
  { sno: 201, start: "2026-12-05", end: "2026-12-11", dept: "Paediatrics", unit: "HDU" },
  { sno: 202, start: "2026-12-05", end: "2026-12-11", dept: "Paediatrics", unit: "16" },
  // week 2: 2026-12-12 to 2026-12-18
  { sno: 60, start: "2026-12-12", end: "2026-12-18", dept: "Paediatrics", unit: "13A" },
  { sno: 61, start: "2026-12-12", end: "2026-12-18", dept: "Paediatrics", unit: "PICU" },
  { sno: 62, start: "2026-12-12", end: "2026-12-18", dept: "Paediatrics", unit: "13B" },
  { sno: 63, start: "2026-12-12", end: "2026-12-18", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 64, start: "2026-12-12", end: "2026-12-18", dept: "Paediatrics", unit: "15" },
  { sno: 65, start: "2026-12-12", end: "2026-12-18", dept: "Paediatrics", unit: "17" },
  { sno: 66, start: "2026-12-12", end: "2026-12-18", dept: "Paediatrics", unit: "19A" },
  { sno: 67, start: "2026-12-12", end: "2026-12-18", dept: "Paediatrics", unit: "19B" },
  { sno: 201, start: "2026-12-12", end: "2026-12-18", dept: "Paediatrics", unit: "HDU" },
  { sno: 202, start: "2026-12-12", end: "2026-12-18", dept: "Paediatrics", unit: "16" },
  // week 3: 2026-12-19 to 2026-12-25
  { sno: 60, start: "2026-12-19", end: "2026-12-25", dept: "Paediatrics", unit: "PICU" },
  { sno: 61, start: "2026-12-19", end: "2026-12-25", dept: "Paediatrics", unit: "13A" },
  { sno: 62, start: "2026-12-19", end: "2026-12-25", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 63, start: "2026-12-19", end: "2026-12-25", dept: "Paediatrics", unit: "13B" },
  { sno: 64, start: "2026-12-19", end: "2026-12-25", dept: "Paediatrics", unit: "17" },
  { sno: 65, start: "2026-12-19", end: "2026-12-25", dept: "Paediatrics", unit: "15" },
  { sno: 66, start: "2026-12-19", end: "2026-12-25", dept: "Paediatrics", unit: "19B" },
  { sno: 67, start: "2026-12-19", end: "2026-12-25", dept: "Paediatrics", unit: "19A" },
  { sno: 201, start: "2026-12-19", end: "2026-12-25", dept: "Paediatrics", unit: "16" },
  { sno: 202, start: "2026-12-19", end: "2026-12-25", dept: "Paediatrics", unit: "HDU" },

  // ---- B5+B6 — from the department order, 19/12/2026 to 08/01/2027 ----
  // Dispatch no. 634, dated 04/12/26, signed Dr. Monica Juneja.
  // Transcribed exactly; the weekly pattern here matches it 30 rows for 30.
  { sno: 68, start: "2026-12-19", end: "2026-12-25", dept: "Paediatrics", unit: "13A" },
  { sno: 68, start: "2026-12-26", end: "2027-01-01", dept: "Paediatrics", unit: "13A" },
  { sno: 68, start: "2027-01-02", end: "2027-01-08", dept: "Paediatrics", unit: "PICU" },
  { sno: 69, start: "2026-12-19", end: "2026-12-25", dept: "Paediatrics", unit: "PICU" },
  { sno: 69, start: "2026-12-26", end: "2027-01-01", dept: "Paediatrics", unit: "PICU" },
  { sno: 69, start: "2027-01-02", end: "2027-01-08", dept: "Paediatrics", unit: "13A" },
  { sno: 70, start: "2026-12-19", end: "2026-12-25", dept: "Paediatrics", unit: "13B" },
  { sno: 70, start: "2026-12-26", end: "2027-01-01", dept: "Paediatrics", unit: "13B" },
  { sno: 70, start: "2027-01-02", end: "2027-01-08", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 71, start: "2026-12-19", end: "2026-12-25", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 71, start: "2026-12-26", end: "2027-01-01", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 71, start: "2027-01-02", end: "2027-01-08", dept: "Paediatrics", unit: "13B" },
  { sno: 72, start: "2026-12-19", end: "2026-12-25", dept: "Paediatrics", unit: "15" },
  { sno: 72, start: "2026-12-26", end: "2027-01-01", dept: "Paediatrics", unit: "15" },
  { sno: 72, start: "2027-01-02", end: "2027-01-08", dept: "Paediatrics", unit: "17" },
  { sno: 73, start: "2026-12-19", end: "2026-12-25", dept: "Paediatrics", unit: "17" },
  { sno: 73, start: "2026-12-26", end: "2027-01-01", dept: "Paediatrics", unit: "17" },
  { sno: 73, start: "2027-01-02", end: "2027-01-08", dept: "Paediatrics", unit: "15" },
  { sno: 74, start: "2026-12-19", end: "2026-12-25", dept: "Paediatrics", unit: "19A" },
  { sno: 74, start: "2026-12-26", end: "2027-01-01", dept: "Paediatrics", unit: "19A" },
  { sno: 74, start: "2027-01-02", end: "2027-01-08", dept: "Paediatrics", unit: "19B" },
  { sno: 75, start: "2026-12-19", end: "2026-12-25", dept: "Paediatrics", unit: "19B" },
  { sno: 75, start: "2026-12-26", end: "2027-01-01", dept: "Paediatrics", unit: "19B" },
  { sno: 75, start: "2027-01-02", end: "2027-01-08", dept: "Paediatrics", unit: "19A" },
  { sno: 217, start: "2026-12-19", end: "2026-12-25", dept: "Paediatrics", unit: "HDU" },
  { sno: 217, start: "2026-12-26", end: "2027-01-01", dept: "Paediatrics", unit: "HDU" },
  { sno: 217, start: "2027-01-02", end: "2027-01-08", dept: "Paediatrics", unit: "16" },
  { sno: 218, start: "2026-12-19", end: "2026-12-25", dept: "Paediatrics", unit: "16" },
  { sno: 218, start: "2026-12-26", end: "2027-01-01", dept: "Paediatrics", unit: "16" },
  { sno: 218, start: "2027-01-02", end: "2027-01-08", dept: "Paediatrics", unit: "HDU" },
  // ---- B7+B8 — 2027-01-02 to 2027-01-22 (10 interns) ----
  // week 1: 2027-01-02 to 2027-01-08
  { sno: 76, start: "2027-01-02", end: "2027-01-08", dept: "Paediatrics", unit: "13A" },
  { sno: 77, start: "2027-01-02", end: "2027-01-08", dept: "Paediatrics", unit: "PICU" },
  { sno: 78, start: "2027-01-02", end: "2027-01-08", dept: "Paediatrics", unit: "13B" },
  { sno: 79, start: "2027-01-02", end: "2027-01-08", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 80, start: "2027-01-02", end: "2027-01-08", dept: "Paediatrics", unit: "15" },
  { sno: 81, start: "2027-01-02", end: "2027-01-08", dept: "Paediatrics", unit: "17" },
  { sno: 82, start: "2027-01-02", end: "2027-01-08", dept: "Paediatrics", unit: "19A" },
  { sno: 83, start: "2027-01-02", end: "2027-01-08", dept: "Paediatrics", unit: "19B" },
  { sno: 219, start: "2027-01-02", end: "2027-01-08", dept: "Paediatrics", unit: "HDU" },
  { sno: 220, start: "2027-01-02", end: "2027-01-08", dept: "Paediatrics", unit: "16" },
  // week 2: 2027-01-09 to 2027-01-15
  { sno: 76, start: "2027-01-09", end: "2027-01-15", dept: "Paediatrics", unit: "13A" },
  { sno: 77, start: "2027-01-09", end: "2027-01-15", dept: "Paediatrics", unit: "PICU" },
  { sno: 78, start: "2027-01-09", end: "2027-01-15", dept: "Paediatrics", unit: "13B" },
  { sno: 79, start: "2027-01-09", end: "2027-01-15", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 80, start: "2027-01-09", end: "2027-01-15", dept: "Paediatrics", unit: "15" },
  { sno: 81, start: "2027-01-09", end: "2027-01-15", dept: "Paediatrics", unit: "17" },
  { sno: 82, start: "2027-01-09", end: "2027-01-15", dept: "Paediatrics", unit: "19A" },
  { sno: 83, start: "2027-01-09", end: "2027-01-15", dept: "Paediatrics", unit: "19B" },
  { sno: 219, start: "2027-01-09", end: "2027-01-15", dept: "Paediatrics", unit: "HDU" },
  { sno: 220, start: "2027-01-09", end: "2027-01-15", dept: "Paediatrics", unit: "16" },
  // week 3: 2027-01-16 to 2027-01-22
  { sno: 76, start: "2027-01-16", end: "2027-01-22", dept: "Paediatrics", unit: "PICU" },
  { sno: 77, start: "2027-01-16", end: "2027-01-22", dept: "Paediatrics", unit: "13A" },
  { sno: 78, start: "2027-01-16", end: "2027-01-22", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 79, start: "2027-01-16", end: "2027-01-22", dept: "Paediatrics", unit: "13B" },
  { sno: 80, start: "2027-01-16", end: "2027-01-22", dept: "Paediatrics", unit: "17" },
  { sno: 81, start: "2027-01-16", end: "2027-01-22", dept: "Paediatrics", unit: "15" },
  { sno: 82, start: "2027-01-16", end: "2027-01-22", dept: "Paediatrics", unit: "19B" },
  { sno: 83, start: "2027-01-16", end: "2027-01-22", dept: "Paediatrics", unit: "19A" },
  { sno: 219, start: "2027-01-16", end: "2027-01-22", dept: "Paediatrics", unit: "16" },
  { sno: 220, start: "2027-01-16", end: "2027-01-22", dept: "Paediatrics", unit: "HDU" },

  // ---- B10+B9 — 2027-01-16 to 2027-02-05 (10 interns) ----
  // week 1: 2027-01-16 to 2027-01-22
  { sno: 84, start: "2027-01-16", end: "2027-01-22", dept: "Paediatrics", unit: "13A" },
  { sno: 85, start: "2027-01-16", end: "2027-01-22", dept: "Paediatrics", unit: "PICU" },
  { sno: 86, start: "2027-01-16", end: "2027-01-22", dept: "Paediatrics", unit: "13B" },
  { sno: 87, start: "2027-01-16", end: "2027-01-22", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 88, start: "2027-01-16", end: "2027-01-22", dept: "Paediatrics", unit: "15" },
  { sno: 89, start: "2027-01-16", end: "2027-01-22", dept: "Paediatrics", unit: "17" },
  { sno: 90, start: "2027-01-16", end: "2027-01-22", dept: "Paediatrics", unit: "19A" },
  { sno: 91, start: "2027-01-16", end: "2027-01-22", dept: "Paediatrics", unit: "19B" },
  { sno: 221, start: "2027-01-16", end: "2027-01-22", dept: "Paediatrics", unit: "HDU" },
  { sno: 222, start: "2027-01-16", end: "2027-01-22", dept: "Paediatrics", unit: "16" },
  // week 2: 2027-01-23 to 2027-01-29
  { sno: 84, start: "2027-01-23", end: "2027-01-29", dept: "Paediatrics", unit: "13A" },
  { sno: 85, start: "2027-01-23", end: "2027-01-29", dept: "Paediatrics", unit: "PICU" },
  { sno: 86, start: "2027-01-23", end: "2027-01-29", dept: "Paediatrics", unit: "13B" },
  { sno: 87, start: "2027-01-23", end: "2027-01-29", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 88, start: "2027-01-23", end: "2027-01-29", dept: "Paediatrics", unit: "15" },
  { sno: 89, start: "2027-01-23", end: "2027-01-29", dept: "Paediatrics", unit: "17" },
  { sno: 90, start: "2027-01-23", end: "2027-01-29", dept: "Paediatrics", unit: "19A" },
  { sno: 91, start: "2027-01-23", end: "2027-01-29", dept: "Paediatrics", unit: "19B" },
  { sno: 221, start: "2027-01-23", end: "2027-01-29", dept: "Paediatrics", unit: "HDU" },
  { sno: 222, start: "2027-01-23", end: "2027-01-29", dept: "Paediatrics", unit: "16" },
  // week 3: 2027-01-30 to 2027-02-05
  { sno: 84, start: "2027-01-30", end: "2027-02-05", dept: "Paediatrics", unit: "PICU" },
  { sno: 85, start: "2027-01-30", end: "2027-02-05", dept: "Paediatrics", unit: "13A" },
  { sno: 86, start: "2027-01-30", end: "2027-02-05", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 87, start: "2027-01-30", end: "2027-02-05", dept: "Paediatrics", unit: "13B" },
  { sno: 88, start: "2027-01-30", end: "2027-02-05", dept: "Paediatrics", unit: "17" },
  { sno: 89, start: "2027-01-30", end: "2027-02-05", dept: "Paediatrics", unit: "15" },
  { sno: 90, start: "2027-01-30", end: "2027-02-05", dept: "Paediatrics", unit: "19B" },
  { sno: 91, start: "2027-01-30", end: "2027-02-05", dept: "Paediatrics", unit: "19A" },
  { sno: 221, start: "2027-01-30", end: "2027-02-05", dept: "Paediatrics", unit: "16" },
  { sno: 222, start: "2027-01-30", end: "2027-02-05", dept: "Paediatrics", unit: "HDU" },

  // ---- B11+B12 — 2027-01-30 to 2027-02-19 (10 interns) ----
  // week 1: 2027-01-30 to 2027-02-05
  { sno: 92, start: "2027-01-30", end: "2027-02-05", dept: "Paediatrics", unit: "13A" },
  { sno: 93, start: "2027-01-30", end: "2027-02-05", dept: "Paediatrics", unit: "PICU" },
  { sno: 94, start: "2027-01-30", end: "2027-02-05", dept: "Paediatrics", unit: "13B" },
  { sno: 95, start: "2027-01-30", end: "2027-02-05", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 96, start: "2027-01-30", end: "2027-02-05", dept: "Paediatrics", unit: "15" },
  { sno: 97, start: "2027-01-30", end: "2027-02-05", dept: "Paediatrics", unit: "17" },
  { sno: 98, start: "2027-01-30", end: "2027-02-05", dept: "Paediatrics", unit: "19A" },
  { sno: 99, start: "2027-01-30", end: "2027-02-05", dept: "Paediatrics", unit: "19B" },
  { sno: 223, start: "2027-01-30", end: "2027-02-05", dept: "Paediatrics", unit: "HDU" },
  { sno: 224, start: "2027-01-30", end: "2027-02-05", dept: "Paediatrics", unit: "16" },
  // week 2: 2027-02-06 to 2027-02-12
  { sno: 92, start: "2027-02-06", end: "2027-02-12", dept: "Paediatrics", unit: "13A" },
  { sno: 93, start: "2027-02-06", end: "2027-02-12", dept: "Paediatrics", unit: "PICU" },
  { sno: 94, start: "2027-02-06", end: "2027-02-12", dept: "Paediatrics", unit: "13B" },
  { sno: 95, start: "2027-02-06", end: "2027-02-12", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 96, start: "2027-02-06", end: "2027-02-12", dept: "Paediatrics", unit: "15" },
  { sno: 97, start: "2027-02-06", end: "2027-02-12", dept: "Paediatrics", unit: "17" },
  { sno: 98, start: "2027-02-06", end: "2027-02-12", dept: "Paediatrics", unit: "19A" },
  { sno: 99, start: "2027-02-06", end: "2027-02-12", dept: "Paediatrics", unit: "19B" },
  { sno: 223, start: "2027-02-06", end: "2027-02-12", dept: "Paediatrics", unit: "HDU" },
  { sno: 224, start: "2027-02-06", end: "2027-02-12", dept: "Paediatrics", unit: "16" },
  // week 3: 2027-02-13 to 2027-02-19
  { sno: 92, start: "2027-02-13", end: "2027-02-19", dept: "Paediatrics", unit: "PICU" },
  { sno: 93, start: "2027-02-13", end: "2027-02-19", dept: "Paediatrics", unit: "13A" },
  { sno: 94, start: "2027-02-13", end: "2027-02-19", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 95, start: "2027-02-13", end: "2027-02-19", dept: "Paediatrics", unit: "13B" },
  { sno: 96, start: "2027-02-13", end: "2027-02-19", dept: "Paediatrics", unit: "17" },
  { sno: 97, start: "2027-02-13", end: "2027-02-19", dept: "Paediatrics", unit: "15" },
  { sno: 98, start: "2027-02-13", end: "2027-02-19", dept: "Paediatrics", unit: "19B" },
  { sno: 99, start: "2027-02-13", end: "2027-02-19", dept: "Paediatrics", unit: "19A" },
  { sno: 223, start: "2027-02-13", end: "2027-02-19", dept: "Paediatrics", unit: "16" },
  { sno: 224, start: "2027-02-13", end: "2027-02-19", dept: "Paediatrics", unit: "HDU" },

  // ---- C1+C2 — 2027-02-20 to 2027-03-12 (10 interns) ----
  // week 1: 2027-02-20 to 2027-02-26
  { sno: 100, start: "2027-02-20", end: "2027-02-26", dept: "Paediatrics", unit: "13A" },
  { sno: 101, start: "2027-02-20", end: "2027-02-26", dept: "Paediatrics", unit: "PICU" },
  { sno: 102, start: "2027-02-20", end: "2027-02-26", dept: "Paediatrics", unit: "13B" },
  { sno: 103, start: "2027-02-20", end: "2027-02-26", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 104, start: "2027-02-20", end: "2027-02-26", dept: "Paediatrics", unit: "15" },
  { sno: 105, start: "2027-02-20", end: "2027-02-26", dept: "Paediatrics", unit: "17" },
  { sno: 106, start: "2027-02-20", end: "2027-02-26", dept: "Paediatrics", unit: "19A" },
  { sno: 107, start: "2027-02-20", end: "2027-02-26", dept: "Paediatrics", unit: "19B" },
  { sno: 108, start: "2027-02-20", end: "2027-02-26", dept: "Paediatrics", unit: "HDU" },
  { sno: 203, start: "2027-02-20", end: "2027-02-26", dept: "Paediatrics", unit: "16" },
  // week 2: 2027-02-27 to 2027-03-05
  { sno: 100, start: "2027-02-27", end: "2027-03-05", dept: "Paediatrics", unit: "13A" },
  { sno: 101, start: "2027-02-27", end: "2027-03-05", dept: "Paediatrics", unit: "PICU" },
  { sno: 102, start: "2027-02-27", end: "2027-03-05", dept: "Paediatrics", unit: "13B" },
  { sno: 103, start: "2027-02-27", end: "2027-03-05", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 104, start: "2027-02-27", end: "2027-03-05", dept: "Paediatrics", unit: "15" },
  { sno: 105, start: "2027-02-27", end: "2027-03-05", dept: "Paediatrics", unit: "17" },
  { sno: 106, start: "2027-02-27", end: "2027-03-05", dept: "Paediatrics", unit: "19A" },
  { sno: 107, start: "2027-02-27", end: "2027-03-05", dept: "Paediatrics", unit: "19B" },
  { sno: 108, start: "2027-02-27", end: "2027-03-05", dept: "Paediatrics", unit: "HDU" },
  { sno: 203, start: "2027-02-27", end: "2027-03-05", dept: "Paediatrics", unit: "16" },
  // week 3: 2027-03-06 to 2027-03-12
  { sno: 100, start: "2027-03-06", end: "2027-03-12", dept: "Paediatrics", unit: "PICU" },
  { sno: 101, start: "2027-03-06", end: "2027-03-12", dept: "Paediatrics", unit: "13A" },
  { sno: 102, start: "2027-03-06", end: "2027-03-12", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 103, start: "2027-03-06", end: "2027-03-12", dept: "Paediatrics", unit: "13B" },
  { sno: 104, start: "2027-03-06", end: "2027-03-12", dept: "Paediatrics", unit: "17" },
  { sno: 105, start: "2027-03-06", end: "2027-03-12", dept: "Paediatrics", unit: "15" },
  { sno: 106, start: "2027-03-06", end: "2027-03-12", dept: "Paediatrics", unit: "19B" },
  { sno: 107, start: "2027-03-06", end: "2027-03-12", dept: "Paediatrics", unit: "19A" },
  { sno: 108, start: "2027-03-06", end: "2027-03-12", dept: "Paediatrics", unit: "16" },
  { sno: 203, start: "2027-03-06", end: "2027-03-12", dept: "Paediatrics", unit: "HDU" },

  // ---- C3+C4 — 2027-03-06 to 2027-03-26 (10 interns) ----
  // week 1: 2027-03-06 to 2027-03-12
  { sno: 109, start: "2027-03-06", end: "2027-03-12", dept: "Paediatrics", unit: "13A" },
  { sno: 110, start: "2027-03-06", end: "2027-03-12", dept: "Paediatrics", unit: "PICU" },
  { sno: 111, start: "2027-03-06", end: "2027-03-12", dept: "Paediatrics", unit: "13B" },
  { sno: 112, start: "2027-03-06", end: "2027-03-12", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 113, start: "2027-03-06", end: "2027-03-12", dept: "Paediatrics", unit: "15" },
  { sno: 114, start: "2027-03-06", end: "2027-03-12", dept: "Paediatrics", unit: "17" },
  { sno: 115, start: "2027-03-06", end: "2027-03-12", dept: "Paediatrics", unit: "19A" },
  { sno: 116, start: "2027-03-06", end: "2027-03-12", dept: "Paediatrics", unit: "19B" },
  { sno: 204, start: "2027-03-06", end: "2027-03-12", dept: "Paediatrics", unit: "HDU" },
  { sno: 207, start: "2027-03-06", end: "2027-03-12", dept: "Paediatrics", unit: "16" },
  // week 2: 2027-03-13 to 2027-03-19
  { sno: 109, start: "2027-03-13", end: "2027-03-19", dept: "Paediatrics", unit: "13A" },
  { sno: 110, start: "2027-03-13", end: "2027-03-19", dept: "Paediatrics", unit: "PICU" },
  { sno: 111, start: "2027-03-13", end: "2027-03-19", dept: "Paediatrics", unit: "13B" },
  { sno: 112, start: "2027-03-13", end: "2027-03-19", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 113, start: "2027-03-13", end: "2027-03-19", dept: "Paediatrics", unit: "15" },
  { sno: 114, start: "2027-03-13", end: "2027-03-19", dept: "Paediatrics", unit: "17" },
  { sno: 115, start: "2027-03-13", end: "2027-03-19", dept: "Paediatrics", unit: "19A" },
  { sno: 116, start: "2027-03-13", end: "2027-03-19", dept: "Paediatrics", unit: "19B" },
  { sno: 204, start: "2027-03-13", end: "2027-03-19", dept: "Paediatrics", unit: "HDU" },
  { sno: 207, start: "2027-03-13", end: "2027-03-19", dept: "Paediatrics", unit: "16" },
  // week 3: 2027-03-20 to 2027-03-26
  { sno: 109, start: "2027-03-20", end: "2027-03-26", dept: "Paediatrics", unit: "PICU" },
  { sno: 110, start: "2027-03-20", end: "2027-03-26", dept: "Paediatrics", unit: "13A" },
  { sno: 111, start: "2027-03-20", end: "2027-03-26", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 112, start: "2027-03-20", end: "2027-03-26", dept: "Paediatrics", unit: "13B" },
  { sno: 113, start: "2027-03-20", end: "2027-03-26", dept: "Paediatrics", unit: "17" },
  { sno: 114, start: "2027-03-20", end: "2027-03-26", dept: "Paediatrics", unit: "15" },
  { sno: 115, start: "2027-03-20", end: "2027-03-26", dept: "Paediatrics", unit: "19B" },
  { sno: 116, start: "2027-03-20", end: "2027-03-26", dept: "Paediatrics", unit: "19A" },
  { sno: 204, start: "2027-03-20", end: "2027-03-26", dept: "Paediatrics", unit: "16" },
  { sno: 207, start: "2027-03-20", end: "2027-03-26", dept: "Paediatrics", unit: "HDU" },

  // ---- C5+C6 — 2027-03-20 to 2027-04-09 (10 interns) ----
  // week 1: 2027-03-20 to 2027-03-26
  { sno: 117, start: "2027-03-20", end: "2027-03-26", dept: "Paediatrics", unit: "13A" },
  { sno: 118, start: "2027-03-20", end: "2027-03-26", dept: "Paediatrics", unit: "PICU" },
  { sno: 119, start: "2027-03-20", end: "2027-03-26", dept: "Paediatrics", unit: "13B" },
  { sno: 120, start: "2027-03-20", end: "2027-03-26", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 121, start: "2027-03-20", end: "2027-03-26", dept: "Paediatrics", unit: "15" },
  { sno: 122, start: "2027-03-20", end: "2027-03-26", dept: "Paediatrics", unit: "17" },
  { sno: 123, start: "2027-03-20", end: "2027-03-26", dept: "Paediatrics", unit: "19A" },
  { sno: 124, start: "2027-03-20", end: "2027-03-26", dept: "Paediatrics", unit: "19B" },
  { sno: 225, start: "2027-03-20", end: "2027-03-26", dept: "Paediatrics", unit: "HDU" },
  { sno: 226, start: "2027-03-20", end: "2027-03-26", dept: "Paediatrics", unit: "16" },
  // week 2: 2027-03-27 to 2027-04-02
  { sno: 117, start: "2027-03-27", end: "2027-04-02", dept: "Paediatrics", unit: "13A" },
  { sno: 118, start: "2027-03-27", end: "2027-04-02", dept: "Paediatrics", unit: "PICU" },
  { sno: 119, start: "2027-03-27", end: "2027-04-02", dept: "Paediatrics", unit: "13B" },
  { sno: 120, start: "2027-03-27", end: "2027-04-02", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 121, start: "2027-03-27", end: "2027-04-02", dept: "Paediatrics", unit: "15" },
  { sno: 122, start: "2027-03-27", end: "2027-04-02", dept: "Paediatrics", unit: "17" },
  { sno: 123, start: "2027-03-27", end: "2027-04-02", dept: "Paediatrics", unit: "19A" },
  { sno: 124, start: "2027-03-27", end: "2027-04-02", dept: "Paediatrics", unit: "19B" },
  { sno: 225, start: "2027-03-27", end: "2027-04-02", dept: "Paediatrics", unit: "HDU" },
  { sno: 226, start: "2027-03-27", end: "2027-04-02", dept: "Paediatrics", unit: "16" },
  // week 3: 2027-04-03 to 2027-04-09
  { sno: 117, start: "2027-04-03", end: "2027-04-09", dept: "Paediatrics", unit: "PICU" },
  { sno: 118, start: "2027-04-03", end: "2027-04-09", dept: "Paediatrics", unit: "13A" },
  { sno: 119, start: "2027-04-03", end: "2027-04-09", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 120, start: "2027-04-03", end: "2027-04-09", dept: "Paediatrics", unit: "13B" },
  { sno: 121, start: "2027-04-03", end: "2027-04-09", dept: "Paediatrics", unit: "17" },
  { sno: 122, start: "2027-04-03", end: "2027-04-09", dept: "Paediatrics", unit: "15" },
  { sno: 123, start: "2027-04-03", end: "2027-04-09", dept: "Paediatrics", unit: "19B" },
  { sno: 124, start: "2027-04-03", end: "2027-04-09", dept: "Paediatrics", unit: "19A" },
  { sno: 225, start: "2027-04-03", end: "2027-04-09", dept: "Paediatrics", unit: "16" },
  { sno: 226, start: "2027-04-03", end: "2027-04-09", dept: "Paediatrics", unit: "HDU" },

  // ---- C7+C8 — 2027-04-03 to 2027-04-23 (10 interns) ----
  // week 1: 2027-04-03 to 2027-04-09
  { sno: 125, start: "2027-04-03", end: "2027-04-09", dept: "Paediatrics", unit: "13A" },
  { sno: 126, start: "2027-04-03", end: "2027-04-09", dept: "Paediatrics", unit: "PICU" },
  { sno: 127, start: "2027-04-03", end: "2027-04-09", dept: "Paediatrics", unit: "13B" },
  { sno: 128, start: "2027-04-03", end: "2027-04-09", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 129, start: "2027-04-03", end: "2027-04-09", dept: "Paediatrics", unit: "15" },
  { sno: 130, start: "2027-04-03", end: "2027-04-09", dept: "Paediatrics", unit: "17" },
  { sno: 131, start: "2027-04-03", end: "2027-04-09", dept: "Paediatrics", unit: "19A" },
  { sno: 132, start: "2027-04-03", end: "2027-04-09", dept: "Paediatrics", unit: "19B" },
  { sno: 227, start: "2027-04-03", end: "2027-04-09", dept: "Paediatrics", unit: "HDU" },
  { sno: 228, start: "2027-04-03", end: "2027-04-09", dept: "Paediatrics", unit: "16" },
  // week 2: 2027-04-10 to 2027-04-16
  { sno: 125, start: "2027-04-10", end: "2027-04-16", dept: "Paediatrics", unit: "13A" },
  { sno: 126, start: "2027-04-10", end: "2027-04-16", dept: "Paediatrics", unit: "PICU" },
  { sno: 127, start: "2027-04-10", end: "2027-04-16", dept: "Paediatrics", unit: "13B" },
  { sno: 128, start: "2027-04-10", end: "2027-04-16", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 129, start: "2027-04-10", end: "2027-04-16", dept: "Paediatrics", unit: "15" },
  { sno: 130, start: "2027-04-10", end: "2027-04-16", dept: "Paediatrics", unit: "17" },
  { sno: 131, start: "2027-04-10", end: "2027-04-16", dept: "Paediatrics", unit: "19A" },
  { sno: 132, start: "2027-04-10", end: "2027-04-16", dept: "Paediatrics", unit: "19B" },
  { sno: 227, start: "2027-04-10", end: "2027-04-16", dept: "Paediatrics", unit: "HDU" },
  { sno: 228, start: "2027-04-10", end: "2027-04-16", dept: "Paediatrics", unit: "16" },
  // week 3: 2027-04-17 to 2027-04-23
  { sno: 125, start: "2027-04-17", end: "2027-04-23", dept: "Paediatrics", unit: "PICU" },
  { sno: 126, start: "2027-04-17", end: "2027-04-23", dept: "Paediatrics", unit: "13A" },
  { sno: 127, start: "2027-04-17", end: "2027-04-23", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 128, start: "2027-04-17", end: "2027-04-23", dept: "Paediatrics", unit: "13B" },
  { sno: 129, start: "2027-04-17", end: "2027-04-23", dept: "Paediatrics", unit: "17" },
  { sno: 130, start: "2027-04-17", end: "2027-04-23", dept: "Paediatrics", unit: "15" },
  { sno: 131, start: "2027-04-17", end: "2027-04-23", dept: "Paediatrics", unit: "19B" },
  { sno: 132, start: "2027-04-17", end: "2027-04-23", dept: "Paediatrics", unit: "19A" },
  { sno: 227, start: "2027-04-17", end: "2027-04-23", dept: "Paediatrics", unit: "16" },
  { sno: 228, start: "2027-04-17", end: "2027-04-23", dept: "Paediatrics", unit: "HDU" },

  // ---- C10+C9 — 2027-04-17 to 2027-05-07 (10 interns) ----
  // week 1: 2027-04-17 to 2027-04-23
  { sno: 133, start: "2027-04-17", end: "2027-04-23", dept: "Paediatrics", unit: "13A" },
  { sno: 134, start: "2027-04-17", end: "2027-04-23", dept: "Paediatrics", unit: "PICU" },
  { sno: 135, start: "2027-04-17", end: "2027-04-23", dept: "Paediatrics", unit: "13B" },
  { sno: 136, start: "2027-04-17", end: "2027-04-23", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 137, start: "2027-04-17", end: "2027-04-23", dept: "Paediatrics", unit: "15" },
  { sno: 138, start: "2027-04-17", end: "2027-04-23", dept: "Paediatrics", unit: "17" },
  { sno: 139, start: "2027-04-17", end: "2027-04-23", dept: "Paediatrics", unit: "19A" },
  { sno: 140, start: "2027-04-17", end: "2027-04-23", dept: "Paediatrics", unit: "19B" },
  { sno: 229, start: "2027-04-17", end: "2027-04-23", dept: "Paediatrics", unit: "HDU" },
  { sno: 230, start: "2027-04-17", end: "2027-04-23", dept: "Paediatrics", unit: "16" },
  // week 2: 2027-04-24 to 2027-04-30
  { sno: 133, start: "2027-04-24", end: "2027-04-30", dept: "Paediatrics", unit: "13A" },
  { sno: 134, start: "2027-04-24", end: "2027-04-30", dept: "Paediatrics", unit: "PICU" },
  { sno: 135, start: "2027-04-24", end: "2027-04-30", dept: "Paediatrics", unit: "13B" },
  { sno: 136, start: "2027-04-24", end: "2027-04-30", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 137, start: "2027-04-24", end: "2027-04-30", dept: "Paediatrics", unit: "15" },
  { sno: 138, start: "2027-04-24", end: "2027-04-30", dept: "Paediatrics", unit: "17" },
  { sno: 139, start: "2027-04-24", end: "2027-04-30", dept: "Paediatrics", unit: "19A" },
  { sno: 140, start: "2027-04-24", end: "2027-04-30", dept: "Paediatrics", unit: "19B" },
  { sno: 229, start: "2027-04-24", end: "2027-04-30", dept: "Paediatrics", unit: "HDU" },
  { sno: 230, start: "2027-04-24", end: "2027-04-30", dept: "Paediatrics", unit: "16" },
  // week 3: 2027-05-01 to 2027-05-07
  { sno: 133, start: "2027-05-01", end: "2027-05-07", dept: "Paediatrics", unit: "PICU" },
  { sno: 134, start: "2027-05-01", end: "2027-05-07", dept: "Paediatrics", unit: "13A" },
  { sno: 135, start: "2027-05-01", end: "2027-05-07", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 136, start: "2027-05-01", end: "2027-05-07", dept: "Paediatrics", unit: "13B" },
  { sno: 137, start: "2027-05-01", end: "2027-05-07", dept: "Paediatrics", unit: "17" },
  { sno: 138, start: "2027-05-01", end: "2027-05-07", dept: "Paediatrics", unit: "15" },
  { sno: 139, start: "2027-05-01", end: "2027-05-07", dept: "Paediatrics", unit: "19B" },
  { sno: 140, start: "2027-05-01", end: "2027-05-07", dept: "Paediatrics", unit: "19A" },
  { sno: 229, start: "2027-05-01", end: "2027-05-07", dept: "Paediatrics", unit: "16" },
  { sno: 230, start: "2027-05-01", end: "2027-05-07", dept: "Paediatrics", unit: "HDU" },

  // ---- C11+C12 — 2027-05-01 to 2027-05-22 (10 interns) ----
  // week 1: 2027-05-01 to 2027-05-07
  { sno: 141, start: "2027-05-01", end: "2027-05-07", dept: "Paediatrics", unit: "13A" },
  { sno: 142, start: "2027-05-01", end: "2027-05-07", dept: "Paediatrics", unit: "PICU" },
  { sno: 143, start: "2027-05-01", end: "2027-05-07", dept: "Paediatrics", unit: "13B" },
  { sno: 144, start: "2027-05-01", end: "2027-05-07", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 145, start: "2027-05-01", end: "2027-05-07", dept: "Paediatrics", unit: "15" },
  { sno: 146, start: "2027-05-01", end: "2027-05-07", dept: "Paediatrics", unit: "17" },
  { sno: 147, start: "2027-05-01", end: "2027-05-07", dept: "Paediatrics", unit: "19A" },
  { sno: 148, start: "2027-05-01", end: "2027-05-07", dept: "Paediatrics", unit: "19B" },
  { sno: 231, start: "2027-05-01", end: "2027-05-07", dept: "Paediatrics", unit: "HDU" },
  { sno: 232, start: "2027-05-01", end: "2027-05-07", dept: "Paediatrics", unit: "16" },
  // week 2: 2027-05-08 to 2027-05-14
  { sno: 141, start: "2027-05-08", end: "2027-05-14", dept: "Paediatrics", unit: "13A" },
  { sno: 142, start: "2027-05-08", end: "2027-05-14", dept: "Paediatrics", unit: "PICU" },
  { sno: 143, start: "2027-05-08", end: "2027-05-14", dept: "Paediatrics", unit: "13B" },
  { sno: 144, start: "2027-05-08", end: "2027-05-14", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 145, start: "2027-05-08", end: "2027-05-14", dept: "Paediatrics", unit: "15" },
  { sno: 146, start: "2027-05-08", end: "2027-05-14", dept: "Paediatrics", unit: "17" },
  { sno: 147, start: "2027-05-08", end: "2027-05-14", dept: "Paediatrics", unit: "19A" },
  { sno: 148, start: "2027-05-08", end: "2027-05-14", dept: "Paediatrics", unit: "19B" },
  { sno: 231, start: "2027-05-08", end: "2027-05-14", dept: "Paediatrics", unit: "HDU" },
  { sno: 232, start: "2027-05-08", end: "2027-05-14", dept: "Paediatrics", unit: "16" },
  // week 3: 2027-05-15 to 2027-05-22
  { sno: 141, start: "2027-05-15", end: "2027-05-22", dept: "Paediatrics", unit: "PICU" },
  { sno: 142, start: "2027-05-15", end: "2027-05-22", dept: "Paediatrics", unit: "13A" },
  { sno: 143, start: "2027-05-15", end: "2027-05-22", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 144, start: "2027-05-15", end: "2027-05-22", dept: "Paediatrics", unit: "13B" },
  { sno: 145, start: "2027-05-15", end: "2027-05-22", dept: "Paediatrics", unit: "17" },
  { sno: 146, start: "2027-05-15", end: "2027-05-22", dept: "Paediatrics", unit: "15" },
  { sno: 147, start: "2027-05-15", end: "2027-05-22", dept: "Paediatrics", unit: "19B" },
  { sno: 148, start: "2027-05-15", end: "2027-05-22", dept: "Paediatrics", unit: "19A" },
  { sno: 231, start: "2027-05-15", end: "2027-05-22", dept: "Paediatrics", unit: "16" },
  { sno: 232, start: "2027-05-15", end: "2027-05-22", dept: "Paediatrics", unit: "HDU" },


  // ==========================================================
  // CASUALTY — 07/11/2026 to 20/11/2026
  //
  // No units here: the department rosters SHIFTS. So the shift is the unit —
  // Morning (9am-3pm), Evening (3pm-9pm), Night (9pm-9am) — and each intern
  // gets one row per shift. Some days a person holds two shifts, which is why
  // one intern can appear under two shifts on the same date.
  //
  // Order No. 1 F-1 (4)/Intern’s Roster/A&E/LNH/2026/947, dated 06/11/2026.
  // ==========================================================
  // 2026-11-07
  { sno: 28, start: "2026-11-07", end: "2026-11-07", dept: "Casualty", unit: "Morning" },
  { sno: 31, start: "2026-11-07", end: "2026-11-07", dept: "Casualty", unit: "Morning" },
  { sno: 29, start: "2026-11-07", end: "2026-11-07", dept: "Casualty", unit: "Evening" },
  { sno: 30, start: "2026-11-07", end: "2026-11-07", dept: "Casualty", unit: "Evening" },
  { sno: 32, start: "2026-11-07", end: "2026-11-07", dept: "Casualty", unit: "Night" },
  { sno: 33, start: "2026-11-07", end: "2026-11-07", dept: "Casualty", unit: "Night" },
  { sno: 34, start: "2026-11-07", end: "2026-11-07", dept: "Casualty", unit: "Night" },
  // 2026-11-08
  { sno: 27, start: "2026-11-08", end: "2026-11-08", dept: "Casualty", unit: "Morning" },
  { sno: 31, start: "2026-11-08", end: "2026-11-08", dept: "Casualty", unit: "Morning" },
  { sno: 211, start: "2026-11-08", end: "2026-11-08", dept: "Casualty", unit: "Morning" },
  { sno: 28, start: "2026-11-08", end: "2026-11-08", dept: "Casualty", unit: "Evening" },
  { sno: 212, start: "2026-11-08", end: "2026-11-08", dept: "Casualty", unit: "Evening" },
  { sno: 29, start: "2026-11-08", end: "2026-11-08", dept: "Casualty", unit: "Night" },
  { sno: 30, start: "2026-11-08", end: "2026-11-08", dept: "Casualty", unit: "Night" },
  // 2026-11-09
  { sno: 27, start: "2026-11-09", end: "2026-11-09", dept: "Casualty", unit: "Morning" },
  { sno: 32, start: "2026-11-09", end: "2026-11-09", dept: "Casualty", unit: "Morning" },
  { sno: 33, start: "2026-11-09", end: "2026-11-09", dept: "Casualty", unit: "Morning" },
  { sno: 27, start: "2026-11-09", end: "2026-11-09", dept: "Casualty", unit: "Evening" },
  { sno: 211, start: "2026-11-09", end: "2026-11-09", dept: "Casualty", unit: "Evening" },
  { sno: 212, start: "2026-11-09", end: "2026-11-09", dept: "Casualty", unit: "Evening" },
  { sno: 28, start: "2026-11-09", end: "2026-11-09", dept: "Casualty", unit: "Night" },
  { sno: 31, start: "2026-11-09", end: "2026-11-09", dept: "Casualty", unit: "Night" },
  // 2026-11-10
  { sno: 29, start: "2026-11-10", end: "2026-11-10", dept: "Casualty", unit: "Morning" },
  { sno: 30, start: "2026-11-10", end: "2026-11-10", dept: "Casualty", unit: "Morning" },
  { sno: 27, start: "2026-11-10", end: "2026-11-10", dept: "Casualty", unit: "Evening" },
  { sno: 32, start: "2026-11-10", end: "2026-11-10", dept: "Casualty", unit: "Evening" },
  { sno: 33, start: "2026-11-10", end: "2026-11-10", dept: "Casualty", unit: "Evening" },
  { sno: 34, start: "2026-11-10", end: "2026-11-10", dept: "Casualty", unit: "Night" },
  { sno: 211, start: "2026-11-10", end: "2026-11-10", dept: "Casualty", unit: "Night" },
  { sno: 212, start: "2026-11-10", end: "2026-11-10", dept: "Casualty", unit: "Night" },
  // 2026-11-11
  { sno: 28, start: "2026-11-11", end: "2026-11-11", dept: "Casualty", unit: "Morning" },
  { sno: 31, start: "2026-11-11", end: "2026-11-11", dept: "Casualty", unit: "Morning" },
  { sno: 29, start: "2026-11-11", end: "2026-11-11", dept: "Casualty", unit: "Evening" },
  { sno: 30, start: "2026-11-11", end: "2026-11-11", dept: "Casualty", unit: "Evening" },
  { sno: 27, start: "2026-11-11", end: "2026-11-11", dept: "Casualty", unit: "Night" },
  { sno: 32, start: "2026-11-11", end: "2026-11-11", dept: "Casualty", unit: "Night" },
  { sno: 33, start: "2026-11-11", end: "2026-11-11", dept: "Casualty", unit: "Night" },
  // 2026-11-12
  { sno: 34, start: "2026-11-12", end: "2026-11-12", dept: "Casualty", unit: "Morning" },
  { sno: 211, start: "2026-11-12", end: "2026-11-12", dept: "Casualty", unit: "Morning" },
  { sno: 212, start: "2026-11-12", end: "2026-11-12", dept: "Casualty", unit: "Morning" },
  { sno: 28, start: "2026-11-12", end: "2026-11-12", dept: "Casualty", unit: "Evening" },
  { sno: 31, start: "2026-11-12", end: "2026-11-12", dept: "Casualty", unit: "Evening" },
  { sno: 29, start: "2026-11-12", end: "2026-11-12", dept: "Casualty", unit: "Night" },
  { sno: 30, start: "2026-11-12", end: "2026-11-12", dept: "Casualty", unit: "Night" },
  // 2026-11-13
  { sno: 27, start: "2026-11-13", end: "2026-11-13", dept: "Casualty", unit: "Morning" },
  { sno: 32, start: "2026-11-13", end: "2026-11-13", dept: "Casualty", unit: "Morning" },
  { sno: 33, start: "2026-11-13", end: "2026-11-13", dept: "Casualty", unit: "Morning" },
  { sno: 34, start: "2026-11-13", end: "2026-11-13", dept: "Casualty", unit: "Evening" },
  { sno: 211, start: "2026-11-13", end: "2026-11-13", dept: "Casualty", unit: "Evening" },
  { sno: 212, start: "2026-11-13", end: "2026-11-13", dept: "Casualty", unit: "Evening" },
  { sno: 28, start: "2026-11-13", end: "2026-11-13", dept: "Casualty", unit: "Night" },
  { sno: 31, start: "2026-11-13", end: "2026-11-13", dept: "Casualty", unit: "Night" },
  // 2026-11-14
  { sno: 29, start: "2026-11-14", end: "2026-11-14", dept: "Casualty", unit: "Morning" },
  { sno: 30, start: "2026-11-14", end: "2026-11-14", dept: "Casualty", unit: "Morning" },
  { sno: 27, start: "2026-11-14", end: "2026-11-14", dept: "Casualty", unit: "Evening" },
  { sno: 32, start: "2026-11-14", end: "2026-11-14", dept: "Casualty", unit: "Evening" },
  { sno: 33, start: "2026-11-14", end: "2026-11-14", dept: "Casualty", unit: "Evening" },
  { sno: 34, start: "2026-11-14", end: "2026-11-14", dept: "Casualty", unit: "Night" },
  { sno: 211, start: "2026-11-14", end: "2026-11-14", dept: "Casualty", unit: "Night" },
  { sno: 212, start: "2026-11-14", end: "2026-11-14", dept: "Casualty", unit: "Night" },
  // 2026-11-15
  { sno: 27, start: "2026-11-15", end: "2026-11-15", dept: "Casualty", unit: "Morning" },
  { sno: 28, start: "2026-11-15", end: "2026-11-15", dept: "Casualty", unit: "Morning" },
  { sno: 31, start: "2026-11-15", end: "2026-11-15", dept: "Casualty", unit: "Morning" },
  { sno: 27, start: "2026-11-15", end: "2026-11-15", dept: "Casualty", unit: "Evening" },
  { sno: 28, start: "2026-11-15", end: "2026-11-15", dept: "Casualty", unit: "Evening" },
  { sno: 31, start: "2026-11-15", end: "2026-11-15", dept: "Casualty", unit: "Evening" },
  { sno: 32, start: "2026-11-15", end: "2026-11-15", dept: "Casualty", unit: "Night" },
  { sno: 33, start: "2026-11-15", end: "2026-11-15", dept: "Casualty", unit: "Night" },
  // 2026-11-16
  { sno: 34, start: "2026-11-16", end: "2026-11-16", dept: "Casualty", unit: "Morning" },
  { sno: 211, start: "2026-11-16", end: "2026-11-16", dept: "Casualty", unit: "Morning" },
  { sno: 212, start: "2026-11-16", end: "2026-11-16", dept: "Casualty", unit: "Morning" },
  { sno: 34, start: "2026-11-16", end: "2026-11-16", dept: "Casualty", unit: "Evening" },
  { sno: 211, start: "2026-11-16", end: "2026-11-16", dept: "Casualty", unit: "Evening" },
  { sno: 212, start: "2026-11-16", end: "2026-11-16", dept: "Casualty", unit: "Evening" },
  { sno: 29, start: "2026-11-16", end: "2026-11-16", dept: "Casualty", unit: "Night" },
  { sno: 30, start: "2026-11-16", end: "2026-11-16", dept: "Casualty", unit: "Night" },
  // 2026-11-17
  { sno: 27, start: "2026-11-17", end: "2026-11-17", dept: "Casualty", unit: "Morning" },
  { sno: 32, start: "2026-11-17", end: "2026-11-17", dept: "Casualty", unit: "Morning" },
  { sno: 33, start: "2026-11-17", end: "2026-11-17", dept: "Casualty", unit: "Morning" },
  { sno: 34, start: "2026-11-17", end: "2026-11-17", dept: "Casualty", unit: "Evening" },
  { sno: 211, start: "2026-11-17", end: "2026-11-17", dept: "Casualty", unit: "Evening" },
  { sno: 212, start: "2026-11-17", end: "2026-11-17", dept: "Casualty", unit: "Evening" },
  { sno: 28, start: "2026-11-17", end: "2026-11-17", dept: "Casualty", unit: "Night" },
  { sno: 31, start: "2026-11-17", end: "2026-11-17", dept: "Casualty", unit: "Night" },
  // 2026-11-18
  { sno: 29, start: "2026-11-18", end: "2026-11-18", dept: "Casualty", unit: "Morning" },
  { sno: 30, start: "2026-11-18", end: "2026-11-18", dept: "Casualty", unit: "Morning" },
  { sno: 27, start: "2026-11-18", end: "2026-11-18", dept: "Casualty", unit: "Evening" },
  { sno: 32, start: "2026-11-18", end: "2026-11-18", dept: "Casualty", unit: "Evening" },
  { sno: 33, start: "2026-11-18", end: "2026-11-18", dept: "Casualty", unit: "Evening" },
  { sno: 34, start: "2026-11-18", end: "2026-11-18", dept: "Casualty", unit: "Night" },
  { sno: 211, start: "2026-11-18", end: "2026-11-18", dept: "Casualty", unit: "Night" },
  { sno: 212, start: "2026-11-18", end: "2026-11-18", dept: "Casualty", unit: "Night" },
  // 2026-11-19
  { sno: 28, start: "2026-11-19", end: "2026-11-19", dept: "Casualty", unit: "Morning" },
  { sno: 31, start: "2026-11-19", end: "2026-11-19", dept: "Casualty", unit: "Morning" },
  { sno: 29, start: "2026-11-19", end: "2026-11-19", dept: "Casualty", unit: "Evening" },
  { sno: 30, start: "2026-11-19", end: "2026-11-19", dept: "Casualty", unit: "Evening" },
  { sno: 27, start: "2026-11-19", end: "2026-11-19", dept: "Casualty", unit: "Night" },
  { sno: 32, start: "2026-11-19", end: "2026-11-19", dept: "Casualty", unit: "Night" },
  { sno: 33, start: "2026-11-19", end: "2026-11-19", dept: "Casualty", unit: "Night" },
  // 2026-11-20
  { sno: 34, start: "2026-11-20", end: "2026-11-20", dept: "Casualty", unit: "Morning" },
  { sno: 211, start: "2026-11-20", end: "2026-11-20", dept: "Casualty", unit: "Morning" },
  { sno: 212, start: "2026-11-20", end: "2026-11-20", dept: "Casualty", unit: "Morning" },
  { sno: 28, start: "2026-11-20", end: "2026-11-20", dept: "Casualty", unit: "Evening" },
  { sno: 31, start: "2026-11-20", end: "2026-11-20", dept: "Casualty", unit: "Evening" },
  { sno: 29, start: "2026-11-20", end: "2026-11-20", dept: "Casualty", unit: "Night" },
  { sno: 30, start: "2026-11-20", end: "2026-11-20", dept: "Casualty", unit: "Night" },

  // ==========================================================
  // PULMONARY MEDICINE — 05/12/2026 to 18/12/2026
  //
  //
  // The order prints S.Nos offset from the internship numbers: 31-38 are really
  // 27-34, 18 is 211 and 42 is 212. Corrected on the department's confirmation.
  // With that applied the ten names are exactly the ten the rotation puts in
  // Pulm Med for this fortnight (A7 and A8).
  // Same idea: OPD (9am-1pm), Ward (8am-8pm), Night (8pm-8am) are the
  // units. A person can hold OPD and Night on the same date.
  // ==========================================================
  // 2026-12-05
  { sno: 28, start: "2026-12-05", end: "2026-12-05", dept: "Pulm Med", unit: "OPD" },
  { sno: 31, start: "2026-12-05", end: "2026-12-05", dept: "Pulm Med", unit: "OPD" },
  { sno: 32, start: "2026-12-05", end: "2026-12-05", dept: "Pulm Med", unit: "OPD" },
  { sno: 212, start: "2026-12-05", end: "2026-12-05", dept: "Pulm Med", unit: "OPD" },
  { sno: 211, start: "2026-12-05", end: "2026-12-05", dept: "Pulm Med", unit: "Ward" },
  { sno: 30, start: "2026-12-05", end: "2026-12-05", dept: "Pulm Med", unit: "Ward" },
  { sno: 28, start: "2026-12-05", end: "2026-12-05", dept: "Pulm Med", unit: "Night" },
  // 2026-12-06
  { sno: 211, start: "2026-12-06", end: "2026-12-06", dept: "Pulm Med", unit: "Ward" },
  { sno: 32, start: "2026-12-06", end: "2026-12-06", dept: "Pulm Med", unit: "Ward" },
  { sno: 30, start: "2026-12-06", end: "2026-12-06", dept: "Pulm Med", unit: "Night" },
  // 2026-12-07
  { sno: 211, start: "2026-12-07", end: "2026-12-07", dept: "Pulm Med", unit: "Ward" },
  { sno: 32, start: "2026-12-07", end: "2026-12-07", dept: "Pulm Med", unit: "Ward" },
  { sno: 28, start: "2026-12-07", end: "2026-12-07", dept: "Pulm Med", unit: "Night" },
  // 2026-12-08
  { sno: 28, start: "2026-12-08", end: "2026-12-08", dept: "Pulm Med", unit: "OPD" },
  { sno: 30, start: "2026-12-08", end: "2026-12-08", dept: "Pulm Med", unit: "OPD" },
  { sno: 31, start: "2026-12-08", end: "2026-12-08", dept: "Pulm Med", unit: "OPD" },
  { sno: 34, start: "2026-12-08", end: "2026-12-08", dept: "Pulm Med", unit: "OPD" },
  { sno: 211, start: "2026-12-08", end: "2026-12-08", dept: "Pulm Med", unit: "Ward" },
  { sno: 32, start: "2026-12-08", end: "2026-12-08", dept: "Pulm Med", unit: "Ward" },
  { sno: 34, start: "2026-12-08", end: "2026-12-08", dept: "Pulm Med", unit: "Night" },
  // 2026-12-09
  { sno: 28, start: "2026-12-09", end: "2026-12-09", dept: "Pulm Med", unit: "Ward" },
  { sno: 29, start: "2026-12-09", end: "2026-12-09", dept: "Pulm Med", unit: "Ward" },
  { sno: 34, start: "2026-12-09", end: "2026-12-09", dept: "Pulm Med", unit: "Night" },
  // 2026-12-10
  { sno: 28, start: "2026-12-10", end: "2026-12-10", dept: "Pulm Med", unit: "OPD" },
  { sno: 30, start: "2026-12-10", end: "2026-12-10", dept: "Pulm Med", unit: "OPD" },
  { sno: 31, start: "2026-12-10", end: "2026-12-10", dept: "Pulm Med", unit: "OPD" },
  { sno: 34, start: "2026-12-10", end: "2026-12-10", dept: "Pulm Med", unit: "OPD" },
  { sno: 211, start: "2026-12-10", end: "2026-12-10", dept: "Pulm Med", unit: "Ward" },
  { sno: 32, start: "2026-12-10", end: "2026-12-10", dept: "Pulm Med", unit: "Ward" },
  { sno: 34, start: "2026-12-10", end: "2026-12-10", dept: "Pulm Med", unit: "Night" },
  // 2026-12-11
  { sno: 28, start: "2026-12-11", end: "2026-12-11", dept: "Pulm Med", unit: "Ward" },
  { sno: 31, start: "2026-12-11", end: "2026-12-11", dept: "Pulm Med", unit: "Ward" },
  { sno: 34, start: "2026-12-11", end: "2026-12-11", dept: "Pulm Med", unit: "Night" },
  // 2026-12-12
  { sno: 27, start: "2026-12-12", end: "2026-12-12", dept: "Pulm Med", unit: "OPD" },
  { sno: 32, start: "2026-12-12", end: "2026-12-12", dept: "Pulm Med", unit: "OPD" },
  { sno: 33, start: "2026-12-12", end: "2026-12-12", dept: "Pulm Med", unit: "OPD" },
  { sno: 212, start: "2026-12-12", end: "2026-12-12", dept: "Pulm Med", unit: "OPD" },
  { sno: 30, start: "2026-12-12", end: "2026-12-12", dept: "Pulm Med", unit: "Ward" },
  { sno: 31, start: "2026-12-12", end: "2026-12-12", dept: "Pulm Med", unit: "Ward" },
  { sno: 33, start: "2026-12-12", end: "2026-12-12", dept: "Pulm Med", unit: "Night" },
  // 2026-12-13
  { sno: 27, start: "2026-12-13", end: "2026-12-13", dept: "Pulm Med", unit: "Ward" },
  { sno: 29, start: "2026-12-13", end: "2026-12-13", dept: "Pulm Med", unit: "Ward" },
  { sno: 212, start: "2026-12-13", end: "2026-12-13", dept: "Pulm Med", unit: "Night" },
  // 2026-12-14
  { sno: 29, start: "2026-12-14", end: "2026-12-14", dept: "Pulm Med", unit: "Ward" },
  { sno: 33, start: "2026-12-14", end: "2026-12-14", dept: "Pulm Med", unit: "Ward" },
  { sno: 27, start: "2026-12-14", end: "2026-12-14", dept: "Pulm Med", unit: "Night" },
  // 2026-12-15
  { sno: 27, start: "2026-12-15", end: "2026-12-15", dept: "Pulm Med", unit: "OPD" },
  { sno: 29, start: "2026-12-15", end: "2026-12-15", dept: "Pulm Med", unit: "OPD" },
  { sno: 33, start: "2026-12-15", end: "2026-12-15", dept: "Pulm Med", unit: "OPD" },
  { sno: 212, start: "2026-12-15", end: "2026-12-15", dept: "Pulm Med", unit: "OPD" },
  { sno: 30, start: "2026-12-15", end: "2026-12-15", dept: "Pulm Med", unit: "Ward" },
  { sno: 31, start: "2026-12-15", end: "2026-12-15", dept: "Pulm Med", unit: "Ward" },
  { sno: 212, start: "2026-12-15", end: "2026-12-15", dept: "Pulm Med", unit: "Night" },
  // 2026-12-16
  { sno: 27, start: "2026-12-16", end: "2026-12-16", dept: "Pulm Med", unit: "Ward" },
  { sno: 33, start: "2026-12-16", end: "2026-12-16", dept: "Pulm Med", unit: "Ward" },
  { sno: 29, start: "2026-12-16", end: "2026-12-16", dept: "Pulm Med", unit: "Night" },
  // 2026-12-17
  { sno: 27, start: "2026-12-17", end: "2026-12-17", dept: "Pulm Med", unit: "OPD" },
  { sno: 30, start: "2026-12-17", end: "2026-12-17", dept: "Pulm Med", unit: "OPD" },
  { sno: 32, start: "2026-12-17", end: "2026-12-17", dept: "Pulm Med", unit: "OPD" },
  { sno: 33, start: "2026-12-17", end: "2026-12-17", dept: "Pulm Med", unit: "OPD" },
  { sno: 31, start: "2026-12-17", end: "2026-12-17", dept: "Pulm Med", unit: "Ward" },
  { sno: 212, start: "2026-12-17", end: "2026-12-17", dept: "Pulm Med", unit: "Ward" },
  { sno: 27, start: "2026-12-17", end: "2026-12-17", dept: "Pulm Med", unit: "Night" },
  // 2026-12-18
  { sno: 29, start: "2026-12-18", end: "2026-12-18", dept: "Pulm Med", unit: "Ward" },
  { sno: 212, start: "2026-12-18", end: "2026-12-18", dept: "Pulm Med", unit: "Ward" },
  { sno: 33, start: "2026-12-18", end: "2026-12-18", dept: "Pulm Med", unit: "Night" },


  // ==========================================================
  // PAEDIATRICS — A1 to A10, from the department orders
  //
  // Five orders, one per pair, transcribed from the sheets:
  //   No.388  A1+A2   22.08.26 - 11.09.26
  //   No.420  A3+A4   05.09.26 - 25.09.26
  //   No.486  A5+A6   19.09.26 - 09.10.26
  //   No.507  A7+A8   03.10.26 - 23.10.26
  //   No.559  A9+A10  17.10.26 - 06.11.26
  //
  // Each order gives three weekly postings per intern; the ward IS the unit.
  // These replace the generated versions for the same five periods.
  //
  // A7 has two interns named Ankit Kumar; the orders separate them by roll
  // number, 44589 and 44590, which is how they are told apart here.
  // ==========================================================

  // ---- A1+A2 — 22.08.26 to 11.09.26 — No.Peds/2026/MAMC/LNH/388 ----
  { sno: 1, start: "2026-08-22", end: "2026-08-28", dept: "Paediatrics", unit: "13A" },
  { sno: 1, start: "2026-08-29", end: "2026-09-04", dept: "Paediatrics", unit: "13A" },
  { sno: 1, start: "2026-09-05", end: "2026-09-11", dept: "Paediatrics", unit: "PICU" },
  { sno: 2, start: "2026-08-22", end: "2026-08-28", dept: "Paediatrics", unit: "PICU" },
  { sno: 2, start: "2026-08-29", end: "2026-09-04", dept: "Paediatrics", unit: "PICU" },
  { sno: 2, start: "2026-09-05", end: "2026-09-11", dept: "Paediatrics", unit: "13A" },
  { sno: 3, start: "2026-08-22", end: "2026-08-28", dept: "Paediatrics", unit: "13B" },
  { sno: 3, start: "2026-08-29", end: "2026-09-04", dept: "Paediatrics", unit: "13B" },
  { sno: 3, start: "2026-09-05", end: "2026-09-11", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 4, start: "2026-08-22", end: "2026-08-28", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 4, start: "2026-08-29", end: "2026-09-04", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 4, start: "2026-09-05", end: "2026-09-11", dept: "Paediatrics", unit: "13B" },
  { sno: 5, start: "2026-08-22", end: "2026-08-28", dept: "Paediatrics", unit: "15" },
  { sno: 5, start: "2026-08-29", end: "2026-09-04", dept: "Paediatrics", unit: "15" },
  { sno: 5, start: "2026-09-05", end: "2026-09-11", dept: "Paediatrics", unit: "17" },
  { sno: 6, start: "2026-08-22", end: "2026-08-28", dept: "Paediatrics", unit: "17" },
  { sno: 6, start: "2026-08-29", end: "2026-09-04", dept: "Paediatrics", unit: "17" },
  { sno: 6, start: "2026-09-05", end: "2026-09-11", dept: "Paediatrics", unit: "15" },
  { sno: 7, start: "2026-08-22", end: "2026-08-28", dept: "Paediatrics", unit: "19A" },
  { sno: 7, start: "2026-08-29", end: "2026-09-04", dept: "Paediatrics", unit: "19A" },
  { sno: 7, start: "2026-09-05", end: "2026-09-11", dept: "Paediatrics", unit: "19B" },
  { sno: 8, start: "2026-08-22", end: "2026-08-28", dept: "Paediatrics", unit: "19B" },
  { sno: 8, start: "2026-08-29", end: "2026-09-04", dept: "Paediatrics", unit: "19B" },
  { sno: 8, start: "2026-09-05", end: "2026-09-11", dept: "Paediatrics", unit: "19A" },
  { sno: 9, start: "2026-08-22", end: "2026-08-28", dept: "Paediatrics", unit: "HDU" },
  { sno: 9, start: "2026-08-29", end: "2026-09-04", dept: "Paediatrics", unit: "HDU" },
  { sno: 9, start: "2026-09-05", end: "2026-09-11", dept: "Paediatrics", unit: "16" },
  { sno: 10, start: "2026-08-22", end: "2026-08-28", dept: "Paediatrics", unit: "16" },
  { sno: 10, start: "2026-08-29", end: "2026-09-04", dept: "Paediatrics", unit: "16" },
  { sno: 10, start: "2026-09-05", end: "2026-09-11", dept: "Paediatrics", unit: "HDU" },

  // ---- A3+A4 — 05.09.26 to 25.09.26 — No.Peds/2026/MAMC/LNH/420 ----
  { sno: 11, start: "2026-09-05", end: "2026-09-11", dept: "Paediatrics", unit: "13A" },
  { sno: 11, start: "2026-09-12", end: "2026-09-18", dept: "Paediatrics", unit: "13A" },
  { sno: 11, start: "2026-09-19", end: "2026-09-25", dept: "Paediatrics", unit: "PICU" },
  { sno: 12, start: "2026-09-05", end: "2026-09-11", dept: "Paediatrics", unit: "PICU" },
  { sno: 12, start: "2026-09-12", end: "2026-09-18", dept: "Paediatrics", unit: "PICU" },
  { sno: 12, start: "2026-09-19", end: "2026-09-25", dept: "Paediatrics", unit: "13A" },
  { sno: 13, start: "2026-09-05", end: "2026-09-11", dept: "Paediatrics", unit: "13B" },
  { sno: 13, start: "2026-09-12", end: "2026-09-18", dept: "Paediatrics", unit: "13B" },
  { sno: 13, start: "2026-09-19", end: "2026-09-25", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 14, start: "2026-09-05", end: "2026-09-11", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 14, start: "2026-09-12", end: "2026-09-18", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 14, start: "2026-09-19", end: "2026-09-25", dept: "Paediatrics", unit: "13B" },
  { sno: 15, start: "2026-09-05", end: "2026-09-11", dept: "Paediatrics", unit: "15" },
  { sno: 15, start: "2026-09-12", end: "2026-09-18", dept: "Paediatrics", unit: "15" },
  { sno: 15, start: "2026-09-19", end: "2026-09-25", dept: "Paediatrics", unit: "17" },
  { sno: 16, start: "2026-09-05", end: "2026-09-11", dept: "Paediatrics", unit: "17" },
  { sno: 16, start: "2026-09-12", end: "2026-09-18", dept: "Paediatrics", unit: "17" },
  { sno: 16, start: "2026-09-19", end: "2026-09-25", dept: "Paediatrics", unit: "15" },
  { sno: 17, start: "2026-09-05", end: "2026-09-11", dept: "Paediatrics", unit: "19A" },
  { sno: 17, start: "2026-09-12", end: "2026-09-18", dept: "Paediatrics", unit: "19A" },
  { sno: 17, start: "2026-09-19", end: "2026-09-25", dept: "Paediatrics", unit: "19B" },
  { sno: 18, start: "2026-09-05", end: "2026-09-11", dept: "Paediatrics", unit: "19B" },
  { sno: 18, start: "2026-09-12", end: "2026-09-18", dept: "Paediatrics", unit: "19B" },
  { sno: 18, start: "2026-09-19", end: "2026-09-25", dept: "Paediatrics", unit: "19A" },

  // ---- A5+A6 — 19.09.26 to 09.10.26 — No.Peds/2026/MAMC/LNH/486 ----
  { sno: 19, start: "2026-09-19", end: "2026-09-25", dept: "Paediatrics", unit: "13A" },
  { sno: 19, start: "2026-09-26", end: "2026-10-02", dept: "Paediatrics", unit: "13A" },
  { sno: 19, start: "2026-10-03", end: "2026-10-09", dept: "Paediatrics", unit: "PICU" },
  { sno: 20, start: "2026-09-19", end: "2026-09-25", dept: "Paediatrics", unit: "PICU" },
  { sno: 20, start: "2026-09-26", end: "2026-10-02", dept: "Paediatrics", unit: "PICU" },
  { sno: 20, start: "2026-10-03", end: "2026-10-09", dept: "Paediatrics", unit: "13A" },
  { sno: 21, start: "2026-09-19", end: "2026-09-25", dept: "Paediatrics", unit: "13B" },
  { sno: 21, start: "2026-09-26", end: "2026-10-02", dept: "Paediatrics", unit: "13B" },
  { sno: 21, start: "2026-10-03", end: "2026-10-09", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 22, start: "2026-09-19", end: "2026-09-25", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 22, start: "2026-09-26", end: "2026-10-02", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 22, start: "2026-10-03", end: "2026-10-09", dept: "Paediatrics", unit: "13B" },
  { sno: 23, start: "2026-09-19", end: "2026-09-25", dept: "Paediatrics", unit: "15" },
  { sno: 23, start: "2026-09-26", end: "2026-10-02", dept: "Paediatrics", unit: "15" },
  { sno: 23, start: "2026-10-03", end: "2026-10-09", dept: "Paediatrics", unit: "17" },
  { sno: 24, start: "2026-09-19", end: "2026-09-25", dept: "Paediatrics", unit: "17" },
  { sno: 24, start: "2026-09-26", end: "2026-10-02", dept: "Paediatrics", unit: "17" },
  { sno: 24, start: "2026-10-03", end: "2026-10-09", dept: "Paediatrics", unit: "15" },
  { sno: 25, start: "2026-09-19", end: "2026-09-25", dept: "Paediatrics", unit: "19A" },
  { sno: 25, start: "2026-09-26", end: "2026-10-02", dept: "Paediatrics", unit: "19A" },
  { sno: 25, start: "2026-10-03", end: "2026-10-09", dept: "Paediatrics", unit: "19B" },
  { sno: 26, start: "2026-09-19", end: "2026-09-25", dept: "Paediatrics", unit: "19B" },
  { sno: 26, start: "2026-09-26", end: "2026-10-02", dept: "Paediatrics", unit: "19B" },
  { sno: 26, start: "2026-10-03", end: "2026-10-09", dept: "Paediatrics", unit: "19A" },
  { sno: 210, start: "2026-09-19", end: "2026-09-25", dept: "Paediatrics", unit: "HDU" },
  { sno: 210, start: "2026-09-26", end: "2026-10-02", dept: "Paediatrics", unit: "HDU" },
  { sno: 210, start: "2026-10-03", end: "2026-10-09", dept: "Paediatrics", unit: "16" },

  // ---- A7+A8 — 03.10.26 to 23.10.26 — No.Peds/2026/MAMC/LNH/507 ----
  { sno: 27, start: "2026-10-03", end: "2026-10-09", dept: "Paediatrics", unit: "13A" },
  { sno: 27, start: "2026-10-10", end: "2026-10-16", dept: "Paediatrics", unit: "13A" },
  { sno: 27, start: "2026-10-17", end: "2026-10-23", dept: "Paediatrics", unit: "PICU" },
  { sno: 28, start: "2026-10-03", end: "2026-10-09", dept: "Paediatrics", unit: "PICU" },
  { sno: 28, start: "2026-10-10", end: "2026-10-16", dept: "Paediatrics", unit: "PICU" },
  { sno: 28, start: "2026-10-17", end: "2026-10-23", dept: "Paediatrics", unit: "13A" },
  { sno: 29, start: "2026-10-03", end: "2026-10-09", dept: "Paediatrics", unit: "13B" },
  { sno: 29, start: "2026-10-10", end: "2026-10-16", dept: "Paediatrics", unit: "13B" },
  { sno: 29, start: "2026-10-17", end: "2026-10-23", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 30, start: "2026-10-03", end: "2026-10-09", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 30, start: "2026-10-10", end: "2026-10-16", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 30, start: "2026-10-17", end: "2026-10-23", dept: "Paediatrics", unit: "13B" },
  { sno: 31, start: "2026-10-03", end: "2026-10-09", dept: "Paediatrics", unit: "15" },
  { sno: 31, start: "2026-10-10", end: "2026-10-16", dept: "Paediatrics", unit: "15" },
  { sno: 31, start: "2026-10-17", end: "2026-10-23", dept: "Paediatrics", unit: "17" },
  { sno: 32, start: "2026-10-03", end: "2026-10-09", dept: "Paediatrics", unit: "17" },
  { sno: 32, start: "2026-10-10", end: "2026-10-16", dept: "Paediatrics", unit: "17" },
  { sno: 32, start: "2026-10-17", end: "2026-10-23", dept: "Paediatrics", unit: "15" },
  { sno: 33, start: "2026-10-03", end: "2026-10-09", dept: "Paediatrics", unit: "19A" },
  { sno: 33, start: "2026-10-10", end: "2026-10-16", dept: "Paediatrics", unit: "19A" },
  { sno: 33, start: "2026-10-17", end: "2026-10-23", dept: "Paediatrics", unit: "19B" },
  { sno: 34, start: "2026-10-03", end: "2026-10-09", dept: "Paediatrics", unit: "19B" },
  { sno: 34, start: "2026-10-10", end: "2026-10-16", dept: "Paediatrics", unit: "19B" },
  { sno: 34, start: "2026-10-17", end: "2026-10-23", dept: "Paediatrics", unit: "19A" },

  // ---- A9+A10 — 17.10.26 to 06.11.26 — No.Peds/2026/MAMC/LNH/559 ----
  { sno: 35, start: "2026-10-17", end: "2026-10-23", dept: "Paediatrics", unit: "13A" },
  { sno: 35, start: "2026-10-24", end: "2026-10-30", dept: "Paediatrics", unit: "13A" },
  { sno: 35, start: "2026-10-31", end: "2026-11-06", dept: "Paediatrics", unit: "PICU" },
  { sno: 36, start: "2026-10-17", end: "2026-10-23", dept: "Paediatrics", unit: "PICU" },
  { sno: 36, start: "2026-10-24", end: "2026-10-30", dept: "Paediatrics", unit: "PICU" },
  { sno: 36, start: "2026-10-31", end: "2026-11-06", dept: "Paediatrics", unit: "13A" },
  { sno: 37, start: "2026-10-17", end: "2026-10-23", dept: "Paediatrics", unit: "13B" },
  { sno: 37, start: "2026-10-24", end: "2026-10-30", dept: "Paediatrics", unit: "13B" },
  { sno: 37, start: "2026-10-31", end: "2026-11-06", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 38, start: "2026-10-17", end: "2026-10-23", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 38, start: "2026-10-24", end: "2026-10-30", dept: "Paediatrics", unit: "NSY(38)" },
  { sno: 38, start: "2026-10-31", end: "2026-11-06", dept: "Paediatrics", unit: "13B" },
  { sno: 39, start: "2026-10-17", end: "2026-10-23", dept: "Paediatrics", unit: "15" },
  { sno: 39, start: "2026-10-24", end: "2026-10-30", dept: "Paediatrics", unit: "15" },
  { sno: 39, start: "2026-10-31", end: "2026-11-06", dept: "Paediatrics", unit: "17" },
  { sno: 40, start: "2026-10-17", end: "2026-10-23", dept: "Paediatrics", unit: "17" },
  { sno: 40, start: "2026-10-24", end: "2026-10-30", dept: "Paediatrics", unit: "17" },
  { sno: 40, start: "2026-10-31", end: "2026-11-06", dept: "Paediatrics", unit: "15" },
  { sno: 41, start: "2026-10-17", end: "2026-10-23", dept: "Paediatrics", unit: "19A" },
  { sno: 41, start: "2026-10-24", end: "2026-10-30", dept: "Paediatrics", unit: "19A" },
  { sno: 41, start: "2026-10-31", end: "2026-11-06", dept: "Paediatrics", unit: "19B" },
  { sno: 42, start: "2026-10-17", end: "2026-10-23", dept: "Paediatrics", unit: "19B" },
  { sno: 42, start: "2026-10-24", end: "2026-10-30", dept: "Paediatrics", unit: "19B" },
  { sno: 42, start: "2026-10-31", end: "2026-11-06", dept: "Paediatrics", unit: "19A" },
  { sno: 214, start: "2026-10-17", end: "2026-10-23", dept: "Paediatrics", unit: "HDU" },
  { sno: 214, start: "2026-10-24", end: "2026-10-30", dept: "Paediatrics", unit: "HDU" },
  { sno: 214, start: "2026-10-31", end: "2026-11-06", dept: "Paediatrics", unit: "19A" },
  { sno: 213, start: "2026-10-17", end: "2026-10-23", dept: "Paediatrics", unit: "13A" },
  { sno: 213, start: "2026-10-24", end: "2026-10-30", dept: "Paediatrics", unit: "13A" },
  { sno: 213, start: "2026-10-31", end: "2026-11-06", dept: "Paediatrics", unit: "HDU" },

  // ==========================================================
  // CASUALTY — 10/10/2026 to 23/10/2026
  //
  // No.1 F-1 (4)/Intern’s Roster/A&E/LNH/2026/882, dated 09/10/2026.
  // Shifts as units, as with the November roster. The ten interns are A3 and
  // A4, which the rotation puts in Casualty for exactly these two weeks.
  // ==========================================================
  // 2026-10-10
  { sno: 11, start: "2026-10-10", end: "2026-10-10", dept: "Casualty", unit: "Morning" },
  { sno: 12, start: "2026-10-10", end: "2026-10-10", dept: "Casualty", unit: "Morning" },
  { sno: 13, start: "2026-10-10", end: "2026-10-10", dept: "Casualty", unit: "Evening" },
  { sno: 14, start: "2026-10-10", end: "2026-10-10", dept: "Casualty", unit: "Evening" },
  { sno: 15, start: "2026-10-10", end: "2026-10-10", dept: "Casualty", unit: "Night" },
  { sno: 16, start: "2026-10-10", end: "2026-10-10", dept: "Casualty", unit: "Night" },
  { sno: 17, start: "2026-10-10", end: "2026-10-10", dept: "Casualty", unit: "Night" },
  // 2026-10-11
  { sno: 199, start: "2026-10-11", end: "2026-10-11", dept: "Casualty", unit: "Morning" },
  { sno: 18, start: "2026-10-11", end: "2026-10-11", dept: "Casualty", unit: "Morning" },
  { sno: 198, start: "2026-10-11", end: "2026-10-11", dept: "Casualty", unit: "Morning" },
  { sno: 11, start: "2026-10-11", end: "2026-10-11", dept: "Casualty", unit: "Evening" },
  { sno: 12, start: "2026-10-11", end: "2026-10-11", dept: "Casualty", unit: "Evening" },
  { sno: 13, start: "2026-10-11", end: "2026-10-11", dept: "Casualty", unit: "Night" },
  { sno: 14, start: "2026-10-11", end: "2026-10-11", dept: "Casualty", unit: "Night" },
  // 2026-10-12
  { sno: 15, start: "2026-10-12", end: "2026-10-12", dept: "Casualty", unit: "Morning" },
  { sno: 16, start: "2026-10-12", end: "2026-10-12", dept: "Casualty", unit: "Morning" },
  { sno: 199, start: "2026-10-12", end: "2026-10-12", dept: "Casualty", unit: "Morning" },
  { sno: 199, start: "2026-10-12", end: "2026-10-12", dept: "Casualty", unit: "Evening" },
  { sno: 18, start: "2026-10-12", end: "2026-10-12", dept: "Casualty", unit: "Evening" },
  { sno: 198, start: "2026-10-12", end: "2026-10-12", dept: "Casualty", unit: "Evening" },
  { sno: 11, start: "2026-10-12", end: "2026-10-12", dept: "Casualty", unit: "Night" },
  { sno: 12, start: "2026-10-12", end: "2026-10-12", dept: "Casualty", unit: "Night" },
  // 2026-10-13
  { sno: 13, start: "2026-10-13", end: "2026-10-13", dept: "Casualty", unit: "Morning" },
  { sno: 14, start: "2026-10-13", end: "2026-10-13", dept: "Casualty", unit: "Morning" },
  { sno: 15, start: "2026-10-13", end: "2026-10-13", dept: "Casualty", unit: "Evening" },
  { sno: 16, start: "2026-10-13", end: "2026-10-13", dept: "Casualty", unit: "Evening" },
  { sno: 199, start: "2026-10-13", end: "2026-10-13", dept: "Casualty", unit: "Evening" },
  { sno: 17, start: "2026-10-13", end: "2026-10-13", dept: "Casualty", unit: "Night" },
  { sno: 18, start: "2026-10-13", end: "2026-10-13", dept: "Casualty", unit: "Night" },
  { sno: 198, start: "2026-10-13", end: "2026-10-13", dept: "Casualty", unit: "Night" },
  // 2026-10-14
  { sno: 11, start: "2026-10-14", end: "2026-10-14", dept: "Casualty", unit: "Morning" },
  { sno: 12, start: "2026-10-14", end: "2026-10-14", dept: "Casualty", unit: "Morning" },
  { sno: 13, start: "2026-10-14", end: "2026-10-14", dept: "Casualty", unit: "Evening" },
  { sno: 14, start: "2026-10-14", end: "2026-10-14", dept: "Casualty", unit: "Evening" },
  { sno: 15, start: "2026-10-14", end: "2026-10-14", dept: "Casualty", unit: "Night" },
  { sno: 16, start: "2026-10-14", end: "2026-10-14", dept: "Casualty", unit: "Night" },
  { sno: 199, start: "2026-10-14", end: "2026-10-14", dept: "Casualty", unit: "Night" },
  // 2026-10-15
  { sno: 17, start: "2026-10-15", end: "2026-10-15", dept: "Casualty", unit: "Morning" },
  { sno: 18, start: "2026-10-15", end: "2026-10-15", dept: "Casualty", unit: "Morning" },
  { sno: 198, start: "2026-10-15", end: "2026-10-15", dept: "Casualty", unit: "Morning" },
  { sno: 11, start: "2026-10-15", end: "2026-10-15", dept: "Casualty", unit: "Evening" },
  { sno: 12, start: "2026-10-15", end: "2026-10-15", dept: "Casualty", unit: "Evening" },
  { sno: 13, start: "2026-10-15", end: "2026-10-15", dept: "Casualty", unit: "Night" },
  { sno: 14, start: "2026-10-15", end: "2026-10-15", dept: "Casualty", unit: "Night" },
  // 2026-10-16
  { sno: 15, start: "2026-10-16", end: "2026-10-16", dept: "Casualty", unit: "Morning" },
  { sno: 16, start: "2026-10-16", end: "2026-10-16", dept: "Casualty", unit: "Morning" },
  { sno: 199, start: "2026-10-16", end: "2026-10-16", dept: "Casualty", unit: "Morning" },
  { sno: 17, start: "2026-10-16", end: "2026-10-16", dept: "Casualty", unit: "Evening" },
  { sno: 18, start: "2026-10-16", end: "2026-10-16", dept: "Casualty", unit: "Evening" },
  { sno: 198, start: "2026-10-16", end: "2026-10-16", dept: "Casualty", unit: "Evening" },
  { sno: 11, start: "2026-10-16", end: "2026-10-16", dept: "Casualty", unit: "Night" },
  { sno: 12, start: "2026-10-16", end: "2026-10-16", dept: "Casualty", unit: "Night" },
  // 2026-10-17
  { sno: 13, start: "2026-10-17", end: "2026-10-17", dept: "Casualty", unit: "Morning" },
  { sno: 14, start: "2026-10-17", end: "2026-10-17", dept: "Casualty", unit: "Morning" },
  { sno: 15, start: "2026-10-17", end: "2026-10-17", dept: "Casualty", unit: "Evening" },
  { sno: 16, start: "2026-10-17", end: "2026-10-17", dept: "Casualty", unit: "Evening" },
  { sno: 199, start: "2026-10-17", end: "2026-10-17", dept: "Casualty", unit: "Evening" },
  { sno: 17, start: "2026-10-17", end: "2026-10-17", dept: "Casualty", unit: "Night" },
  { sno: 18, start: "2026-10-17", end: "2026-10-17", dept: "Casualty", unit: "Night" },
  { sno: 198, start: "2026-10-17", end: "2026-10-17", dept: "Casualty", unit: "Night" },
  // 2026-10-18
  { sno: 11, start: "2026-10-18", end: "2026-10-18", dept: "Casualty", unit: "Morning" },
  { sno: 12, start: "2026-10-18", end: "2026-10-18", dept: "Casualty", unit: "Morning" },
  { sno: 199, start: "2026-10-18", end: "2026-10-18", dept: "Casualty", unit: "Morning" },
  { sno: 11, start: "2026-10-18", end: "2026-10-18", dept: "Casualty", unit: "Evening" },
  { sno: 12, start: "2026-10-18", end: "2026-10-18", dept: "Casualty", unit: "Evening" },
  { sno: 199, start: "2026-10-18", end: "2026-10-18", dept: "Casualty", unit: "Evening" },
  { sno: 15, start: "2026-10-18", end: "2026-10-18", dept: "Casualty", unit: "Night" },
  { sno: 16, start: "2026-10-18", end: "2026-10-18", dept: "Casualty", unit: "Night" },
  // 2026-10-19
  { sno: 17, start: "2026-10-19", end: "2026-10-19", dept: "Casualty", unit: "Morning" },
  { sno: 18, start: "2026-10-19", end: "2026-10-19", dept: "Casualty", unit: "Morning" },
  { sno: 198, start: "2026-10-19", end: "2026-10-19", dept: "Casualty", unit: "Morning" },
  { sno: 17, start: "2026-10-19", end: "2026-10-19", dept: "Casualty", unit: "Evening" },
  { sno: 18, start: "2026-10-19", end: "2026-10-19", dept: "Casualty", unit: "Evening" },
  { sno: 198, start: "2026-10-19", end: "2026-10-19", dept: "Casualty", unit: "Evening" },
  { sno: 13, start: "2026-10-19", end: "2026-10-19", dept: "Casualty", unit: "Night" },
  { sno: 14, start: "2026-10-19", end: "2026-10-19", dept: "Casualty", unit: "Night" },
  // 2026-10-20
  { sno: 15, start: "2026-10-20", end: "2026-10-20", dept: "Casualty", unit: "Morning" },
  { sno: 16, start: "2026-10-20", end: "2026-10-20", dept: "Casualty", unit: "Morning" },
  { sno: 199, start: "2026-10-20", end: "2026-10-20", dept: "Casualty", unit: "Morning" },
  { sno: 17, start: "2026-10-20", end: "2026-10-20", dept: "Casualty", unit: "Evening" },
  { sno: 18, start: "2026-10-20", end: "2026-10-20", dept: "Casualty", unit: "Evening" },
  { sno: 198, start: "2026-10-20", end: "2026-10-20", dept: "Casualty", unit: "Evening" },
  { sno: 11, start: "2026-10-20", end: "2026-10-20", dept: "Casualty", unit: "Night" },
  { sno: 12, start: "2026-10-20", end: "2026-10-20", dept: "Casualty", unit: "Night" },
  // 2026-10-21
  { sno: 13, start: "2026-10-21", end: "2026-10-21", dept: "Casualty", unit: "Morning" },
  { sno: 14, start: "2026-10-21", end: "2026-10-21", dept: "Casualty", unit: "Morning" },
  { sno: 15, start: "2026-10-21", end: "2026-10-21", dept: "Casualty", unit: "Evening" },
  { sno: 16, start: "2026-10-21", end: "2026-10-21", dept: "Casualty", unit: "Evening" },
  { sno: 199, start: "2026-10-21", end: "2026-10-21", dept: "Casualty", unit: "Evening" },
  { sno: 17, start: "2026-10-21", end: "2026-10-21", dept: "Casualty", unit: "Night" },
  { sno: 18, start: "2026-10-21", end: "2026-10-21", dept: "Casualty", unit: "Night" },
  { sno: 198, start: "2026-10-21", end: "2026-10-21", dept: "Casualty", unit: "Night" },
  // 2026-10-22
  { sno: 11, start: "2026-10-22", end: "2026-10-22", dept: "Casualty", unit: "Morning" },
  { sno: 12, start: "2026-10-22", end: "2026-10-22", dept: "Casualty", unit: "Morning" },
  { sno: 13, start: "2026-10-22", end: "2026-10-22", dept: "Casualty", unit: "Evening" },
  { sno: 14, start: "2026-10-22", end: "2026-10-22", dept: "Casualty", unit: "Evening" },
  { sno: 15, start: "2026-10-22", end: "2026-10-22", dept: "Casualty", unit: "Night" },
  { sno: 16, start: "2026-10-22", end: "2026-10-22", dept: "Casualty", unit: "Night" },
  { sno: 199, start: "2026-10-22", end: "2026-10-22", dept: "Casualty", unit: "Night" },
  // 2026-10-23
  { sno: 17, start: "2026-10-23", end: "2026-10-23", dept: "Casualty", unit: "Morning" },
  { sno: 18, start: "2026-10-23", end: "2026-10-23", dept: "Casualty", unit: "Morning" },
  { sno: 198, start: "2026-10-23", end: "2026-10-23", dept: "Casualty", unit: "Morning" },
  { sno: 11, start: "2026-10-23", end: "2026-10-23", dept: "Casualty", unit: "Evening" },
  { sno: 12, start: "2026-10-23", end: "2026-10-23", dept: "Casualty", unit: "Evening" },
  { sno: 13, start: "2026-10-23", end: "2026-10-23", dept: "Casualty", unit: "Night" },
  { sno: 14, start: "2026-10-23", end: "2026-10-23", dept: "Casualty", unit: "Night" },

  // ==========================================================
  // ==========================================================
  // ORTHOPAEDICS — B7 and B8, 19/12/2026 to 01/01/2027
  //
  // Signed 19/12/26. Three units, Roman numerals on the sheet.
  // Matches the rotation: B7 and B8 are in Ortho for weeks 31-32.
  // ==========================================================

  { sno: 76, start: "2026-12-19", end: "2027-01-01", dept: "Ortho", unit: "Unit 1" },
  { sno: 77, start: "2026-12-19", end: "2027-01-01", dept: "Ortho", unit: "Unit 1" },
  { sno: 78, start: "2026-12-19", end: "2027-01-01", dept: "Ortho", unit: "Unit 1" },
  { sno: 79, start: "2026-12-19", end: "2027-01-01", dept: "Ortho", unit: "Unit 1" },

  { sno: 80, start: "2026-12-19", end: "2027-01-01", dept: "Ortho", unit: "Unit 2" },
  { sno: 81, start: "2026-12-19", end: "2027-01-01", dept: "Ortho", unit: "Unit 2" },
  { sno: 82, start: "2026-12-19", end: "2027-01-01", dept: "Ortho", unit: "Unit 2" },

  { sno: 83, start: "2026-12-19", end: "2027-01-01", dept: "Ortho", unit: "Unit 3" },
  { sno: 219, start: "2026-12-19", end: "2027-01-01", dept: "Ortho", unit: "Unit 3" },
  { sno: 220, start: "2026-12-19", end: "2027-01-01", dept: "Ortho", unit: "Unit 3" },
  // ORTHOPAEDICS — A7 and A8, 19/09/2026 to 02/10/2026
  //
  // Handwritten unit allocation, Dr. Lalit Maini, order dated 19/09/2026.
  // Three units, Roman numerals on the sheet (Unit I, II, III).
  //
  // Two interns in Unit I are both named Ankit Kumar (S.No 27 and 28). The
  // sheet separates them only by mobile number, which the intern list does not
  // carry — but both are in the same unit, so nothing turns on which is which.
  // ==========================================================
  // Unit 1
  { sno: 27, start: "2026-09-19", end: "2026-10-02", dept: "Ortho", unit: "Unit 1" },
  { sno: 28, start: "2026-09-19", end: "2026-10-02", dept: "Ortho", unit: "Unit 1" },
  { sno: 29, start: "2026-09-19", end: "2026-10-02", dept: "Ortho", unit: "Unit 1" },
  // Unit 2
  { sno: 211, start: "2026-09-19", end: "2026-10-02", dept: "Ortho", unit: "Unit 2" },
  { sno: 31, start: "2026-09-19", end: "2026-10-02", dept: "Ortho", unit: "Unit 2" },
  { sno: 34, start: "2026-09-19", end: "2026-10-02", dept: "Ortho", unit: "Unit 2" },
  // Unit 3
  { sno: 33, start: "2026-09-19", end: "2026-10-02", dept: "Ortho", unit: "Unit 3" },
  { sno: 32, start: "2026-09-19", end: "2026-10-02", dept: "Ortho", unit: "Unit 3" },
  { sno: 30, start: "2026-09-19", end: "2026-10-02", dept: "Ortho", unit: "Unit 3" },
  { sno: 212, start: "2026-09-19", end: "2026-10-02", dept: "Ortho", unit: "Unit 3" },


  // ==========================================================
  // PSYCHIATRY — A7 and A8, 19/12/2026 to 01/01/2027
  //
  // Two teams on alternating days. The sheet's S.Nos did not match its own
  // names: they were shifted by two, and four of them (35-38) belong to A9,
  // whose Psychiatry fortnight is weeks 27-28, not this one. Encoded from the
  // NAMES, which resolve onto A7 + A8 - exactly the pair on Psychiatry in
  // weeks 31-32. Unit A's Ankit Kumar confirmed as S.No 27.
  // ==========================================================

  { sno: 27, start: "2026-12-19", end: "2027-01-01", dept: "Psychiatry", unit: "Unit A" },
  { sno: 29, start: "2026-12-19", end: "2027-01-01", dept: "Psychiatry", unit: "Unit A" },
  { sno: 31, start: "2026-12-19", end: "2027-01-01", dept: "Psychiatry", unit: "Unit A" },
  { sno: 33, start: "2026-12-19", end: "2027-01-01", dept: "Psychiatry", unit: "Unit A" },
  { sno: 212, start: "2026-12-19", end: "2027-01-01", dept: "Psychiatry", unit: "Unit A" },

  { sno: 28, start: "2026-12-19", end: "2027-01-01", dept: "Psychiatry", unit: "Unit B" },
  { sno: 30, start: "2026-12-19", end: "2027-01-01", dept: "Psychiatry", unit: "Unit B" },
  { sno: 32, start: "2026-12-19", end: "2027-01-01", dept: "Psychiatry", unit: "Unit B" },
  { sno: 34, start: "2026-12-19", end: "2027-01-01", dept: "Psychiatry", unit: "Unit B" },
  { sno: 211, start: "2026-12-19", end: "2027-01-01", dept: "Psychiatry", unit: "Unit B" },

];

// Psychiatry also runs a one-intern-per-day duty roster, separate from which
// unit you are posted in. Keyed by date, then unit letter.
const psychiatryDuty = {
  "2026-12-19": { A: 212, B: 28 },
  "2026-12-20": { A: 29,  B: 28 },
  "2026-12-21": { A: 31,  B: 28 },
  "2026-12-22": { A: 29,  B: 32 },
  "2026-12-23": { A: 27,  B: 32 },
  "2026-12-24": { A: 27,  B: 34 },
  "2026-12-25": { A: 33,  B: 34 },
  "2026-12-26": { A: 27,  B: 34 },
  "2026-12-27": { A: 31,  B: 211 },
  "2026-12-28": { A: 31,  B: 30 },
  "2026-12-29": { A: 33,  B: 30 },
  "2026-12-30": { A: 212, B: 30 },
  "2026-12-31": { A: 29,  B: 211 },
  "2027-01-01": { A: 33,  B: 211 }
};
