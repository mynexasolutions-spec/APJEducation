export type ExamSlug =
  | "upsc-cse" | "neet-ug" | "jee-main" | "ssc-cgl" | "ibps-po" | "rrb-ntpc" | "nda" | "ctet";

export interface Exam {
  slug: ExamSlug;
  short: string;
  name: string;
  nameHi: string;
  field: string;
  body: string;
  image: string;
  imageAlt: string;
  officialUrl: string;
  /** Page on the official site where real past papers or answer keys are found. */
  officialPapersUrl: string;
  about: string;
  eligibility: string;
  stages: { name: string; detail: string }[];
  subjects: string[];
}

export const exams: Exam[] = [
  {
    slug: "upsc-cse",
    short: "UPSC CSE (IAS)",
    name: "UPSC Civil Services Examination",
    nameHi: "यूपीएससी सिविल सेवा परीक्षा",
    field: "Civil services",
    body: "Union Public Service Commission",
    image: "/images/upsc.jpg",
    imageAlt: "A young officer walking along a sandstone office arcade",
    officialUrl: "https://www.upsc.gov.in/",
    officialPapersUrl: "https://www.upsc.gov.in/exam-documents/question-papers/",
    about: "Selects officers for the IAS, IPS, IFS and other central services. It is held once a year in three stages.",
    eligibility: "A graduate degree in any subject. The general age limit is 21 to 32 years, with relaxation for reserved categories.",
    stages: [
      { name: "Preliminary", detail: "Two objective papers of 200 marks each. CSAT is qualifying at 33%." },
      { name: "Main", detail: "Nine written papers. Seven of them count towards merit, for 1,750 marks." },
      { name: "Interview", detail: "Personality test of 275 marks." },
    ],
    subjects: ["History", "Geography", "Polity", "Economy", "Environment", "Science and technology", "Current affairs", "CSAT"],
  },
  {
    slug: "neet-ug",
    short: "NEET UG",
    name: "National Eligibility cum Entrance Test (UG)",
    nameHi: "राष्ट्रीय पात्रता सह प्रवेश परीक्षा",
    field: "Medical",
    body: "National Testing Agency",
    image: "/images/neet.jpg",
    imageAlt: "A medical aspirant using a microscope in a laboratory",
    officialUrl: "https://neet.nta.nic.in/",
    officialPapersUrl: "https://neet.nta.nic.in/",
    about: "The single entrance test for MBBS, BDS and several other undergraduate medical courses across India.",
    eligibility: "Class 12 with Physics, Chemistry, Biology or Biotechnology, and English. The minimum age is 17 years.",
    stages: [
      { name: "Single paper", detail: "180 questions for 720 marks in 3 hours: Physics 45, Chemistry 45, Biology 90." },
      { name: "Marking", detail: "+4 for a correct answer and −1 for a wrong answer." },
    ],
    subjects: ["Physics", "Chemistry", "Botany", "Zoology"],
  },
  {
    slug: "jee-main",
    short: "JEE Main",
    name: "Joint Entrance Examination (Main)",
    nameHi: "संयुक्त प्रवेश परीक्षा (मुख्य)",
    field: "Engineering",
    body: "National Testing Agency",
    image: "/images/jee.jpg",
    imageAlt: "An engineering aspirant building a small robot arm",
    officialUrl: "https://jeemain.nta.nic.in/",
    officialPapersUrl: "https://jeemain.nta.nic.in/",
    about: "Used for admission to NITs, IIITs and other institutes, and as the qualifying stage for JEE Advanced. It is held in two sessions.",
    eligibility: "Class 12 passed or appearing, with Physics and Mathematics for B.E. and B.Tech.",
    stages: [
      { name: "Paper 1 (B.E./B.Tech.)", detail: "75 questions for 300 marks in 3 hours: Mathematics, Physics and Chemistry." },
      { name: "Paper 2", detail: "Separate paper for B.Arch. and B.Planning." },
    ],
    subjects: ["Mathematics", "Physics", "Chemistry"],
  },
  {
    slug: "ssc-cgl",
    short: "SSC CGL",
    name: "SSC Combined Graduate Level Examination",
    nameHi: "एसएससी संयुक्त स्नातक स्तरीय परीक्षा",
    field: "Central government jobs",
    body: "Staff Selection Commission",
    image: "/images/ssc.jpg",
    imageAlt: "A young professional working with files at an office desk",
    officialUrl: "https://ssc.gov.in/",
    officialPapersUrl: "https://ssc.gov.in/",
    about: "Recruits graduates for Group B and Group C posts in central ministries and departments.",
    eligibility: "A graduate degree in any subject. Some posts have extra conditions, and age limits differ by post.",
    stages: [
      { name: "Tier I", detail: "100 objective questions for 200 marks in 60 minutes." },
      { name: "Tier II", detail: "Computer-based papers. The final merit list is based on this tier." },
    ],
    subjects: ["Reasoning", "General awareness", "Quantitative aptitude", "English"],
  },
  {
    slug: "ibps-po",
    short: "IBPS PO",
    name: "IBPS Probationary Officer Examination",
    nameHi: "आईबीपीएस परिवीक्षाधीन अधिकारी परीक्षा",
    field: "Banking",
    body: "Institute of Banking Personnel Selection",
    image: "/images/ibps.jpg",
    imageAlt: "A bank officer helping a customer at a counter",
    officialUrl: "https://www.ibps.in/",
    officialPapersUrl: "https://www.ibps.in/",
    about: "Common recruitment for Probationary Officers in participating public sector banks.",
    eligibility: "A graduate degree in any subject. The general age limit is 20 to 30 years, with relaxation for reserved categories.",
    stages: [
      { name: "Preliminary", detail: "100 objective questions in 60 minutes: English, quantitative aptitude and reasoning." },
      { name: "Main", detail: "Objective papers and a descriptive English paper." },
      { name: "Interview", detail: "Held for candidates who clear the main exam." },
    ],
    subjects: ["Reasoning", "Quantitative aptitude", "English", "Banking and economy", "Data analysis"],
  },
  {
    slug: "rrb-ntpc",
    short: "RRB NTPC",
    name: "RRB Non-Technical Popular Categories",
    nameHi: "आरआरबी गैर-तकनीकी लोकप्रिय श्रेणी परीक्षा",
    field: "Railways",
    body: "Railway Recruitment Boards",
    image: "/images/rrb.jpg",
    imageAlt: "A train standing at an Indian railway platform in the morning",
    officialUrl: "https://www.rrbapply.gov.in/",
    officialPapersUrl: "https://www.rrbapply.gov.in/",
    about: "Recruits station masters, goods train managers, clerks and other non-technical railway staff.",
    eligibility: "Class 12 or a graduate degree, depending on the post. Age limits are given in each notification.",
    stages: [
      { name: "CBT 1", detail: "100 objective questions in 90 minutes." },
      { name: "CBT 2", detail: "120 objective questions in 90 minutes." },
      { name: "Skill or aptitude test", detail: "For some posts, followed by document and medical checks." },
    ],
    subjects: ["Mathematics", "Reasoning", "General awareness", "General science"],
  },
  {
    slug: "nda",
    short: "NDA & NA",
    name: "National Defence Academy and Naval Academy Examination",
    nameHi: "राष्ट्रीय रक्षा अकादमी परीक्षा",
    field: "Defence",
    body: "Union Public Service Commission",
    image: "/images/nda.jpg",
    imageAlt: "Cadets running on a training ground at sunrise",
    officialUrl: "https://www.upsc.gov.in/",
    officialPapersUrl: "https://www.upsc.gov.in/exam-documents/question-papers/",
    about: "Entry to the Army, Navy and Air Force wings after school. UPSC holds it twice a year.",
    eligibility: "Unmarried candidates who have passed or are appearing in class 12. Air Force and Navy entries need Physics, Chemistry and Mathematics.",
    stages: [
      { name: "Written exam", detail: "Mathematics (300 marks) and General Ability Test (600 marks)." },
      { name: "SSB interview", detail: "Intelligence and personality test of 900 marks." },
    ],
    subjects: ["Mathematics", "English", "Physics", "Chemistry", "General science", "History", "Geography"],
  },
  {
    slug: "ctet",
    short: "CTET",
    name: "Central Teacher Eligibility Test",
    nameHi: "केंद्रीय शिक्षक पात्रता परीक्षा",
    field: "Teaching",
    body: "Central Board of Secondary Education",
    image: "/images/ctet.jpg",
    imageAlt: "A teacher with primary school children in a classroom",
    officialUrl: "https://ctet.nic.in/",
    officialPapersUrl: "https://ctet.nic.in/",
    about: "Eligibility test for teachers of classes I to VIII in central government schools. Many other schools accept it too.",
    eligibility: "Depends on the level: a recognised teacher education course along with class 12 or graduation.",
    stages: [
      { name: "Paper I", detail: "For classes I to V: 150 questions in 2 hours 30 minutes." },
      { name: "Paper II", detail: "For classes VI to VIII: 150 questions in 2 hours 30 minutes." },
      { name: "Marking", detail: "One mark for each question, with no negative marking." },
    ],
    subjects: ["Child development and pedagogy", "Language I and II", "Mathematics", "Environmental studies", "Science", "Social studies"],
  },
];

export const examBySlug = (slug: string) => exams.find((e) => e.slug === slug);
export const examShort = (slug: string) => examBySlug(slug)?.short ?? slug;
