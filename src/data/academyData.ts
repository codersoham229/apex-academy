export type CourseId = "iit-jee" | "neet-ug" | "mht-cet" | "science-11-12";

export interface CourseItem {
  id: CourseId;
  title: string;
  badge: string;
  targetStandards: string;
  shortDescription: string;
  subjects: string[];
  keyFocus: string[];
  image: string;
  imageAlt: string;
  scheduleSummary: string;
  curriculumPoints: string[];
}

export interface WhyApexItem {
  id: string;
  title: string;
  description: string;
  iconName:
    | "GraduationCap"
    | "Users"
    | "FileCheck2"
    | "ClipboardList"
    | "MessageCircleQuestion"
    | "BookMarked";
}

export interface ApproachStep {
  step: string;
  title: string;
  description: string;
}

export interface AchieverSlot {
  id: string;
  track: string;
  standardLabel: string;
  studentLabel: string;
  highlightNote: string;
}

export interface FacultyProfile {
  id: string;
  name: string;
  sampleLabel: string;
  subject: string;
  batchFocus: string;
  bio: string;
  image: string;
  imageAlt: string;
  imageClassName?: string;
}

export interface DemoTestimonial {
  id: string;
  quote: string;
  speaker: string;
  stream: string;
}

export interface StudyResourceItem {
  id: string;
  category: string;
  title: string;
  stream: string;
  description: string;
  sampleTopics: string[];
  actionLabel: string;
}

export interface AnnouncementItem {
  id: string;
  dateLabel: string;
  title: string;
  tag: string;
}

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Courses", href: "#courses" },
  { label: "Results", href: "#results" },
  { label: "Faculty", href: "#faculty" },
  { label: "Study Resources", href: "#resources" },
  { label: "Contact", href: "#contact" },
] as const;

export const HERO_STRIP_STREAMS = [
  {
    code: "JEE",
    title: "JEE Preparation",
    subtitle: "JEE Main & Advanced · Std. XI–XII",
  },
  {
    code: "NEET",
    title: "NEET Preparation",
    subtitle: "NEET-UG Medical · PCB",
  },
  {
    code: "CET",
    title: "MHT-CET Preparation",
    subtitle: "PCM & PCB · State Entrance",
  },
  {
    code: "XI–XII",
    title: "XI–XII Science",
    subtitle: "Maharashtra HSC & CBSE Boards",
  },
] as const;

