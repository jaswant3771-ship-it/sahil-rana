const GBP_TO_INR = 106; // Approximate conversion rate for display

const UNIVERSITIES = [
  // --- Sahil Rana's 9 Core UK Partner Institutions ---
  {
    id: "rcl",
    code: "RCL",
    featured: true,
    image: "assets/campus-london.jpg",
    name: "Regent College London (RCL)",
    city: "London",
    russell: false,
    levels: ["UG", "PG"],
    subjects: ["Business", "Engineering", "Health", "Law"],
    intakes: ["January", "April", "May", "September"],
    tuitionGBP: 13500,
    feesLabel: "£13,500 (after scholarship)",
    scholarship: "£4,000 fixed",
    initialDeposit: "No deposit",
    noInitialDeposit: true,
    casDeposit: "Full Fees",
    gapAccepted: "7 years (2020 onwards 12th)",
    maxGapPG: 7,
    maxGapUG: 7,
    minUG: 60,
    minPG: 55,
    interviewType: "One-to-one (2 chances)",
    ieltsWaiver: true,
    moiAccepted: true,
    hrPbWaiver: false,
    startDate: "26 May 2027",
    englishScore: "IELTS 6.0 / 5.5 | PTE 59 / 59",
    entryNote: "UG 60%, PG 55%. Waiver: 60% in English (CBSE/CISCE), 70% other state boards (except PB/HR/UP/UK/RAJ). MOI accepted within 7-year gap (2020 onwards degree, affiliated university).",
    courses: [
      "MBA (Master of Business Administration)",
      "MSc International Management",
      "MSc Social Care, Health and Wellbeing",
      "MSc Software Engineering",
      "LLM International Business Law"
    ],
    programGroups: [
      {
        title: "Available Programs",
        intakeLabel: "April Intake",
        items: [
          { name: "MBA (Master of Business Administration)" },
          { name: "MSc International Management" },
          { name: "MSc Social Care, Health and Wellbeing" },
          { name: "MSc Software Engineering" },
          { name: "LLM International Business Law" }
        ]
      }
    ],
    ineligibleUniversities: [
      "Kurukshetra University",
      "Deen Bandhu Chhotu Ram University",
      "Guru Nanak Dev University",
      "Chaudhary Ranbir Singh University",
      "Punjabi University Patiala",
      "Guru Jambheshwar University",
      "Jodhpur National University",
      "University of Rajasthan"
    ],
    highlight: "London campus with £4,000 fixed scholarship, no initial deposit, and flexible MOI acceptance.",
    keyPoints: [
      ["Interview Type", "One-to-one (2 chances)"],
      ["Academic Percentage", "60% for UG, 55% for PG"],
      ["English Waiver", "60% in English (CBSE, CISCE) & 70% in other state boards (except PB/HR/UP/UK/RAJ)"],
      ["MOI Accepted", "Yes — within 7-year gap (2020 onwards degree) from affiliated university"],
      ["Gap Accepted", "7 years (2020 onwards 12th)"],
      ["Intakes", "Jan / April / May / Sept"],
      ["Campus", "London"],
      ["Fees (After Scholarship)", "£13,500"],
      ["Scholarship", "£4,000 fixed"],
      ["Initial Deposit", "No deposit"],
      ["CAS Deposit", "Full Fees"],
      ["IELTS / PTE", "IELTS: 6.0 / 5.5 | PTE: 59 / 59"],
      ["Course Start Date", "26 May 2027"]
    ]
  },
  {
    id: "leicester",
    code: "Leicester",
    featured: true,
    image: "assets/campus-redbrick.jpg",
    name: "University of Leicester",
    city: "Leicester",
    russell: false,
    levels: ["UG", "PG"],
    subjects: ["Business", "Engineering", "Health", "Law"],
    intakes: ["January", "April", "September"],
    tuitionGBP: 18500,
    feesLabel: "£18,500 (after scholarship)",
    scholarship: "Included in net fees",
    initialDeposit: "£3,000 (fully refundable)",
    noInitialDeposit: false,
    casDeposit: "£3,000",
    gapAccepted: "10 yrs PG / 2 yrs UG",
    maxGapPG: 10,
    maxGapUG: 2,
    minUG: 75,
    minPG: 60,
    interviewType: "AI (1 chance)",
    ieltsWaiver: true,
    moiAccepted: true,
    hrPbWaiver: true, // Haryana allowed; Punjab excluded for UG
    startDate: "26 April 2027",
    englishScore: "UG: IELTS 6.0/5.5 (PTE 59/59) | PG: IELTS 6.5/6.0 (PTE 61/59)",
    entryNote: "UG 75%, PG 60%. Waiver: Min 70% in English (CBSE/CISCE & all state boards, except Punjab for UG). MOI accepted from only 6–7 Indian universities.",
    courses: [
      "Accounting, Finance and Management MSc",
      "Business Analytics MSc",
      "Digital Marketing and Analytics MSc",
      "International Business MSc",
      "MSc FinTech and RegTech",
      "Mental Health Nursing Practice with Leadership",
      "Strategic Marketing MSc"
    ],
    programGroups: [
      {
        title: "Available Programs",
        intakeLabel: "April Intake",
        items: [
          { name: "Accounting, Finance and Management MSc" },
          { name: "Business Analytics MSc" },
          { name: "Digital Marketing and Analytics MSc" },
          { name: "International Business MSc" },
          { name: "MSc FinTech and RegTech" },
          { name: "Mental Health Nursing Practice with Leadership" },
          { name: "Strategic Marketing MSc" }
        ]
      }
    ],
    highlight: "Low £3,000 refundable initial/CAS deposit and up to 10-year PG gap acceptance.",
    keyPoints: [
      ["Interview Type", "AI — 1 chance"],
      ["Academic Percentage", "75% for UG, 60% for PG"],
      ["English Waiver", "Min 70% in English (CBSE/CISCE & all state boards — except Punjab for UG)"],
      ["MOI Accepted", "Yes — only 6–7 Indian universities"],
      ["Gap Accepted", "10 years for PG, 2 years for UG"],
      ["Intakes", "Jan / April / Sept"],
      ["Campus", "Leicester"],
      ["Fees (After Scholarship)", "£18,500"],
      ["Initial Deposit", "£3,000 (fully refundable)"],
      ["CAS Deposit", "£3,000"],
      ["IELTS / PTE", "UG: 6.0/5.5 (PTE 59/59) | PG: 6.5/6.0 (PTE 61/59)"],
      ["Course Start Date", "26 April 2027"]
    ]
  },
  {
    id: "middlesex",
    code: "Middlesex",
    featured: true,
    image: "assets/campus-city.jpg",
    name: "Middlesex University",
    city: "Hendon (London)",
    russell: false,
    levels: ["UG", "PG"],
    subjects: ["Business", "Engineering", "Health", "Law"],
    intakes: ["January", "February", "April", "May", "September"],
    tuitionGBP: 17250,
    feesLabel: "£17,250 (MBA: £18,500)",
    scholarship: "£2,500",
    initialDeposit: "£1,000 (refundable)",
    noInitialDeposit: false,
    casDeposit: "50% of total fees",
    gapAccepted: "2 yrs UG / up to 10 yrs PG (waiver)",
    maxGapPG: 10,
    maxGapUG: 2,
    minUG: 50,
    minPG: 55,
    interviewType: "Manual (2–3 chances)",
    ieltsWaiver: true,
    moiAccepted: false,
    hrPbWaiver: false,
    startDate: "26 April 2027",
    englishScore: "IELTS 6.5 / 6.0 | PTE 59 / 59",
    entryNote: "UG 50%, PG 55%. Waiver: 65% in English (except HR & PB). Gap: 2 years UG, up to 10 years PG on waiver.",
    courses: [
      "Master of Business Administration (MBA)",
      "MSc International Business Management",
      "MSc Management"
    ],
    programGroups: [
      {
        title: "Middlesex University London — Master's Courses",
        intakeLabel: "April Intake",
        items: [
          { name: "Master of Business Administration (MBA)" },
          { name: "MSc International Business Management" },
          { name: "MSc Management" }
        ]
      },
      {
        title: "Middlesex University London — Master's Courses",
        intakeLabel: "February Intake",
        items: [
          { name: "Master of Business Administration (MBA)" }
        ]
      }
    ],
    highlight: "London Hendon campus with 50% UG / 55% PG entry and 2–3 manual interview chances.",
    keyPoints: [
      ["Interview Type", "Manual (2–3 chances)"],
      ["Academic Percentage", "50% for UG, 55% for PG"],
      ["English Waiver", "65% in English (except HR & PB)"],
      ["Gap Accepted", "UG: 2 years | PG: up to 10 years on waiver"],
      ["Intakes", "Jan / Feb / April / May / Sept"],
      ["Campus", "Hendon (London)"],
      ["Fees", "£17,250 (MBA: £18,500)"],
      ["Scholarship", "£2,500"],
      ["Full Fee Discount", "—"],
      ["Initial Deposit", "£1,000 (refundable)"],
      ["CAS Deposit", "50% of total fees"],
      ["IELTS / PTE", "IELTS: 6.5 / 6.0 | PTE: 59 / 59"],
      ["Course Start Date", "26 April 2027"]
    ]
  },
  {
    id: "aru",
    code: "ARU",
    featured: true,
    image: "assets/campus-historic.jpg",
    name: "Anglia Ruskin University (ARU)",
    city: "London, Chelmsford, Peterborough, Cambridge & Writtle",
    russell: false,
    levels: ["UG", "PG"],
    subjects: ["Business", "Engineering", "Health", "Law"],
    intakes: ["January", "May", "September"],
    tuitionGBP: 15500,
    feesLabel: "£15,500 (after scholarship)",
    scholarship: "£2,000 – £4,000",
    initialDeposit: "—",
    noInitialDeposit: false,
    casDeposit: "£4,000",
    gapAccepted: "10 years (2017 onwards)",
    maxGapPG: 10,
    maxGapUG: 10,
    minUG: 65,
    minPG: 50,
    interviewType: "CAS Shield (EA manual)",
    ieltsWaiver: true,
    moiAccepted: false,
    hrPbWaiver: true,
    startDate: "4 May 2027",
    englishScore: "IELTS 6.5 / 5.5 | PTE 61 / 59",
    entryNote: "PG 50%, UG 65% (within 2 years). Waiver: 65% English (CBSE/ICSE); State Board takes EA Test.",
    courses: [
      "Construction and Civil Engineering Management",
      "Entrepreneurship MBA",
      "Healthcare Leadership and Management",
      "International Business Management",
      "International Logistics and Supply Chain Management",
      "International Project Management",
      "Master of Business Administration MBA",
      "Master of Business Administration MBA - Health and Social Care",
      "Master of Business Administration MBA - International",
      "Project Management"
    ],
    catalogUrl: "https://www.aru.ac.uk/study/postgraduate/subject-areas/management?startdate=May+2027",
    programGroups: [
      {
        title: "Master's Courses",
        intakeLabel: "May Intake 2027",
        items: [
          { name: "Construction and Civil Engineering Management", url: "https://www.aru.ac.uk/study/postgraduate/construction-and-civil-engineering-management" },
          { name: "Entrepreneurship MBA", url: "https://www.aru.ac.uk/study/postgraduate/entrepreneurship" },
          { name: "Healthcare Leadership and Management", url: "https://www.aru.ac.uk/study/postgraduate/healthcare-leadership-and-management" },
          { name: "International Business Management", url: "https://www.aru.ac.uk/study/postgraduate/international-business-management" },
          { name: "International Logistics and Supply Chain Management", url: "https://www.aru.ac.uk/study/postgraduate/supply-chain-management" },
          { name: "International Project Management", url: "https://www.aru.ac.uk/study/postgraduate/international-project-management" },
          { name: "Master of Business Administration MBA", url: "https://www.aru.ac.uk/study/postgraduate/master-of-business-administration-mba" },
          { name: "Master of Business Administration MBA - Health and Social Care", url: "https://www.aru.ac.uk/study/postgraduate/master-of-business-administration-health-and-social-care" },
          { name: "Master of Business Administration MBA - International", url: "https://www.aru.ac.uk/study/postgraduate/master-of-business-administration-international" },
          { name: "Project Management", url: "https://www.aru.ac.uk/study/postgraduate/project-management" }
        ]
      }
    ],
    highlight: "5 UK campuses, up to £4,000 scholarship (min 55%), 10-year gap, and £1,000 full-fee discount.",
    keyPoints: [
      ["Interview Type", "CAS Shield (EA manual)"],
      ["Academic Percentage", "50% for PG, 65% for UG within 2 years"],
      ["English Waiver", "65% in English for CBSE/ICSE (State Board: EA Test)"],
      ["Gap Accepted", "10 years (2017 onwards)"],
      ["Intakes", "Jan / May / Sept"],
      ["Campuses", "London / Chelmsford / Peterborough / Cambridge / Writtle"],
      ["Fees (After Scholarship)", "£15,500"],
      ["Scholarship", "£2,000 – £4,000 (min 55% for £4,000)"],
      ["Full Fee Discount", "£1,000 discount"],
      ["CAS Deposit", "£4,000"],
      ["IELTS / PTE", "IELTS: 6.5 / 5.5 | PTE: 61 / 59"],
      ["Course Start Date", "4 May 2027"]
    ]
  },
  {
    id: "hsu",
    code: "HSU",
    featured: true,
    image: "assets/campus-health.jpg",
    name: "Health Sciences University (HSU)",
    city: "London & Bournemouth",
    russell: false,
    levels: ["UG", "PG"],
    subjects: ["Health", "Business"],
    intakes: ["January", "May", "September"],
    tuitionGBP: 12500,
    feesLabel: "£12,500 (after interview)",
    scholarship: "£2,500 (automatic)",
    initialDeposit: "—",
    noInitialDeposit: false,
    casDeposit: "£7,500",
    gapAccepted: "5 years (2022 onwards)",
    maxGapPG: 5,
    maxGapUG: 5,
    minUG: 55,
    minPG: 55,
    interviewType: "CAS Shield",
    ieltsWaiver: true,
    moiAccepted: true,
    hrPbWaiver: false,
    startDate: "—",
    englishScore: "IELTS 6.0 / 5.5 | PTE 59 / 59",
    entryNote: "PG 55%. Waiver: 70% English CBSE/ICSE (not HR/PB). MOI accepted within 5 years (except HR & PB).",
    courses: ["MSc Healthcare Management", "MSc Physiotherapy", "MSc Sport & Exercise Psychology", "Health Sciences"],
    highlight: "Lowest listed net fee (£12,500), £2,500 automatic scholarship, plus £500 early bird discount.",
    keyPoints: [
      ["Interview Type", "CAS Shield"],
      ["Academic Percentage", "55% for PG"],
      ["English Waiver", "70% in English for CBSE/ICSE (not for HR & PB)"],
      ["MOI Accepted", "Yes — within 5 years (except HR & PB)"],
      ["Gap Accepted", "5 years (2022 onwards)"],
      ["Intakes", "Jan / May / Sept"],
      ["Campuses", "London / Bournemouth"],
      ["Fees (After Interview)", "£12,500"],
      ["Scholarship", "£2,500 (Automatic)"],
      ["Early Bird Discount", "£500"],
      ["CAS Deposit", "£7,500"],
      ["IELTS / PTE", "IELTS: 6.0 / 5.5 | PTE: 59 / 59"],
      ["Course Start Date", "—"]
    ]
  },
  {
    id: "uwl",
    code: "UWL",
    featured: true,
    image: "assets/campus-london.jpg",
    name: "University of West London (UWL)",
    city: "West London",
    russell: false,
    levels: ["UG", "PG"],
    subjects: ["Business", "Engineering", "Health", "Law"],
    intakes: ["February", "April", "May", "June", "September", "October"],
    tuitionGBP: 13750,
    feesLabel: "£13,750 (after scholarship)",
    scholarship: "£3,500",
    initialDeposit: "£250 (refundable)",
    noInitialDeposit: false,
    casDeposit: "£10,000",
    gapAccepted: "2 yrs UG / up to 10 yrs PG (waiver)",
    maxGapPG: 10,
    maxGapUG: 2,
    minUG: 65,
    minPG: 55,
    interviewType: "Manual (2–3 chances)",
    ieltsWaiver: true,
    moiAccepted: false,
    hrPbWaiver: true,
    startDate: "19 April 2027",
    englishScore: "PG: IELTS 6.5/5.5, PTE 58/51, Duolingo 120/100 | UG: IELTS 6.5/5.5, PTE 51/51",
    entryNote: "UG 65%, PG 55%. Waiver: 75% English CBSE/ICSE (PG only). Full-fee payment gets 5% discount.",
    courses: [
      "MBA with Placement",
      "MA Luxury Hospitality Management",
      "MA International Tourism and Aviation Management",
      "MSc Cyber Security with Placement",
      "MSc Information Systems with Placement",
      "MSc Software Engineering with Placement",
      "MSc Computer Science with Placement",
      "MSc Applied Project Management",
      "MSc Public Health",
      "Extended MSc Digital Marketing",
      "Extended MSc Finance and Accounting",
      "Extended MSc Finance and Risk Management",
      "Extended MSc Finance and Economics",
      "Extended MSc International Business Management",
      "Extended MBA Masters in Business Administration",
      "Extended MA Human Resource Management",
      "Extended MSc Applied Project Management",
      "Extended MSc Civil and Environmental Engineering",
      "Extended MSc Construction Project Management",
      "Extended MSc Cyber Security",
      "Extended MSc Health Informatics",
      "Extended MSc Information Systems",
      "Extended MSc Software Engineering",
      "Extended MSc Food Business Management",
      "Extended MA International Tourism and Aviation Management",
      "Extended MA Luxury Hospitality Management",
      "Extended MSc Digital Audio Engineering"
    ],
    programGroups: [
      {
        title: "Standard Courses",
        intakeLabel: "April Intake",
        items: [
          { name: "MBA with Placement" },
          { name: "MA Luxury Hospitality Management" },
          { name: "MA International Tourism and Aviation Management" },
          { name: "MSc Cyber Security with Placement" },
          { name: "MSc Information Systems with Placement" },
          { name: "MSc Software Engineering with Placement" },
          { name: "MSc Computer Science with Placement" },
          { name: "MSc Applied Project Management" },
          { name: "MSc Public Health" }
        ]
      },
      {
        title: "Extended Courses",
        intakeLabel: "June / Oct. Intake",
        items: [
          { name: "Extended MSc Digital Marketing" },
          { name: "Extended MSc Finance and Accounting" },
          { name: "Extended MSc Finance and Risk Management" },
          { name: "Extended MSc Finance and Economics" },
          { name: "Extended MSc International Business Management" },
          { name: "Extended MBA Masters in Business Administration" },
          { name: "Extended MA Human Resource Management" },
          { name: "Extended MSc Applied Project Management" },
          { name: "Extended MSc Civil and Environmental Engineering" },
          { name: "Extended MSc Construction Project Management" },
          { name: "Extended MSc Cyber Security" },
          { name: "Extended MSc Health Informatics" },
          { name: "Extended MSc Information Systems" },
          { name: "Extended MSc Software Engineering" },
          { name: "Extended MSc Food Business Management" },
          { name: "Extended MA International Tourism and Aviation Management" },
          { name: "Extended MA Luxury Hospitality Management" },
          { name: "Extended MSc Digital Audio Engineering" }
        ]
      }
    ],
    highlight: "West London campus, £250 refundable initial deposit, £3,500 scholarship & Duolingo accepted for PG.",
    keyPoints: [
      ["Interview Type", "Manual (2–3 chances)"],
      ["Academic Percentage", "65% for UG, 55% for PG"],
      ["English Waiver", "75% in English CBSE/ICSE (PG only)"],
      ["Gap Accepted", "UG: 2 years | PG: up to 10 years on waiver"],
      ["Intakes", "Feb / April / May / June / Sept / Oct"],
      ["Campus", "West London"],
      ["Fees (After Scholarship)", "£13,750"],
      ["Scholarship", "£3,500"],
      ["Full Fee Discount", "5% discount"],
      ["Initial Deposit", "£250 (refundable)"],
      ["CAS Deposit", "£10,000"],
      ["IELTS / PTE / Duolingo", "PG: IELTS 6.5/5.5, PTE 58/51, Duolingo 120/100 | UG: IELTS 6.5/5.5, PTE 51/51"],
      ["Course Start Date", "19 April 2027"]
    ]
  },
  {
    id: "cardiff-met",
    code: "Cardiff Met",
    featured: true,
    image: "assets/campus-city.jpg",
    name: "Cardiff Metropolitan University",
    city: "Cardiff",
    russell: false,
    levels: ["UG", "PG"],
    subjects: ["Business", "Engineering", "Health"],
    intakes: ["January", "May", "September"],
    tuitionGBP: 14100,
    feesLabel: "£14,100 PG (after interview)",
    scholarship: "£2,500",
    initialDeposit: "—",
    noInitialDeposit: false,
    casDeposit: "50% of net fees",
    gapAccepted: "5 years (2022 onwards)",
    maxGapPG: 5,
    maxGapUG: 3,
    minUG: 70,
    minPG: 55,
    interviewType: "Manual (2 chances)",
    ieltsWaiver: true,
    moiAccepted: false,
    hrPbWaiver: false,
    startDate: "—",
    englishScore: "IELTS 6.0 / 5.5 | PTE 59 / 59",
    entryNote: "PG 55%, UG 70% within 3 years. Waiver: 60% English CBSE/ICSE (except HR & PB).",
    courses: [
      "Advanced Computer Science Master's Degree - MSc",
      "MBA General",
      "MBA (Business Analytics)",
      "MBA (Finance)",
      "MBA (Health Sector Management)",
      "MBA (Human Resources)",
      "MBA (Marketing)",
      "MBA (Project Management)",
      "MBA (Sport Management)",
      "MBA (Strategic Management)",
      "MBA (Supply Chain and Logistics Management)"
    ],
    programGroups: [
      {
        title: "Master's Courses",
        intakeLabel: "May Intake",
        items: [
          { name: "Advanced Computer Science Master's Degree - MSc", badge: "Placement Year" },
          { name: "MBA General", badge: "Placement Year" },
          { name: "MBA (Business Analytics)", badge: "Placement Year" },
          { name: "MBA (Finance)", badge: "Placement Year" },
          { name: "MBA (Health Sector Management)", badge: "Placement Year" },
          { name: "MBA (Human Resources)", badge: "Placement Year" },
          { name: "MBA (Marketing)", badge: "Placement Year" },
          { name: "MBA (Project Management)", badge: "Placement Year" },
          { name: "MBA (Sport Management)", badge: "Placement Year" },
          { name: "MBA (Strategic Management)", badge: "Placement Year" },
          { name: "MBA (Supply Chain and Logistics Management)", badge: "Placement Year" }
        ]
      }
    ],
    highlight: "Affordable Cardiff city living, £2,500 scholarship, and £1,000 full-fee discount.",
    keyPoints: [
      ["Interview Type", "Manual (2 chances)"],
      ["Academic Percentage", "55% for PG, 70% for UG within 3 years"],
      ["English Waiver", "60% in English CBSE/ICSE (except HR & PB)"],
      ["Gap Accepted", "5 years (2022 onwards)"],
      ["Intakes", "Jan / May / Sept"],
      ["Campus", "Cardiff"],
      ["PG Fees (After Interview)", "£14,100"],
      ["Scholarship", "£2,500"],
      ["Full Fee Discount", "£1,000 discount"],
      ["CAS Deposit", "50% of net fees"],
      ["IELTS / PTE", "IELTS: 6.0 / 5.5 | PTE: 59 / 59"]
    ]
  },
  {
    id: "uws",
    code: "UWS",
    featured: true,
    image: "assets/campus-historic.jpg",
    name: "University of the West of Scotland (UWS)",
    city: "London & Scotland",
    russell: false,
    levels: ["UG", "PG"],
    subjects: ["Business", "Engineering", "Health"],
    intakes: ["January", "May", "September"],
    tuitionGBP: 16275,
    feesLabel: "£16,275 (Lab: £18,900)",
    scholarship: "£2,000 – £4,000",
    initialDeposit: "No initial deposit",
    noInitialDeposit: true,
    casDeposit: "£9,750",
    gapAccepted: "2 yrs UG / up to 10 yrs PG (waiver)",
    maxGapPG: 10,
    maxGapUG: 2,
    minUG: 60,
    minPG: 55,
    interviewType: "Manual Google Meet (2nd chance if close)",
    ieltsWaiver: true,
    moiAccepted: false,
    hrPbWaiver: true,
    startDate: "—",
    englishScore: "UG & PG: IELTS 6.0 / 5.5 | PTE 59 / 59",
    entryNote: "UG 60%, PG 55%. Waiver: 70% English CBSE/ICSE. No initial deposit required.",
    courses: ["MSc Information Technology", "MSc Project Management", "MBA", "MSc Cyber Security"],
    highlight: "No initial deposit, London & Scotland campuses, and up to £4,000 scholarship.",
    keyPoints: [
      ["Interview Type", "Manual Google Meet (2nd chance offered if missing by a slight margin)"],
      ["Academic Percentage", "60% for UG, 55% for PG"],
      ["English Waiver", "70% in English CBSE/ICSE"],
      ["Gap Accepted", "UG: 2 years | PG: up to 10 years on waiver"],
      ["Intakes", "Jan / Sept / May"],
      ["Campuses", "London & Scotland"],
      ["Fees", "£16,275 (Lab course: £18,900)"],
      ["Scholarship", "£2,000 – £4,000"],
      ["Initial Deposit", "No initial deposit"],
      ["CAS Deposit", "£9,750"],
      ["IELTS / PTE", "UG & PG: IELTS 6.0 / 5.5 | PTE 59 / 59"],
      ["Course Start Date", "—"]
    ]
  },
  {
    id: "ucb",
    code: "UCB",
    featured: true,
    image: "assets/campus-redbrick.jpg",
    name: "University College Birmingham (UCB)",
    city: "Birmingham",
    russell: false,
    levels: ["UG", "PG"],
    subjects: ["Business", "Health", "Engineering"],
    intakes: ["February", "September"],
    tuitionGBP: 14000,
    feesLabel: "£14,000 PG (after scholarship)",
    scholarship: "£3,500",
    initialDeposit: "£1,000 (refundable)",
    noInitialDeposit: false,
    casDeposit: "70% of net fees",
    gapAccepted: "5 yrs (10 yrs with IELTS/PTE)",
    maxGapPG: 10,
    maxGapUG: 5,
    minUG: 55,
    minPG: 55,
    interviewType: "Manual Google Meet (1 chance*)",
    ieltsWaiver: true,
    moiAccepted: false,
    hrPbWaiver: false,
    startDate: "18 Feb 2027",
    englishScore: "IELTS 6.0 / 5.5 | PTE 59 / 59",
    entryNote: "55% in UG. Waiver: 65% English CBSE/ICSE (except HR & PB). Gap: 5 years (2022 onwards), or 10 years with IELTS 6.0/5.5 / PTE 59/59.",
    courses: ["MSc Business & Management", "MSc Finance & Accounting", "MSc Hospitality & Tourism", "MSc Health & Social Care"],
    highlight: "Birmingham city campus with £3,500 scholarship and 10-year gap option with IELTS/PTE.",
    keyPoints: [
      ["Interview Type", "Manual Google Meet — 1 chance (2nd possible if missing by slight margin)"],
      ["Academic Percentage", "55% in UG"],
      ["English Waiver", "65% in English CBSE/ICSE (except HR & PB)"],
      ["Gap Accepted", "5 years (2022 onwards); 10 years with IELTS 6.0/5.5 or PTE 59/59"],
      ["Intakes", "Feb / Sept"],
      ["Campus", "Birmingham"],
      ["PG Fees (After Scholarship)", "£14,000"],
      ["Scholarship", "£3,500"],
      ["Initial Deposit", "£1,000 (refundable)"],
      ["CAS Deposit", "70% of net fees"],
      ["IELTS / PTE", "IELTS: 6.0 / 5.5 | PTE: 59 / 59"],
      ["Course Start Date", "18 Feb 2027"]
    ]
  },

  // --- Additional UK Universities ---
  {
    id: "hertfordshire",
    featured: false,
    image: "assets/campus-city.jpg",
    name: "University of Hertfordshire",
    city: "Hatfield (Near London)",
    russell: false,
    levels: ["UG", "PG", "Foundation"],
    subjects: ["Business", "Engineering", "Health"],
    intakes: ["September", "January", "May"],
    tuitionGBP: 15900,
    feesLabel: "~£15,900/yr",
    ieltsWaiver: true,
    moiAccepted: false,
    noInitialDeposit: false,
    entryNote: "55–60% in Indian Bachelor's / 60% in 12th; IELTS 6.0–6.5 or waiver options.",
    courses: ["MSc Data Science & Analytics", "MSc International Business", "BEng Mechanical Engineering", "MSc Cyber Security"],
    highlight: "Popular for affordability and 25-minute train link to London."
  },
  {
    id: "coventry",
    featured: false,
    image: "assets/campus-london.jpg",
    name: "Coventry University",
    city: "Coventry, London (Dagenham) & Scarborough",
    russell: false,
    levels: ["UG", "PG", "Foundation"],
    subjects: ["Business", "Engineering", "Health", "Law"],
    intakes: ["September", "January", "May", "July"],
    tuitionGBP: 18600,
    feesLabel: "~£18,600/yr",
    ieltsWaiver: true,
    moiAccepted: false,
    noInitialDeposit: false,
    entryNote: "60%+ in Bachelor's / 60–65% in 12th; career-focused programs & waiver pathways.",
    courses: [
      "Professional Accounting BA",
      "Financial Management and Accounting BA",
      "Business Management and Leadership BA",
      "Cloud Computing BSc",
      "Applied Biosciences BSc",
      "Cloud Computing (Accelerated) BSc",
      "Tourism and Hospitality Management BA",
      "Electro-Mechanical Engineering BEng",
      "Early Childhood Development and Learning BA",
      "Marketing and Public Relations BA",
      "Law and Practice BA",
      "Applied Psychology BSc",
      "Cyber Security BSc",
      "Public Health and Community Studies BA",
      "Law and Practice LLB",
      "Computing Science BSc",
      "Health and Social Care BA",
      "Primary Education and Teaching Studies BA"
    ],
    programGroups: [
      {
        title: "CU Coventry",
        intakeLabel: "May & July Intake",
        items: [
          { name: "Professional Accounting BA" },
          { name: "Financial Management and Accounting BA" },
          { name: "Business Management and Leadership BA" },
          { name: "Cloud Computing BSc" },
          { name: "Applied Biosciences BSc" },
          { name: "Cloud Computing (Accelerated) BSc" },
          { name: "Tourism and Hospitality Management BA" },
          { name: "Electro-Mechanical Engineering BEng" },
          { name: "Early Childhood Development and Learning BA" },
          { name: "Marketing and Public Relations BA" },
          { name: "Law and Practice BA" }
        ]
      },
      {
        title: "CUG (Dagenham, London)",
        intakeLabel: "May 2026 Intake",
        items: [
          { name: "Applied Biosciences BSc" },
          { name: "Applied Psychology BSc" },
          { name: "Cyber Security BSc" },
          { name: "Public Health and Community Studies BA" },
          { name: "Law and Practice LLB" },
          { name: "Professional Accounting BA" },
          { name: "Electro-Mechanical Engineering BEng" },
          { name: "Business Management and Leadership BA" },
          { name: "Cloud Computing BSc" },
          { name: "Computing Science BSc" },
          { name: "Health and Social Care BA" },
          { name: "Primary Education and Teaching Studies BA" }
        ]
      },
      {
        title: "CU Scarborough",
        intakeLabel: "May & July Intake",
        items: [
          { name: "Electro-Mechanical Engineering BEng" },
          { name: "Public Health and Community Studies BA" },
          { name: "Health and Social Care BA" },
          { name: "Cyber Security BSc" },
          { name: "Law and Practice LLB" },
          { name: "Business Management and Leadership BA" },
          { name: "Primary Education and Teaching Studies BA" }
        ]
      }
    ],
    highlight: "Hands-on teaching, multiple intakes, and CU Coventry, London (Dagenham) & Scarborough campuses."
  },
  {
    id: "greenwich",
    featured: false,
    image: "assets/campus-historic.jpg",
    name: "University of Greenwich",
    city: "London",
    russell: false,
    levels: ["UG", "PG", "Foundation"],
    subjects: ["Business", "Engineering", "Health", "Law"],
    intakes: ["September", "January"],
    tuitionGBP: 17500,
    feesLabel: "~£17,500/yr",
    ieltsWaiver: true,
    moiAccepted: false,
    noInitialDeposit: false,
    entryNote: "55–60% in Bachelor's; IELTS waiver possible with 70%+ in Class 12 English.",
    courses: ["MSc Data Science", "MSc Construction Project Management", "MA International Business", "BSc Computer Science"],
    highlight: "Iconic London campus with competitive tuition fees."
  },
  {
    id: "birmingham",
    featured: false,
    image: "assets/campus-redbrick.jpg",
    name: "University of Birmingham",
    city: "Birmingham",
    russell: true,
    levels: ["UG", "PG"],
    subjects: ["Business", "Engineering", "Health", "Law"],
    intakes: ["September"],
    tuitionGBP: 26500,
    feesLabel: "~£26,500/yr",
    ieltsWaiver: false,
    moiAccepted: false,
    noInitialDeposit: false,
    entryNote: "60–75%+ in recognized Indian degree / 80%+ in 12th; IELTS 6.5–7.0 typically required.",
    courses: ["MSc Computer Science", "MSc International Business", "MSc Electrical Engineering", "LLM International Law"],
    highlight: "Top-tier Russell Group university with strong global reputation."
  },
  {
    id: "leeds",
    featured: false,
    image: "assets/campus-redbrick.jpg",
    name: "University of Leeds",
    city: "Leeds",
    russell: true,
    levels: ["UG", "PG"],
    subjects: ["Business", "Engineering", "Health", "Law"],
    intakes: ["September"],
    tuitionGBP: 27000,
    feesLabel: "~£27,000/yr",
    ieltsWaiver: false,
    moiAccepted: false,
    noInitialDeposit: false,
    entryNote: "60–70%+ in Indian Bachelor's; IELTS 6.5 (no band under 6.0).",
    courses: ["MSc Data Science & Analytics", "MSc Embedded Systems", "MSc Management", "MSc Public Health"],
    highlight: "Vibrant student city in northern England with lower living costs than London."
  },
  {
    id: "manchester",
    featured: false,
    image: "assets/campus-historic.jpg",
    name: "University of Manchester",
    city: "Manchester",
    russell: true,
    levels: ["UG", "PG"],
    subjects: ["Business", "Engineering", "Health", "Law"],
    intakes: ["September"],
    tuitionGBP: 31000,
    feesLabel: "~£31,000/yr",
    ieltsWaiver: false,
    moiAccepted: false,
    noInitialDeposit: false,
    entryNote: "Strong academic profile (typically 65–75%+); competitive selection.",
    courses: ["MSc Electrical Power Systems", "MSc Business Analytics", "MSc Artificial Intelligence", "MSc Biotechnology"],
    highlight: "World-renowned Russell Group university with a large Indian student community."
  },
  {
    id: "sheffield",
    featured: false,
    image: "assets/campus-city.jpg",
    name: "University of Sheffield",
    city: "Sheffield",
    russell: true,
    levels: ["UG", "PG"],
    subjects: ["Business", "Engineering", "Health", "Law"],
    intakes: ["September"],
    tuitionGBP: 25500,
    feesLabel: "~£25,500/yr",
    ieltsWaiver: false,
    moiAccepted: false,
    noInitialDeposit: false,
    entryNote: "60–65%+ in Indian Bachelor's / 75–80%+ in 12th; IELTS 6.5 overall typically required.",
    courses: ["MSc Control & Systems Engineering", "MSc Data Science", "MSc Finance", "BEng Electrical Engineering"],
    highlight: "Affordable major UK city paired with a top-ranked Engineering faculty."
  },
  {
    id: "aston",
    featured: false,
    image: "assets/campus-health.jpg",
    name: "Aston University",
    city: "Birmingham",
    russell: false,
    levels: ["UG", "PG"],
    subjects: ["Business", "Engineering", "Health"],
    intakes: ["September", "January"],
    tuitionGBP: 21500,
    feesLabel: "~£21,500/yr",
    ieltsWaiver: true,
    moiAccepted: false,
    noInitialDeposit: false,
    entryNote: "55–60% in Bachelor's; strong focus on placements and employability.",
    courses: ["MSc Supply Chain Management", "MSc Smart Electrical Networks", "MSc Business Analytics", "MSc Data Science"],
    highlight: "Central Birmingham campus known for industry links and career-ready degrees."
  }
];

