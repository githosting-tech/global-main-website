/**
 * Complete Verified Website Route Registry for Baderia Global Institute of Engineering & Management (BGIEM)
 * Every entry maps 1-to-1 to an actual page inside the Next.js `app/` directory.
 * Zero invented or placeholder routes.
 */

export const ROUTE_CATEGORIES = [
  { id: "Main", label: "Main", icon: "Home" },
  { id: "Campus", label: "Campus", icon: "Building2" },
  { id: "Academics", label: "Academics", icon: "GraduationCap" },
  { id: "Admissions", label: "Admissions", icon: "ClipboardCheck" },
  { id: "Fees", label: "Fees", icon: "CreditCard" },
  { id: "Events", label: "Events", icon: "Calendar" },
  { id: "Student Life", label: "Student Life", icon: "Sparkles" },
  { id: "Placements", label: "Placements", icon: "Briefcase" },
  { id: "Gallery", label: "Gallery", icon: "Images" },
  { id: "Information", label: "Information", icon: "FileText" },
  { id: "Contact", label: "Contact", icon: "MapPin" },
];

export const routeRegistry = [
  // ==================== MAIN ====================
  {
    id: "home",
    title: "Home",
    path: "/",
    description:
      "Main homepage featuring institutional overview, key statistics (₹46.71 LPA highest CTC, 1,200+ offers), programmes, departments, placements, leadership, events, and campus map.",
    category: "Main",
    keywords: [
      "home",
      "homepage",
      "main page",
      "landing page",
      "start",
      "bgiem",
      "global engineering college",
      "baderia global",
    ],
  },
  {
    id: "about",
    title: "About Us",
    path: "/about",
    description: `Institutional overview & history since 2009 under GNCSGI, ${new Date().getFullYear() - 2009}+ years of educational legacy, milestones, and campus journey.`,
    category: "Main",
    keywords: [
      "about",
      "about us",
      "overview",
      "history",
      "legacy",
      "established 2009",
      "gncsgi",
      "baderia group",
    ],
  },
  {
    id: "about-leadership",
    title: "Leadership",
    path: "/about/leadership",
    description:
      "Leadership messages and profiles of Founder Group Director Late Dr. S. N. Dubey, Chairman Mr. Saurabh Baderia, and Director & Principal Dr. Rajiv Khatri.",
    category: "Main",
    keywords: [
      "leadership",
      "chairman",
      "director",
      "principal",
      "founder",
      "saurabh baderia",
      "rajiv khatri",
      "s n dubey",
      "messages",
    ],
  },
  {
    id: "about-vision-mission",
    title: "Vision & Mission",
    path: "/about/vision-mission",
    description:
      "Institutional vision, mission statements, core values (Academic Rigor, Innovation & Integrity, Holistic Development, Industry Relevance), and quality policy.",
    category: "Main",
    keywords: [
      "vision",
      "mission",
      "core values",
      "quality policy",
      "philosophy",
      "goals",
    ],
  },
  {
    id: "about-governing-body",
    title: "Governing Body & Trust",
    path: "/about/governing-body",
    description:
      "Governance structure under Global Nature Care Sangathan's Group of Institutions (GNCSGI) Jabalpur.",
    category: "Main",
    keywords: [
      "governing body",
      "trust",
      "society",
      "gncsgi",
      "board",
      "trustees",
    ],
  },
  {
    id: "about-affiliations",
    title: "Approvals & Affiliations",
    path: "/about/affiliations",
    description:
      "Statutory approvals from AICTE New Delhi, affiliations with RGPV Bhopal & RDVV Jabalpur, and DTE MP counseling code 0188.",
    category: "Main",
    keywords: [
      "affiliations",
      "approvals",
      "aicte",
      "rgpv",
      "rdvv",
      "dte",
      "naac",
      "accreditation",
    ],
  },
  {
    id: "about-achievements",
    title: "Awards & Achievements",
    path: "/about/achievements",
    description:
      "Institutional milestones, awards, rankings, placement laurels, and student recognitions.",
    category: "Main",
    keywords: [
      "achievements",
      "awards",
      "recognitions",
      "milestones",
      "rankings",
      "laurels",
    ],
  },

  // ==================== CAMPUS ====================
  {
    id: "campus",
    title: "Campus Overview & Infrastructure",
    path: "/campus",
    description:
      "Explore the 45+ acre Wi-Fi enabled lush green campus at Global Square, Patan Bypass, Jabalpur with 1 Gbps fiber backbone and smart classrooms.",
    category: "Campus",
    keywords: [
      "campus",
      "campus overview",
      "infrastructure",
      "facilities",
      "wifi",
      "45 acres",
      "smart classrooms",
    ],
  },
  {
    id: "campus-library",
    title: "Central Automated Library",
    path: "/campus/library",
    description:
      "Air-conditioned 12,000+ sq. ft. Central Library with 50,000+ volumes, 120+ journals, IEEE Xplore, DELNET, NPTEL video lectures, and Book Bank.",
    category: "Campus",
    keywords: [
      "library",
      "central library",
      "books",
      "ieee",
      "delnet",
      "nptel",
      "reading hall",
      "book bank",
    ],
  },
  {
    id: "campus-laboratories",
    title: "Laboratories & Workshops",
    path: "/campus/laboratories",
    description:
      "Over 40 departmental labs including NVIDIA GPU AI Computing Lab, 10,000+ sq. ft. Central Mechanical Workshop, Civil Testing, and VLSI FPGA Labs.",
    category: "Campus",
    keywords: [
      "laboratories",
      "labs",
      "lab",
      "workshops",
      "gpu lab",
      "computer lab",
      "cnc workshop",
      "vlsi lab",
    ],
  },

  // ==================== ACADEMICS ====================
  {
    id: "academics",
    title: "Academics & Curriculum",
    path: "/academics",
    description:
      "Academic framework, RGPV & RDVV curriculum ecosystem, B.Tech, M.Tech, MBA, and Polytechnic education structure.",
    category: "Academics",
    keywords: [
      "academics",
      "curriculum",
      "academic overview",
      "learning ecosystem",
      "syllabus",
    ],
  },
  {
    id: "academics-courses",
    title: "All Courses & Programmes",
    path: "/academics/courses",
    description:
      "Interactive catalog of all 15 active B.Tech, M.Tech, MBA, and Polytechnic Diploma programmes with 2026–27 seat intake, duration, eligibility, and career tracks.",
    category: "Academics",
    keywords: [
      "courses",
      "programs",
      "programmes",
      "all departments",
      "departments",
      "branches",
      "btech",
      "mtech",
      "mba",
      "diploma",
    ],
  },
  {
    id: "faculty",
    title: "Faculty Directory",
    path: "/faculty",
    description:
      "Academic professors, Heads of Departments (HODs), qualifications, specializations, and researchers across all departments.",
    category: "Academics",
    keywords: [
      "faculty",
      "professors",
      "teachers",
      "hod",
      "head of department",
      "researchers",
    ],
  },
  {
    id: "dept-cse",
    title: "Computer Science & Engineering (CSE)",
    path: "/departments/computer-science",
    description:
      "Department of CSE offering B.Tech CSE (300 seats), M.Tech CSE (24 seats), and M.Tech Data Sciences (30 seats), alongside AI/Cloud/Programming labs and IT placement opportunities.",
    category: "Academics",
    keywords: [
      "cse",
      "computer science",
      "computer science engineering",
      "software",
      "coding",
      "mtech data sciences",
      "data sciences",
    ],
  },
  {
    id: "dept-aiml",
    title: "CSE (AI & Machine Learning)",
    path: "/departments/aiml",
    description:
      "B.Tech CSE specialization in Artificial Intelligence & Machine Learning (300 seats) with GPU workstations, deep learning, NLP, and computer vision.",
    category: "Academics",
    keywords: [
      "aiml",
      "ai",
      "ml",
      "artificial intelligence",
      "machine learning",
      "deep learning",
    ],
  },
  {
    id: "dept-cyber",
    title: "CSE (IoT & Cyber Security)",
    path: "/departments/cyber-security",
    description:
      "B.Tech CSE in IoT & Cyber Security including Blockchain (60 seats) with ethical hacking and IoT sensor hardware testbeds.",
    category: "Academics",
    keywords: [
      "cyber security",
      "cybersecurity",
      "iot",
      "blockchain",
      "ethical hacking",
    ],
  },
  {
    id: "dept-ds",
    title: "CSE (Data Science)",
    path: "/departments/data-science",
    description:
      "B.Tech CSE in Data Science (60 seats) covering big data clusters, Apache Spark, Python, R, Power BI, and predictive analytics.",
    category: "Academics",
    keywords: ["data science", "big data", "analytics", "spark", "ds"],
  },
  {
    id: "dept-civil",
    title: "Civil Engineering Department",
    path: "/departments/civil-engineering",
    description:
      "B.Tech Civil Engineering (30 seats) & M.Tech Structural Engineering (30 seats) with UTM, surveying, geotechnical, and STAAD.Pro labs.",
    category: "Academics",
    keywords: [
      "civil",
      "civil engineering",
      "structural engineering",
      "surveying",
      "construction",
    ],
  },
  {
    id: "dept-mech",
    title: "Mechanical Engineering Department",
    path: "/departments/mechanical-engineering",
    description:
      "B.Tech Mechanical Engineering (30 seats) with CNC workshop, SolidWorks/ANSYS CAD-CAM lab, IC engines, and BAJA SAE student team.",
    category: "Academics",
    keywords: [
      "mechanical",
      "mechanical engineering",
      "mech",
      "workshop",
      "cnc",
      "cad",
      "baja",
    ],
  },
  {
    id: "dept-ece",
    title: "Electronics & Communication (ECE)",
    path: "/departments/electronics-communication",
    description:
      "B.Tech ECE (60 seats) & M.Tech Embedded Systems (24 seats) with VLSI EDA tools, FPGA boards, microwave, and optical fiber labs.",
    category: "Academics",
    keywords: [
      "ece",
      "electronics",
      "communication",
      "vlsi",
      "embedded systems",
      "fpga",
    ],
  },
  {
    id: "dept-mba",
    title: "Department of Management (MBA)",
    path: "/departments/mba",
    description:
      "RDVV-affiliated 2-year MBA Dual Specialization (420 seats) in Marketing, Finance, HR, and Business Analytics.",
    category: "Academics",
    keywords: [
      "mba",
      "management",
      "business administration",
      "finance",
      "marketing",
      "hr",
    ],
  },
  {
    id: "dept-mba-hospital",
    title: "MBA in Hospital Administration",
    path: "/departments/mba-hospital-admin",
    description:
      "Specialized 2-year MBA in Hospital Administration & Health Care Management (60 seats) covering NABH norms and hospital postings.",
    category: "Academics",
    keywords: [
      "hospital administration",
      "mba hospital",
      "healthcare management",
      "nabh",
    ],
  },
  {
    id: "dept-polytechnic",
    title: "Polytechnic Diploma Wing",
    path: "/departments/polytechnic",
    description:
      "3-year RGPV Polytechnic Diploma after Class 10th in CS and Mechanical Engineering (60 seats per branch) with B.Tech lateral entry path.",
    category: "Academics",
    keywords: ["polytechnic", "diploma", "after 10th", "lateral entry"],
  },
  {
    id: "dept-applied-science",
    title: "Applied Science & Humanities",
    path: "/departments/applied-science",
    description:
      "First-year foundational department with Engineering Physics, Chemistry, Mathematics, and Digital Language Communication Labs.",
    category: "Academics",
    keywords: [
      "applied science",
      "humanities",
      "first year",
      "physics",
      "chemistry",
      "maths",
    ],
  },

  // ==================== ADMISSIONS ====================
  {
    id: "admissions",
    title: "Admission Process & Required Documents",
    path: "/admissions",
    description:
      "Complete 2026-27 admission procedure via DTE MP Online Counseling (Code 0188), CLC rounds, and 12-item required documents checklist.",
    category: "Admissions",
    keywords: [
      "admissions",
      "admission",
      "admission process",
      "dte",
      "counseling",
      "counselling",
      "required documents",
      "documents",
      "clc",
      "0188",
    ],
  },
  {
    id: "admissions-eligibility",
    title: "Eligibility Criteria",
    path: "/admissions/eligibility",
    description:
      "Academic percentage, PCM/JEE Main, CMAT, GATE, Class 10th, and lateral entry eligibility requirements for all programmes.",
    category: "Admissions",
    keywords: [
      "eligibility",
      "eligibility criteria",
      "qualification",
      "jee",
      "cmat",
      "gate",
      "cutoff",
    ],
  },
  {
    id: "admissions-apply",
    title: "Apply Online & Admission Enquiry",
    path: "/admissions/apply",
    description:
      "Online admission application and free counseling enquiry form for B.Tech, M.Tech, MBA, and Polytechnic 2026-27.",
    category: "Admissions",
    keywords: [
      "apply",
      "apply online",
      "admission enquiry",
      "enquiry",
      "admission form",
      "registration",
    ],
  },
  {
    id: "admissions-faqs",
    title: "Admission FAQs",
    path: "/admissions/faqs",
    description:
      "Frequently asked questions about DTE code 0188, non-JEE admissions, MPTAAS scholarships, buses, hostels, and lateral entry.",
    category: "Admissions",
    keywords: ["faqs", "faq", "questions", "admission help", "doubts"],
  },

  // ==================== FEES ====================
  {
    id: "admissions-fees",
    title: "Fee Structure, Tuition & Scholarships",
    path: "/admissions/fees",
    description:
      "AFRC MP regulated annual fee structure, 100% MP Post-Matric (MPTAAS) tuition reimbursement for SC/ST/OBC, AICTE Pragati & Saksham, bus fees, and payment modes.",
    category: "Fees",
    keywords: [
      "fees",
      "fee structure",
      "tuition fees",
      "scholarships",
      "scholarship",
      "mptaas",
      "afrc",
      "payment",
    ],
  },
  {
    id: "admissions-loan",
    title: "Education Loan & Payment Assistance",
    path: "/admissions/education-loan",
    description:
      "Education loan support with SBI, PNB, Central Bank of India, HDFC, ICICI, Vidya Lakshmi portal guidance, and required loan document checklist.",
    category: "Fees",
    keywords: [
      "education loan",
      "loan",
      "payment information",
      "vidya lakshmi",
      "sbi",
      "pnb",
      "bank loan",
    ],
  },

  // ==================== EVENTS ====================
  {
    id: "events",
    title: "College Events (Cultural, Technical & Sports)",
    path: "/events",
    description:
      "Explore Grand Global Garba, Umang Annual Youth Fest, Technova National Technical Symposium & 24-Hour Hackathon, Sports Meet, and Blood Donation Camp.",
    category: "Events",
    keywords: [
      "events",
      "college events",
      "upcoming events",
      "technical events",
      "cultural events",
      "hackathon",
      "technova",
      "workshops",
      "seminars",
    ],
  },
  {
    id: "events-garba",
    title: "Grand Global Garba Utsav",
    path: "/events/global-garba",
    description:
      "Central India's landmark Navratri cultural spectacle at BGIEM with 10,000+ participants, celebrity guests, live orchestra, and ₹2L+ prizes.",
    category: "Events",
    keywords: ["global garba", "garba", "navratri", "dandiya", "cultural event"],
  },
  {
    id: "events-umang",
    title: "Umang Annual Youth Fest",
    path: "/events/umang-fest",
    description:
      "3-day inter-collegiate annual fest featuring 25+ music, dance, drama, fashion, and star night events with 4,000+ delegates.",
    category: "Events",
    keywords: ["umang", "umang fest", "annual fest", "youth fest", "star night"],
  },

  // ==================== STUDENT LIFE ====================
  {
    id: "campus-ncc",
    title: "NCC Unit (1 MP Armored Squadron)",
    path: "/campus/ncc",
    description:
      "100-cadet NCC Senior Division & Senior Wing unit under 1 MP Armored Squadron, 'B' & 'C' certificate training, RDC/TSC camps, and defense officer entry.",
    category: "Student Life",
    keywords: [
      "ncc",
      "student activities",
      "clubs",
      "cadets",
      "1 mp armored",
      "defense",
      "army",
    ],
  },
  {
    id: "campus-sports",
    title: "Sports Complex & Gymnasium",
    path: "/campus/sports",
    description:
      "Full-sized cricket turf ground, football & athletics field, floodlit basketball/volleyball courts, indoor badminton/TT/chess, and modern gym.",
    category: "Student Life",
    keywords: [
      "sports",
      "gym",
      "gymnasium",
      "cricket",
      "football",
      "basketball",
      "athletics",
    ],
  },
  {
    id: "campus-hostel",
    title: "Hostel & Living Assistance",
    path: "/campus/hostel",
    description:
      "Vetted boys & girls hostel and PG accommodation tie-ups in Jabalpur with 4 vegetarian meals/day, 24x7 security, medical on-call, and bus transit.",
    category: "Student Life",
    keywords: [
      "hostel",
      "accommodation",
      "pg",
      "lodging",
      "living",
      "medical",
    ],
  },
  {
    id: "campus-transport",
    title: "Bus Routes & Transportation",
    path: "/campus/transport",
    description:
      "30+ GPS-tracked college buses serving 20+ routes across Vijay Nagar, Wright Town, Gorakhpur, Cantt, Ranjhi, and Adhartal in Jabalpur.",
    category: "Student Life",
    keywords: [
      "transportation",
      "transport",
      "bus",
      "buses",
      "bus routes",
      "pickup",
      "commute",
    ],
  },
  {
    id: "campus-cafeteria",
    title: "Cafeteria & Food Court",
    path: "/campus/cafeteria",
    description:
      "300+ seat hygienic campus cafeteria, Nescafe coffee corner, bakery, vegetarian thalis, snacks, and cashless UPI counter.",
    category: "Student Life",
    keywords: ["cafeteria", "canteen", "food", "food court", "nescafe"],
  },

  // ==================== PLACEMENTS ====================
  {
    id: "placements",
    title: "Placement Overview (Corporate Resource Centre)",
    path: "/placements",
    description:
      "Training & Placement Cell overview highlighting ₹46.71 LPA highest package, ₹4.8 LPA average CTC, 1,200+ offers, and 250+ corporate recruiters.",
    category: "Placements",
    keywords: [
      "placements",
      "placement overview",
      "placement cell",
      "tpo",
      "career opportunities",
      "jobs",
    ],
  },
  {
    id: "placements-training",
    title: "Training & Placement (CRT)",
    path: "/placements/training",
    description:
      "4-phase Campus Recruitment Training (CRT) covering aptitude, DSA coding bootcamps, group discussions, soft skills, and mock interviews.",
    category: "Placements",
    keywords: [
      "training",
      "training and placement",
      "crt",
      "aptitude",
      "coding bootcamp",
      "mock interview",
    ],
  },
  {
    id: "placements-recruiters",
    title: "Top Corporate Recruiters",
    path: "/placements/recruiters",
    description:
      "250+ partner recruiters including Gitpod, TCS, Infosys, Wipro, Cognizant, Cisco, Commvault, Samsung, Bloomberg, Amazon, HDFC, and L&T.",
    category: "Placements",
    keywords: [
      "recruiters",
      "companies",
      "hiring",
      "gitpod",
      "tcs",
      "infosys",
      "cisco",
      "amazon",
    ],
  },
  {
    id: "placements-statistics",
    title: "Placement Records & Statistics",
    path: "/placements/statistics",
    description:
      "Detailed placement records, ₹46.71 LPA highest CTC, salary package bands, 85%+ placement rate, and multi-offer milestones.",
    category: "Placements",
    keywords: [
      "placement records",
      "placement statistics",
      "highest package",
      "46.71 lpa",
      "salary",
      "stats",
    ],
  },
  {
    id: "placements-team",
    title: "Placement Team & Contacts",
    path: "/placements/team",
    description:
      "Corporate Resource Centre leadership & trainers including Dr. Niharika Yadav (Deputy Director) and Prof. Harpreet Singh (TPO).",
    category: "Placements",
    keywords: [
      "placement team",
      "tpo contact",
      "harpreet singh",
      "niharika yadav",
      "placement officer",
    ],
  },

  // ==================== GALLERY ====================
  {
    id: "gallery",
    title: "Photo & Video Campus Gallery",
    path: "/gallery",
    description:
      "Curated photo and visual gallery of the campus, laboratories, Grand Global Garba, Umang fest, NCC drills, and student achievements.",
    category: "Gallery",
    keywords: [
      "gallery",
      "photo gallery",
      "video gallery",
      "campus gallery",
      "photos",
      "videos",
      "images",
    ],
  },

  // ==================== INFORMATION ====================
  {
    id: "downloads",
    title: "Notices, Brochures & Downloads",
    path: "/downloads",
    description:
      "Official notices, academic calendars, RGPV/RDVV syllabi, prospectus, AICTE EoA approvals, fee norms, and bus route schedules.",
    category: "Information",
    keywords: [
      "downloads",
      "notices",
      "news",
      "announcements",
      "important updates",
      "brochure",
      "academic calendar",
      "syllabus",
    ],
  },
  {
    id: "mandatory-disclosures",
    title: "Mandatory Disclosures (AICTE)",
    path: "/mandatory-disclosures",
    description:
      "AICTE Permanent ID (1-3130963), DTE Code (0188), statutory committees (Anti-Ragging, ICC, SC/ST/OBC, SGRC), and compliance disclosures.",
    category: "Information",
    keywords: [
      "mandatory disclosures",
      "disclosures",
      "aicte eoa",
      "statutory",
      "compliance",
    ],
  },
  {
    id: "student-grievance",
    title: "Student Grievance & Anti-Ragging Cell",
    path: "/student-support/grievance",
    description:
      "Online Student Grievance Redressal Portal (SGRC), Anti-Ragging helpline (1800-180-5522), ICC, and student welfare support.",
    category: "Information",
    keywords: [
      "grievance",
      "anti ragging",
      "complaint",
      "student support",
      "icc",
      "sgrc",
    ],
  },

  // ==================== CONTACT ====================
  {
    id: "contact",
    title: "Contact Us & Campus Location",
    path: "/contact",
    description:
      "Campus address (Global Square, Patan Bypass, Raigwan, Jabalpur 482002), helpline phones, email IDs, working hours, interactive map, and enquiry form.",
    category: "Contact",
    keywords: [
      "contact",
      "contact us",
      "location",
      "address",
      "map",
      "google map",
      "directions",
      "helpline",
      "phone",
      "email",
    ],
  },
];

export function getRouteByPath(path) {
  if (!path) return null;
  const normalized = path === "/" ? "/" : path.replace(/\/+$/, "");
  return routeRegistry.find((route) => route.path === normalized) || null;
}

export function getRoutesByCategory(category) {
  if (!category || category === "All") return routeRegistry;
  return routeRegistry.filter((route) => route.category === category);
}