export const COURSES: CourseItem[] = [
  {
    id: "iit-jee",
    title: "IIT-JEE",
    badge: "JEE Main & JEE Advanced",
    targetStandards: "Std. XI, Std. XII & Repeater Batches",
    shortDescription:
      "Structured classroom coaching building deep analytical fluency for JEE Main and JEE Advanced alongside strong Std. XI–XII board fundamentals.",
    subjects: ["Physics", "Chemistry", "Mathematics"],
    keyFocus: [
      "JEE Main & JEE Advanced problem-solving tracks",
      "Concept-first lectures in Physics, Chemistry, Mathematics",
      "Graded Daily Practice Problems & CBT-style mock tests",
    ],
    image: "/images/course-jee.jpg",
    imageAlt: "Professor writing Physics and Mathematics derivations on classroom blackboard",
    scheduleSummary: "2-Year (Std. XI–XII) & 1-Year Programmes · Weekly Tests",
    curriculumPoints: [
      "Complete Physics, Chemistry, and Mathematics coverage aligned with NTA JEE Main & Advanced",
      "Topic-wise conceptual modules followed by multi-concept numerical workshops",
      "Regular part-syllabus and full-syllabus simulated tests with detailed mentor review",
    ],
  },
  {
    id: "neet-ug",
    title: "NEET-UG",
    badge: "Medical Entrance Coaching",
    targetStandards: "Std. XI, Std. XII & Repeater Batches",
    shortDescription:
      "Focused medical entrance training anchored in thorough NCERT mastery, high-accuracy Physics numericals, and disciplined revision cycles.",
    subjects: ["Physics", "Chemistry", "Biology"],
    keyFocus: [
      "Line-by-line NCERT Biology & Chemistry depth",
      "Applied Physics numerical drills for speed and accuracy",
      "Cumulative revision tests & OMR exam practice",
    ],
    image: "/images/course-neet.jpg",
    imageAlt: "Science laboratory glassware representing NEET-UG Biology and Chemistry preparation",
    scheduleSummary: "2-Year (Std. XI–XII) & 1-Year Programmes · NCERT Drills",
    curriculumPoints: [
      "Structured Botany, Zoology, Organic/Inorganic/Physical Chemistry, and Physics modules",
      "Assertion-reason, statement-based, and diagram-focused MCQ practice banks",
      "Frequent cumulative assessments designed around the latest NEET-UG pattern",
    ],
  },
  {
    id: "mht-cet",
    title: "MHT-CET",
    badge: "PCM & PCB Preparation",
    targetStandards: "Std. XI–XII & Dedicated CET Batches",
    shortDescription:
      "Targeted Maharashtra State Common Entrance Test preparation engineered for speed, formula recall, and state-board textbook mastery.",
    subjects: ["Physics", "Chemistry", "Mathematics / Biology"],
    keyFocus: [
      "Dedicated PCM and PCB preparation tracks",
      "Maharashtra CET-focused speed and accuracy practice",
      "HSC State Board textbook + MCQ alignment",
    ],
    image: "/images/course-cet.jpg",
    imageAlt: "Indian students solving MHT-CET practice sheets together in classroom",
    scheduleSummary: "Regular & Crash Batches · Full-Length CET Mock Series",
    curriculumPoints: [
      "Complete Std. XI & XII Maharashtra State Board syllabus coverage for MHT-CET",
      "Time-bound MCQ practice modules focused on zero-negative-marking speed strategies",
      "Weekly topic tests and full-length computer-based MHT-CET mock examinations",
    ],
  },
  {
    id: "science-11-12",
    title: "Class XI–XII Science",
    badge: "Maharashtra HSC & CBSE",
    targetStandards: "Std. XI & Std. XII Board Batches",
    shortDescription:
      "Disciplined junior-college science coaching focused on strong conceptual foundations, derivation clarity, and high-scoring board answer presentation.",
    subjects: ["Physics", "Chemistry", "Mathematics", "Biology"],
    keyFocus: [
      "Maharashtra HSC Board preparation",
      "CBSE Class XI–XII Board preparation",
      "Concept building and board exam answer-writing practice",
    ],
    image: "/images/course-boards.jpg",
    imageAlt: "Indian Std. XI and XII Science students studying together with textbooks",
    scheduleSummary: "Academic Year Classroom Batches · Board Prelim Series",
    curriculumPoints: [
      "Separate syllabus pacing aligned with Maharashtra HSC and CBSE board calendars",
      "Thorough derivations, diagram labelling, numericals, and practical journal support",
      "Chapter tests and full prelim examinations with step-marking feedback",
    ],
  },
];

export const WHY_APEX_ITEMS: WhyApexItem[] = [
  {
    id: "faculty",
    title: "Experienced Teaching Faculty",
    description:
      "Dedicated subject mentors who explain core concepts clearly from first principles before introducing exam shortcuts.",
    iconName: "GraduationCap",
  },
  {
    id: "attention",
    title: "Personal Attention",
    description:
      "Manageable batch sizes so teachers know each student's progress and guide parents with regular feedback.",
    iconName: "Users",
  },
  {
    id: "chapter-tests",
    title: "Regular Chapter Tests",
    description:
      "Short topic-level assessments after every completed chapter to check conceptual retention early.",
    iconName: "FileCheck2",
  },
  {
    id: "mock-exams",
    title: "Weekly Mock Examinations",
    description:
      "Exam-pattern timed tests for JEE, NEET-UG, MHT-CET, and HSC/CBSE Boards to build stamina and accuracy.",
    iconName: "ClipboardList",
  },
  {
    id: "doubts",
    title: "Doubt-Solving Sessions",
    description:
      "Scheduled one-on-one and small-group doubt counters so no numerical or theory gap carries forward.",
    iconName: "MessageCircleQuestion",
  },
  {
    id: "material",
    title: "Structured Study Material",
    description:
      "Printed topic booklets, formula compendiums, and graded practice sheets curated for Indian exam patterns.",
    iconName: "BookMarked",
  },
];

export const ACADEMIC_APPROACH_STEPS: ApproachStep[] = [
  {
    step: "01",
    title: "Concept Teaching",
    description:
      "Classroom lectures build foundational theory clearly from Std. XI–XII basics.",
  },
  {
    step: "02",
    title: "Guided Problem Solving",
    description:
      "Teachers walk through solved examples to model structured thinking.",
  },
  {
    step: "03",
    title: "Practice Assignments",
    description:
      "Students solve graded daily practice sheets at home to reinforce speed.",
  },
  {
    step: "04",
    title: "Regular Tests",
    description:
      "Chapter tests and weekly mock examinations simulate real exam pressure.",
  },
  {
    step: "05",
    title: "Performance Analysis",
    description:
      "Detailed test reviews pinpoint weak topics, careless errors, and pacing gaps.",
  },
  {
    step: "06",
    title: "Revision & Doubt Solving",
    description:
      "Dedicated doubt clinics and revision cycles lock in confidence before exams.",
  },
];