const SHORTLIST_KEY = "sahilrana_uk_shortlist_v2";

const state = {
  search: "",
  level: "all",
  subject: "all",
  intake: "all",
  budget: "all",
  featuredOnly: false,
  moiOnly: false,
  noInitialOnly: false,
  russellOnly: false,
  waiverOnly: false,
  shortlist: loadShortlist()
};

function loadShortlist() {
  try {
    const saved = JSON.parse(localStorage.getItem(SHORTLIST_KEY) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function saveShortlist() {
  localStorage.setItem(SHORTLIST_KEY, JSON.stringify(state.shortlist));
}

function formatGBP(amount) {
  return `£${amount.toLocaleString("en-GB")}`;
}

function formatINRLakhs(gbp) {
  const lakhs = (gbp * GBP_TO_INR) / 100000;
  return `~₹${lakhs.toFixed(1)}L`;
}

function matchesBudget(tuition, budget) {
  if (budget === "low") return tuition < 16000;
  if (budget === "mid") return tuition >= 16000 && tuition <= 24000;
  if (budget === "high") return tuition > 24000;
  return true;
}

function getFilteredUniversities() {
  const q = state.search.trim().toLowerCase();
  return UNIVERSITIES.filter((u) => {
    if (state.level !== "all" && !u.levels.includes(state.level)) return false;
    if (state.subject !== "all" && !u.subjects.includes(state.subject)) return false;
    if (state.intake !== "all" && !u.intakes.includes(state.intake)) return false;
    if (!matchesBudget(u.tuitionGBP, state.budget)) return false;
    if (state.featuredOnly && !u.featured) return false;
    if (state.moiOnly && !u.moiAccepted) return false;
    if (state.noInitialOnly && !u.noInitialDeposit) return false;
    if (state.russellOnly && !u.russell) return false;
    if (state.waiverOnly && !u.ieltsWaiver) return false;

    if (q) {
      const programText = (u.programGroups || []).flatMap((g) => [
        g.title,
        g.intakeLabel || "",
        ...g.items.map((item) => item.name)
      ]);
      const haystack = [
        u.name,
        u.code || "",
        u.city,
        u.highlight,
        u.feesLabel || "",
        u.gapAccepted || "",
        u.interviewType || "",
        ...u.courses,
        ...u.subjects,
        ...programText
      ].join(" ").toLowerCase();
      if (!haystack.includes(q)) return false;
    }

    return true;
  });
}

// DOM refs
const featuredGrid = document.getElementById("featuredGrid");
const compareBody = document.getElementById("compareBody");
const uniGrid = document.getElementById("uniGrid");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");
const shortlistCount = document.getElementById("shortlistCount");
const drawerCount = document.getElementById("drawerCount");
const shortlistBody = document.getElementById("shortlistBody");

const searchInput = document.getElementById("searchInput");
const levelFilter = document.getElementById("levelFilter");
const subjectFilter = document.getElementById("subjectFilter");
const intakeFilter = document.getElementById("intakeFilter");
const budgetFilter = document.getElementById("budgetFilter");
const featuredOnly = document.getElementById("featuredOnly");
const moiOnly = document.getElementById("moiOnly");
const noInitialOnly = document.getElementById("noInitialOnly");
const russellOnly = document.getElementById("russellOnly");
const waiverOnly = document.getElementById("waiverOnly");

function getProgramCount(u) {
  if (!u.programGroups || u.programGroups.length === 0) return 0;
  return u.programGroups.reduce((sum, g) => sum + g.items.length, 0);
}

function renderFeatured() {
  const featured = UNIVERSITIES.filter((u) => u.featured);
  featuredGrid.innerHTML = featured.map((u) => {
    const saved = state.shortlist.includes(u.id);
    const img = u.image || "assets/campus-london.jpg";
    return `
      <article class="featured-card tilt-card">
        <div class="card-media">
          <img src="${img}" alt="3D campus view representing ${u.name}" loading="lazy">
          <div class="featured-top-row">
            <span class="uni-code">&#9733; ${u.code}</span>
            ${u.noInitialDeposit ? '<span class="mini-pill">No Initial Deposit</span>' : (u.moiAccepted ? '<span class="mini-pill">MOI Accepted</span>' : "")}
          </div>
          <div class="card-media-title">
            <h3>${u.name}</h3>
            <p class="uni-city">${u.city}</p>
          </div>
        </div>
        <div class="featured-body">
          <div class="featured-facts">
            <div>
              <span>Fees</span>
              <strong>${u.feesLabel}</strong>
            </div>
            <div>
              <span>Gap Accepted</span>
              <strong>${u.gapAccepted}</strong>
            </div>
            <div>
              <span>CAS Deposit</span>
              <strong>${u.casDeposit}</strong>
            </div>
            <div>
              <span>Start Date</span>
              <strong>${u.startDate}</strong>
            </div>
          </div>
          <p class="featured-subline"><strong>Interview:</strong> ${u.interviewType} &middot; <strong>Intakes:</strong> ${u.intakes.join("/")}</p>
          <div class="uni-actions">
            <button type="button" class="btn btn-outline btn-sm" data-details="${u.id}">Full Key Points</button>
            <button type="button" class="btn btn-sm ${saved ? "btn-saved" : "btn-primary"}" data-shortlist="${u.id}">
              ${saved ? "&#10003; Saved" : "+ Shortlist"}
            </button>
          </div>
        </div>
      </article>
    `;
  }).join("");
  attachTiltEffects();
}

function renderCompareTable() {
  const featured = UNIVERSITIES.filter((u) => u.featured);
  compareBody.innerHTML = featured.map((u) => `
    <tr>
      <td><button type="button" class="table-uni-btn" data-details="${u.id}">${u.name}</button></td>
      <td>${u.city}</td>
      <td><strong>${u.feesLabel}</strong><br><small style="color:#5a6577;">${formatINRLakhs(u.tuitionGBP)}</small></td>
      <td>${u.scholarship}</td>
      <td>${u.initialDeposit}</td>
      <td>${u.casDeposit}</td>
      <td>${u.gapAccepted}</td>
      <td>${u.interviewType}</td>
      <td>${u.startDate}</td>
    </tr>
  `).join("");
}

function renderUniversities() {
  const list = getFilteredUniversities();
  resultCount.textContent = `Showing ${list.length} ${list.length === 1 ? "university" : "universities"}`;

  if (list.length === 0) {
    uniGrid.innerHTML = "";
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");
  uniGrid.innerHTML = list.map((u) => {
    const saved = state.shortlist.includes(u.id);
    const img = u.image || "assets/campus-city.jpg";
    return `
      <article class="uni-card tilt-card ${u.featured ? "is-featured" : ""}">
        <div class="card-media">
          <img src="${img}" alt="3D campus view representing ${u.name}" loading="lazy">
          <div class="featured-top-row">
            ${u.featured ? '<span class="uni-code">&#9733; Partner</span>' : (u.russell ? '<span class="tag tag-russell">Russell Group</span>' : '<span class="tag">Modern UK</span>')}
            ${u.moiAccepted ? '<span class="mini-pill">MOI</span>' : (u.ieltsWaiver ? '<span class="mini-pill">Waiver*</span>' : "")}
          </div>
          <div class="card-media-title">
            <h3>${u.name}</h3>
            <p class="uni-city">${u.city}</p>
          </div>
        </div>
        <div class="uni-card-body">
          <div class="uni-meta">
            <div>
              <span>Fees / yr</span>
              <strong>${u.feesLabel || formatGBP(u.tuitionGBP)} (${formatINRLakhs(u.tuitionGBP)})</strong>
            </div>
            <div>
              <span>Intakes</span>
              <strong>${u.intakes.join(", ")}</strong>
            </div>
          </div>
          <p class="uni-courses">${u.highlight}</p>
          <div class="uni-actions">
            <button type="button" class="btn btn-outline btn-sm" data-details="${u.id}">View Details</button>
            <button type="button" class="btn btn-sm ${saved ? "btn-saved" : "btn-primary"}" data-shortlist="${u.id}">
              ${saved ? "&#10003; Shortlisted" : "+ Shortlist"}
            </button>
          </div>
        </div>
      </article>
    `;
  }).join("");
  attachTiltEffects();
}

function updateShortlistUI() {
  const count = state.shortlist.length;
  shortlistCount.textContent = count;
  drawerCount.textContent = count;

  if (count === 0) {
    shortlistBody.innerHTML = `<p class="card-muted">Your shortlist is empty. Click <strong>+ Shortlist</strong> on any university card to save it here.</p>`;
    return;
  }

  shortlistBody.innerHTML = state.shortlist.map((id) => {
    const u = UNIVERSITIES.find((item) => item.id === id);
    if (!u) return "";
    return `
      <div class="shortlist-item">
        <div>
          <h4>${u.name}</h4>
          <p>${u.city} &middot; ${u.feesLabel || formatGBP(u.tuitionGBP)}</p>
        </div>
        <button type="button" class="remove-btn" data-remove="${u.id}">Remove</button>
      </div>
    `;
  }).join("");
}

function toggleShortlist(id) {
  if (state.shortlist.includes(id)) {
    state.shortlist = state.shortlist.filter((item) => item !== id);
  } else {
    state.shortlist.push(id);
  }
  saveShortlist();
  updateShortlistUI();
  renderFeatured();
  renderUniversities();
}

function resetFilters() {
  state.search = "";
  state.level = "all";
  state.subject = "all";
  state.intake = "all";
  state.budget = "all";
  state.featuredOnly = false;
  state.moiOnly = false;
  state.noInitialOnly = false;
  state.russellOnly = false;
  state.waiverOnly = false;

  searchInput.value = "";
  levelFilter.value = "all";
  subjectFilter.value = "all";
  intakeFilter.value = "all";
  budgetFilter.value = "all";
  featuredOnly.checked = false;
  moiOnly.checked = false;
  noInitialOnly.checked = false;
  russellOnly.checked = false;
  waiverOnly.checked = false;

  renderUniversities();
}

// Modal
const uniModal = document.getElementById("uniModal");
const modalBody = document.getElementById("modalBody");
const modalCard = uniModal.querySelector(".modal-card");

function renderInlinePrograms(groups, catalogUrl) {
  const showGroupHeading = groups.length > 1 || (groups[0] && groups[0].intakeLabel);
  return `
    ${groups.map((group) => `
      <div class="inline-program-group">
        ${showGroupHeading ? `<p class="inline-program-heading"><strong>${group.title}${group.intakeLabel ? ` (${group.intakeLabel})` : ""}</strong></p>` : ""}
        <ol class="inline-program-list">
          ${group.items.map((item) => `
            <li>
              ${item.url
                ? `<a href="${item.url}" target="_blank" rel="noopener noreferrer">${item.name}</a>`
                : item.name}${item.badge ? ` <span class="inline-program-note">(${item.badge})</span>` : ""}
            </li>
          `).join("")}
        </ol>
      </div>
    `).join("")}
    ${catalogUrl ? `<p class="inline-catalog-wrap"><a href="${catalogUrl}" target="_blank" rel="noopener noreferrer">Official Course List &rarr;</a></p>` : ""}
  `;
}

function openModal(id, view = "profile") {
  const u = UNIVERSITIES.find((item) => item.id === id);
  if (!u) return;
  const saved = state.shortlist.includes(u.id);
  const hasPrograms = u.programGroups && u.programGroups.length > 0;
  const hasIneligible = u.ineligibleUniversities && u.ineligibleUniversities.length > 0;
  const progCount = getProgramCount(u);

  const profileContentHTML = u.keyPoints
    ? `
      <table class="key-points-table">
        <tbody>
          ${u.keyPoints.map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join("")}
          ${hasIneligible ? `<tr><th class="kp-warn-th">Not Accepted Universities</th><td class="kp-warn-td">${u.ineligibleUniversities.join(", ")}</td></tr>` : ""}
        </tbody>
      </table>
    `
    : `
      <div class="modal-grid">
        <div class="modal-stat">
          <span>Indicative Annual Tuition</span>
          <strong>${formatGBP(u.tuitionGBP)} (${formatINRLakhs(u.tuitionGBP)})</strong>
        </div>
        <div class="modal-stat">
          <span>Available Intakes</span>
          <strong>${u.intakes.join(", ")}</strong>
        </div>
        <div class="modal-stat">
          <span>Study Levels</span>
          <strong>${u.levels.join(", ")}</strong>
        </div>
        <div class="modal-stat">
          <span>Subject Areas</span>
          <strong>${u.subjects.join(", ")}</strong>
        </div>
      </div>
      <p style="font-size:0.9rem; margin-bottom:10px;"><strong>Typical Entry Criteria (India):</strong> ${u.entryNote}</p>
      <p style="font-size:0.9rem; margin-bottom:6px;"><strong>Popular Courses:</strong></p>
      <ul style="padding-left:18px; font-size:0.9rem; color:#475569; margin-bottom:18px;">
        ${u.courses.slice(0, 4).map((c) => `<li>${c}</li>`).join("")}
      </ul>
    `;

  const programsContentHTML = hasPrograms
    ? `
      <div class="modal-programs-toolbar">
        <button type="button" class="btn btn-outline btn-sm" id="modalBackBtn">&larr; Back to Profile</button>
        <span class="modal-programs-count">${progCount} Programs</span>
      </div>
      <div class="modal-programs-panel">
        ${renderInlinePrograms(u.programGroups, u.catalogUrl)}
      </div>
      ${hasIneligible ? `
        <table class="key-points-table" style="margin-top:12px;">
          <tbody>
            <tr><th class="kp-warn-th">Not Accepted Universities</th><td class="kp-warn-td">${u.ineligibleUniversities.join(", ")}</td></tr>
          </tbody>
        </table>
      ` : ""}
    `
    : profileContentHTML;

  const isProgramsView = view === "programs" && hasPrograms;
  const img = u.image || "assets/campus-london.jpg";
  modalBody.innerHTML = `
    <div class="modal-banner">
      <img src="${img}" alt="3D campus view for ${u.name}">
      <div class="modal-banner-info">
        <div class="card-tags" style="margin-bottom:6px;">
          ${u.featured ? '<span class="uni-code">&#9733; Sahil Rana Partner</span>' : ""}
          ${u.russell ? '<span class="tag tag-russell">Russell Group</span>' : (!u.featured ? '<span class="tag">Modern UK</span>' : "")}
          ${u.moiAccepted ? '<span class="mini-pill">MOI Accepted</span>' : ""}
          ${u.noInitialDeposit ? '<span class="mini-pill">No Initial Deposit</span>' : ""}
        </div>
        <h2 id="modalTitle">${u.name}</h2>
        <p class="uni-city">${u.city}</p>
      </div>
    </div>
    <p style="font-size:0.93rem; color:#334155;">${u.highlight}</p>
    ${isProgramsView ? programsContentHTML : profileContentHTML}
    <div class="modal-action-stack">
      ${hasPrograms && !isProgramsView ? `<button type="button" class="btn btn-outline btn-full" id="modalProgramsBtn">View Programs (${progCount})</button>` : ""}
      <button type="button" class="btn btn-full ${saved ? "btn-saved" : "btn-primary"}" id="modalShortlistBtn">
        ${saved ? "&#10003; Shortlisted (Click to Remove)" : "+ Add to Shortlist"}
      </button>
    </div>
  `;
  uniModal.classList.remove("hidden");
  if (modalCard) modalCard.scrollTop = 0;

  const programsBtn = document.getElementById("modalProgramsBtn");
  if (programsBtn) {
    programsBtn.addEventListener("click", () => openModal(u.id, "programs"));
  }
  const backBtn = document.getElementById("modalBackBtn");
  if (backBtn) {
    backBtn.addEventListener("click", () => openModal(u.id, "profile"));
  }
  document.getElementById("modalShortlistBtn").addEventListener("click", () => {
    toggleShortlist(u.id);
    openModal(u.id, isProgramsView ? "programs" : "profile");
  });
}

function closeModal() {
  uniModal.classList.add("hidden");
}

// Drawer
const shortlistDrawer = document.getElementById("shortlistDrawer");
function openDrawer() { shortlistDrawer.classList.remove("hidden"); }
function closeDrawer() { shortlistDrawer.classList.add("hidden"); }

// Events
searchInput.addEventListener("input", (e) => { state.search = e.target.value; renderUniversities(); });
levelFilter.addEventListener("change", (e) => { state.level = e.target.value; renderUniversities(); });
subjectFilter.addEventListener("change", (e) => { state.subject = e.target.value; renderUniversities(); });
intakeFilter.addEventListener("change", (e) => { state.intake = e.target.value; renderUniversities(); });
budgetFilter.addEventListener("change", (e) => { state.budget = e.target.value; renderUniversities(); });
featuredOnly.addEventListener("change", (e) => { state.featuredOnly = e.target.checked; renderUniversities(); });
moiOnly.addEventListener("change", (e) => { state.moiOnly = e.target.checked; renderUniversities(); });
noInitialOnly.addEventListener("change", (e) => { state.noInitialOnly = e.target.checked; renderUniversities(); });
russellOnly.addEventListener("change", (e) => { state.russellOnly = e.target.checked; renderUniversities(); });
waiverOnly.addEventListener("change", (e) => { state.waiverOnly = e.target.checked; renderUniversities(); });

document.getElementById("resetFiltersBtn").addEventListener("click", resetFilters);
document.getElementById("emptyResetBtn").addEventListener("click", resetFilters);

function handleCardClick(e) {
  const detailsBtn = e.target.closest("[data-details]");
  if (detailsBtn) {
    openModal(detailsBtn.dataset.details);
    return;
  }
  const shortlistBtn = e.target.closest("[data-shortlist]");
  if (shortlistBtn) {
    toggleShortlist(shortlistBtn.dataset.shortlist);
  }
}

featuredGrid.addEventListener("click", handleCardClick);
compareBody.addEventListener("click", handleCardClick);
uniGrid.addEventListener("click", handleCardClick);

shortlistBody.addEventListener("click", (e) => {
  const removeBtn = e.target.closest("[data-remove]");
  if (removeBtn) toggleShortlist(removeBtn.dataset.remove);
});

document.getElementById("closeModalBtn").addEventListener("click", closeModal);
uniModal.addEventListener("click", (e) => { if (e.target === uniModal) closeModal(); });

document.getElementById("openShortlistBtn").addEventListener("click", openDrawer);
document.getElementById("closeShortlistBtn").addEventListener("click", closeDrawer);
shortlistDrawer.addEventListener("click", (e) => { if (e.target === shortlistDrawer) closeDrawer(); });

document.getElementById("clearShortlistBtn").addEventListener("click", () => {
  state.shortlist = [];
  saveShortlist();
  updateShortlistUI();
  renderFeatured();
  renderUniversities();
});

document.getElementById("sendShortlistBtn").addEventListener("click", () => {
  const names = state.shortlist
    .map((id) => UNIVERSITIES.find((u) => u.id === id)?.name)
    .filter(Boolean);
  if (names.length > 0) {
    document.getElementById("stuShortlist").value = `Shortlisted universities: ${names.join(", ")}`;
  }
  closeDrawer();
  document.getElementById("counseling").scrollIntoView({ behavior: "smooth" });
});

// Quick Match Form
document.getElementById("quickMatchForm").addEventListener("submit", (e) => {
  e.preventDefault();
  state.level = document.getElementById("quickLevel").value;
  state.subject = document.getElementById("quickSubject").value;
  state.budget = document.getElementById("quickBudget").value;
  levelFilter.value = state.level;
  subjectFilter.value = state.subject;
  budgetFilter.value = state.budget;
  renderUniversities();
  document.getElementById("finder").scrollIntoView({ behavior: "smooth" });
});

// Partner Eligibility Checker
document.getElementById("eligibilityForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const level = document.getElementById("eligQual").value;
  const pct = Number(document.getElementById("eligPercent").value);
  const gap = Number(document.getElementById("eligGap").value);
  const board = document.getElementById("eligBoard").value;
  const resultBox = document.getElementById("eligResult");

  if (!pct || pct < 35 || pct > 100 || Number.isNaN(gap) || gap < 0) {
    resultBox.innerHTML = `<p style="color:#b91c1c;">Please enter a valid academic percentage (35–100) and gap years (0 or more).</p>`;
    return;
  }

  const partners = UNIVERSITIES.filter((u) => u.featured);
  const matches = partners.filter((u) => {
    const minPct = level === "UG" ? u.minUG : u.minPG;
    const maxGap = level === "UG" ? u.maxGapUG : u.maxGapPG;
    return pct >= minPct && gap <= maxGap;
  });

  if (matches.length === 0) {
    resultBox.innerHTML = `
      <h3>No direct partner match for ${pct}% with a ${gap}-year gap (${level}).</h3>
      <p style="font-size:0.9rem; color:#475569;">Book a quick profile review—Foundation pathways, work-experience waivers, or alternative intakes may still apply.</p>
    `;
    return;
  }

  const boardNote = board === "hr_pb"
    ? " For HR/PB boards, most direct English waivers are excluded—IELTS/PTE (or ARU's EA Test) is typically needed."
    : (board === "other_state" ? " Check each university's state-board English waiver rule (e.g., ARU requires EA Test; RCL excludes UP/UK/RAJ/HR/PB)." : " CBSE/CISCE English waiver rules are supported across most matches above (check min % per university).");

  resultBox.innerHTML = `
    <h3>${matches.length} Matching Partner ${matches.length === 1 ? "University" : "Universities"} (${level}, ${pct}%, ${gap} yr gap)</h3>
    <p style="font-size:0.88rem; color:#475569;">${boardNote}</p>
    <div class="match-list">
      ${matches.map((u) => `
        <div class="match-chip">
          <strong>${u.code} &mdash; ${u.feesLabel}</strong>
          <small>Gap: ${u.gapAccepted} &middot; ${u.interviewType}</small>
        </div>
      `).join("")}
    </div>
  `;
});

// Counseling Inquiry Form
document.getElementById("inquiryForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("stuName").value.trim();
  const phone = document.getElementById("stuPhone").value.trim();
  const email = document.getElementById("stuEmail").value.trim();
  const status = document.getElementById("formStatus");

  if (!name || !phone || !email) {
    status.className = "form-note error";
    status.textContent = "Please fill in your name, phone/WhatsApp number, and email address.";
    return;
  }

  status.className = "form-note success";
  status.textContent = `Thanks, ${name}! Your UK counseling inquiry is ready. Connect this form to Formspree, Google Sheets, or WhatsApp to receive live student leads.`;
  e.target.reset();
});

// Mobile menu
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const navLinks = document.getElementById("navLinks");
mobileMenuBtn.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
});
navLinks.addEventListener("click", () => {
  navLinks.classList.remove("open");
  mobileMenuBtn.setAttribute("aria-expanded", "false");
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal();
    closeDrawer();
  }
});

// Subtle 3D tilt hover effect (desktop pointers only)
function attachTiltEffects() {
  if (window.matchMedia("(hover: none)").matches) return;
  document.querySelectorAll(".tilt-card").forEach((card) => {
    if (card.dataset.tiltBound) return;
    card.dataset.tiltBound = "1";
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(1000px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-4px)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

// Init
document.getElementById("currentYear").textContent = new Date().getFullYear();
updateShortlistUI();
renderFeatured();
renderCompareTable();
renderUniversities();
attachTiltEffects();
