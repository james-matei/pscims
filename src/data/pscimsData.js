export const INITIAL_PROFILE = {
  fullName: "Wanjiku Kamau",
  idNumber: "38492017",
  email: "wanjiku.kamau@example.ke",
  phone: "+254 712 345 678",
  educationLevel: "Bachelor's Degree",
  qualification: "BSc. Computer Science (Second Class Honours)",
  graduationYear: 2025,
  isServingOfficer: false,
  sections: {
    personal: true,
    academic: true,
    experience: true,
    professionalBody: true,
    referee1: true,
    referee2: false,
  },
};

export const VACANCIES = [
  {
    id: "PSIP-2026-041",
    title: "Public Service Internship (PSIP) — ICT & Software Support",
    ministry: "Ministry of Information, Communications and The Digital Economy",
    category: "Internship (NIP/PSIP)",
    educationRequired: "Bachelor's Degree",
    servingOfficerOnly: false,
    location: "Nairobi / County Offices",
    stipendOrScale: "KES 25,000 / month stipend",
    deadline: "2026-12-22",
    daysLeft: 16,
    summary:
      "12-month practical placement supporting digital service delivery, portal maintenance, and user support.",
    requirements: [
      "Bachelor's degree in Computer Science, IT, or related field",
      "Graduated within the last 24 months and not previously undertaken PSIP",
      "Strong communication and documentation skills",
    ],
  },
  {
    id: "PSC-2026-112",
    title: "Assistant ICT Officer III",
    ministry: "Public Service Commission Secretariat",
    category: "Entry-Level",
    educationRequired: "Bachelor's Degree",
    servingOfficerOnly: false,
    location: "Nairobi (Commission House)",
    stipendOrScale: "CSG 9 (Entry)",
    deadline: "2026-12-29",
    daysLeft: 23,
    summary:
      "Assist in systems administration, database support, network reliability, and end-user technical assistance.",
    requirements: [
      "Bachelor's degree in Computer Science, Software Engineering, or ICT",
      "Proficiency in networking, troubleshooting, and relational databases",
      "Compliance with Chapter Six of the Constitution of Kenya",
    ],
  },
  {
    id: "PSC-2026-198",
    title: "Senior Administrative Officer I",
    ministry: "State Department for Public Service",
    category: "Serving Officers Only",
    educationRequired: "Bachelor's Degree",
    servingOfficerOnly: true,
    location: "Nairobi",
    stipendOrScale: "CSG 7",
    deadline: "2026-12-18",
    daysLeft: 12,
    summary:
      "Coordinate administrative operations, human resource compliance, and inter-departmental reporting.",
    requirements: [
      "Currently serving in the Public Service at CSG 8 or equivalent grade",
      "Bachelor's degree in Public Administration, Management, or related field",
      "Demonstrated supervisory experience in public administration",
    ],
  },
];

export const INITIAL_APPLICATIONS = [
  {
    refCode: "PSC-APP-2026-8841",
    vacancyId: "PSC-2026-112",
    vacancyTitle: "Assistant ICT Officer III",
    ministry: "Public Service Commission Secretariat",
    submittedAt: "2026-12-02 10:14 EAT",
    stageIndex: 1,
    stages: [
      "Submitted",
      "Completeness Verified",
      "Shortlisting",
      "Interview",
      "Outcome",
    ],
  },
];

export const AUDIT_FINDINGS = [
  {
    code: "UI-01",
    title: "Duplicate & Split Entry Links",
    heuristic: "Consistency and Standards",
    severity: "Major",
    detail:
      "Links to IdentityVerification.aspx, loginPage.aspx, and puio appear across both sidebar and main pane with inconsistent labels.",
  },
  {
    code: "UI-02",
    title: "Empty Grid Rows & Text Wall Hierarchy",
    heuristic: "Aesthetic and Minimalist Design",
    severity: "Major",
    detail:
      "Includes empty grid rows (.tile_count, blank .form-group.row) and dense <br>-separated paragraphs before core tasks.",
  },
  {
    code: "A11Y-01",
    title: "Invalid <h9> Tag & Empty Logo Alt",
    heuristic: "Error Prevention & Accessibility",
    severity: "Critical",
    detail:
      "Uses an invalid <h9> heading with a malformed style attribute and sets alt=\"\" on the PSC logo.",
  },
  {
    code: "WF-01",
    title: "Missing Profile Readiness & Manual Report Tab",
    heuristic: "Visibility of System Status",
    severity: "Critical",
    detail:
      "No profile readiness indicator before applying, and users must hunt for a Report tab to view application summaries.",
  },
];

export const SECTION_META = [
  { key: "personal", label: "Personal & ID Details" },
  { key: "academic", label: "Academic Qualifications" },
  { key: "experience", label: "Work / Attachment Experience" },
  { key: "professionalBody", label: "Professional Body Membership" },
  { key: "referee1", label: "Referee 1 (Verified)" },
  { key: "referee2", label: "Referee 2 (Required)" },
];