export const ACADEMIC_STANDARDS = [
  {
    label: "Exam Tracks",
    value: "IIT-JEE · NEET-UG · MHT-CET · HSC/CBSE",
    note: "Aligned syllabus planners for Std. XI & Std. XII",
  },
  {
    label: "Testing Rhythm",
    value: "Chapter Tests + Weekly Mocks",
    note: "Consistent evaluation with parent progress reports",
  },
  {
    label: "Result Transparency",
    value: "Verified Outcomes Only",
    note: "Official cohort ranks are published only after verification",
  },
] as const;

export const ILLUSTRATIVE_ACHIEVERS: AchieverSlot[] = [
  {
    id: "ach-1",
    track: "IIT-JEE Track",
    standardLabel: "Std. XII + JEE Main / Advanced",
    studentLabel: "Illustrative Achiever Profile",
    highlightNote: "Sample showcase slot reserved for verified JEE rank & percentile details.",
  },
  {
    id: "ach-2",
    track: "NEET-UG Track",
    standardLabel: "Std. XII + Medical Entrance",
    studentLabel: "Illustrative Achiever Profile",
    highlightNote: "Sample showcase slot reserved for verified NEET-UG score & admission outcome.",
  },
  {
    id: "ach-3",
    track: "MHT-CET Track",
    standardLabel: "PCM / PCB State Entrance",
    studentLabel: "Illustrative Achiever Profile",
    highlightNote: "Sample showcase slot reserved for verified MHT-CET percentile outcome.",
  },
  {
    id: "ach-4",
    track: "Std. XII Science Boards",
    standardLabel: "Maharashtra HSC / CBSE",
    studentLabel: "Illustrative Achiever Profile",
    highlightNote: "Sample showcase slot reserved for verified Board aggregate & subject honours.",
  },
];

export const FACULTY_PROFILES: FacultyProfile[] = [
  {
    id: "fac-1",
    name: "Prof. Rajesh Kulkarni",
    sampleLabel: "Editable Sample Profile",
    subject: "Physics",
    batchFocus: "IIT-JEE & MHT-CET",
    bio: "Sample faculty introduction highlighting concept-driven mechanics, optics, and electromagnetism lectures with clear visual derivations.",
    image: "/images/faculty-1.jpg",
    imageAlt: "Sample portrait of Physics faculty member",
    imageClassName: "object-[50%_72%]",
  },
  {
    id: "fac-2",
    name: "Prof. Sneha Deshpande",
    sampleLabel: "Editable Sample Profile",
    subject: "Chemistry",
    batchFocus: "NEET-UG & JEE Main",
    bio: "Sample faculty introduction focused on Physical, Organic, and Inorganic Chemistry mechanisms alongside thorough NCERT line-by-line coverage.",
    image: "/images/faculty-2.jpg",
    imageAlt: "Sample portrait of Chemistry faculty member",
  },
  {
    id: "fac-3",
    name: "Prof. Arvind Nair",
    sampleLabel: "Editable Sample Profile",
    subject: "Mathematics",
    batchFocus: "IIT-JEE, MHT-CET & Std. XI–XII",
    bio: "Sample faculty introduction centred on structured calculus, algebra, and coordinate geometry problem-solving drills for competitive exams.",
    image: "/images/faculty-3.jpg",
    imageAlt: "Sample portrait of Mathematics faculty member",
  },
  {
    id: "fac-4",
    name: "Prof. Kavita Joshi",
    sampleLabel: "Editable Sample Profile",
    subject: "Biology",
    batchFocus: "NEET-UG & Std. XI–XII Science",
    bio: "Sample faculty introduction showcasing NCERT Botany and Zoology diagram mastery, assertion-reason practice, and systematic board revision.",
    image: "/images/faculty-4.jpg",
    imageAlt: "Sample portrait of Biology faculty member",
  },
];

export const DEMO_TESTIMONIALS: DemoTestimonial[] = [
  {
    id: "t-1",
    quote:
      "“Sample demo testimonial: Regular chapter tests and post-lecture doubt counters helped me strengthen Mechanics and Calculus steadily alongside my Std. XII HSC boards.”",
    speaker: "Aarav M. — Sample JEE & HSC Student",
    stream: "Illustrative Demo Content",
  },
  {
    id: "t-2",
    quote:
      "“Sample demo testimonial: As parents, having clear weekly test feedback and accessible teachers made a real difference in keeping our daughter calm and consistent for NEET.”",
    speaker: "Mrs. Deshmukh — Sample Parent Feedback",
    stream: "Illustrative Demo Content",
  },
  {
    id: "t-3",
    quote:
      "“Sample demo testimonial: The MHT-CET timed MCQ sessions taught me how to manage speed across Physics and Chemistry without sacrificing accuracy.”",
    speaker: "Rohan S. — Sample MHT-CET Student",
    stream: "Illustrative Demo Content",
  },
];

export const STUDY_RESOURCES: StudyResourceItem[] = [
  {
    id: "res-material",
    category: "Study Material",
    title: "Std. XI–XII Formula & Concept Compendiums",
    stream: "JEE · NEET · MHT-CET · Boards",
    description:
      "Concise chapter-wise summaries covering key derivations, chemical reactions, and NCERT diagrams.",
    sampleTopics: [
      "Sample Sheet: Rotational Dynamics & Electrochemistry Key Formulas",
      "Sample Notes: HSC & CBSE Std. XII Important Derivations Checklist",
      "Sample Guide: NCERT Biology High-Yield Diagrams & Tables",
    ],
    actionLabel: "Preview Sample Index",
  },
  {
    id: "res-practice",
    category: "Practice Questions",
    title: "Topic-Wise Daily Practice Problems (DPPs)",
    stream: "PCM & PCB Tracks",
    description:
      "Graded problem sets moving systematically from board-level numericals to JEE & MHT-CET MCQs.",
    sampleTopics: [
      "Sample Set: Laws of Motion & Current Electricity (Level 1 to Level 3)",
      "Sample Set: Organic Reaction Mechanisms Practice Sheet",
      "Sample Set: MHT-CET 90-Minute Speed Drill (PCM / PCB)",
    ],
    actionLabel: "View Sample Sets",
  },
  {
    id: "res-papers",
    category: "Sample Papers",
    title: "Previous Pattern & Mock Test Papers",
    stream: "NTA & State Cell Format",
    description:
      "Structured sample test papers modelled on JEE Main, NEET-UG, MHT-CET, and Std. XII Board blueprints.",
    sampleTopics: [
      "Sample Blueprint: JEE Main 300-Mark Mock Pattern",
      "Sample Blueprint: NEET-UG 720-Mark OMR Practice Paper",
      "Sample Blueprint: Maharashtra HSC Std. XII Prelim Paper Format",
    ],
    actionLabel: "Inspect Paper Formats",
  },
  {
    id: "res-tips",
    category: "Exam Preparation Tips",
    title: "Study Planners & Error-Log Strategy",
    stream: "Student Mentorship Guide",
    description:
      "Practical routines for balancing junior college lectures with competitive exam test preparation.",
    sampleTopics: [
      "How to maintain a Mistake Notebook after every weekly mock test",
      "Balancing Maharashtra HSC / CBSE Prelims with JEE Main January attempt",
      "30-Day NCERT Revision Rhythm for NEET-UG Aspirants",
    ],
    actionLabel: "Read Preparation Tips",
  },
];

export const ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    id: "ann-1",
    dateLabel: "Sample Notice · Academic Year 2026–27",
    title: "Std. XI Integrated & Evening Batch Admissions Open (Demo Schedule)",
    tag: "Admissions",
  },
  {
    id: "ann-2",
    dateLabel: "Sample Notice · Testing Cell",
    title: "MHT-CET (PCM & PCB) Weekend Mock Test Series Registration (Illustrative)",
    tag: "Test Series",
  },
  {
    id: "ann-3",
    dateLabel: "Sample Notice · Student Support",
    title: "Free 1-on-1 Stream & Exam Counselling Sessions for Std. X–XII Students",
    tag: "Counselling",
  },
];

export const CONTACT_INFO = {
  instituteName: "APEX ACADEMY",
  tagline: "Learn with Clarity. Achieve with Confidence.",
  centreLabel: "Fictional Mumbai Demo Centre",
  addressLines: [
    "3rd Floor, Vidya Bhavan Academic Wing (Fictional Demo Building)",
    "Near Railway Station Road, Dadar West, Mumbai — 400028, Maharashtra",
  ],
  phoneDisplay: "+91 98200 00000 (Replaceable Demo Number)",
  phoneHref: "tel:+919820000000",
  whatsappNumberRaw: "919820000000",
  whatsappDisplay: "+91 98200 00000 (Demo WhatsApp)",
  emailDisplay: "admissions@apexacademy-demo.example",
  emailHref: "mailto:admissions@apexacademy-demo.example",
  hours: [
    { days: "Monday – Saturday", time: "8:00 AM – 8:00 PM" },
    { days: "Sunday", time: "9:00 AM – 2:00 PM (Tests & Parent Counselling)" },
  ],
} as const;
