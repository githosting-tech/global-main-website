import { createPageMetadata } from "./siteConfig";

const ROUTE_SEO = {
  "/": {
    title: "Baderia Global Engineering College Jabalpur | BGIEM",
    absoluteTitle: true,
    description:
      "Baderia Global Institute of Engineering & Management, Jabalpur. AICTE approved & RGPV/RDVV affiliated for B.Tech, M.Tech, MBA & Polytechnic admissions.",
    keywords: [
      "Baderia Global Institute of Engineering and Management",
      "Global Engineering College Jabalpur",
      "BGIEM Jabalpur",
      "Engineering College in Jabalpur",
      "B.Tech Admission 2026-27 MP",
    ],
  },
  "/about": {
    title: "About Baderia Global Institute, Jabalpur",
    description:
      `Discover the ${new Date().getFullYear() - 2009}+ year legacy, academic milestones, statutory governance, and campus evolution of Baderia Global Institute of Engineering & Management.`,
    keywords: ["About BGIEM Jabalpur", "GNCSGI Jabalpur", "Baderia Global History"],
  },
  "/about/vision-mission": {
    title: "Vision, Mission & Core Values of Campus",
    description:
      "Explore the institutional vision, mission statements, core ethical values, and quality policy guiding Baderia Global Engineering College, Jabalpur.",
    keywords: ["BGIEM Vision and Mission", "Quality Policy", "Engineering Education Jabalpur"],
  },
  "/about/leadership": {
    title: "College Leadership: Chairman & Director",
    description:
      "Read visionary messages from Chairman Mr. Saurabh Baderia and Director Dr. Rajiv Khatri of Baderia Global Engineering College in Jabalpur.",
    keywords: ["Saurabh Baderia", "Dr. Rajiv Khatri", "BGIEM Leadership"],
  },
  "/about/governing-body": {
    title: "Governing Body & GNCSGI Trust Council",
    description:
      "Meet the Governing Council and Board of Management of Global Nature Care Sangathan's Group of Institutions (GNCSGI) in Jabalpur, Madhya Pradesh.",
    keywords: ["Governing Body BGIEM", "GNCSGI Trust Jabalpur"],
  },
  "/about/affiliations": {
    title: "AICTE Approvals, RGPV & RDVV Affiliations",
    description:
      "Official AICTE approvals, RGPV Bhopal technical affiliation, RDVV Jabalpur MBA affiliation, and DTE MP counseling code 0188 for BGIEM Jabalpur.",
    keywords: ["AICTE Approved College Jabalpur", "RGPV Bhopal Affiliated", "DTE Code 0188"],
  },
  "/about/achievements": {
    title: "Institutional Awards & Academic Laurels",
    description:
      "Explore national awards, placement laurels, university merit ranks, and institutional milestones earned by Baderia Global Engineering College.",
    keywords: ["BGIEM Awards", "Institutional Achievements Jabalpur"],
  },
  "/academics": {
    title: "Academics & Curriculum Framework Overview",
    description:
      "Explore the outcome-based curriculum, industry-integrated labs, RGPV and RDVV academic ecosystem, and mentorship programs at BGIEM Jabalpur.",
    keywords: ["BGIEM Academics", "Outcome Based Education", "RGPV Syllabus Jabalpur"],
  },
  "/academics/courses": {
    title: "B.Tech, M.Tech, MBA & Polytechnic Courses",
    description:
      "Browse all AICTE-approved undergraduate B.Tech, postgraduate M.Tech & MBA, and Polytechnic Diploma courses offered at BGIEM campus in Jabalpur.",
    keywords: ["B.Tech Courses Jabalpur", "M.Tech MBA Polytechnic", "BGIEM Programs"],
  },
  "/academics/learning-academies": {
  title: "Learning Academies | Industry-Integrated Training at BGIEM",
  description:
    "Explore AWS Academy and other industry learning partners at BGIEM Jabalpur, including cloud computing, cybersecurity, programming, data analytics and professional certification pathways.",
  keywords: [
    "Learning Academies Jabalpur",
    "AWS Academy BGIEM",
    "Industry Training BGIEM",
    "Cloud Computing Courses",
    "Cybersecurity Training",
    "Professional Certifications",
  ],
},
  "/departments/computer-science": {
    title: "Computer Science & Engineering (CSE) Dept.",
    description:
      "Explore B.Tech & M.Tech Computer Science at BGIEM Jabalpur with GPU labs, cloud research, coding bootcamps, and Gitpod, TCS & Cisco placements.",
    keywords: ["B.Tech CSE Jabalpur", "Computer Science Engineering BGIEM"],
  },
  "/departments/aiml": {
    title: "B.Tech CSE in AI & Machine Learning (AIML)",
    description:
      "Pursue B.Tech CSE in Artificial Intelligence & Machine Learning at BGIEM Jabalpur featuring neural network labs, Python AI stacks, and top roles.",
    keywords: ["B.Tech AI ML Jabalpur", "Artificial Intelligence Engineering MP"],
  },
  "/departments/cyber-security": {
    title: "B.Tech CSE IoT, Cyber Security & Blockchain",
    description:
      "Study B.Tech CSE in IoT, Cyber Security & Blockchain at BGIEM Jabalpur with ethical hacking labs, network defense training, and certifications.",
    keywords: ["Cyber Security Engineering Jabalpur", "IoT Blockchain B.Tech MP"],
  },
  "/departments/data-science": {
    title: "B.Tech CSE in Data Science & Analytics",
    description:
      "Earn a B.Tech CSE in Data Science at BGIEM Jabalpur with big data pipelines, statistical modeling, Power BI, machine learning, and placements.",
    keywords: ["B.Tech Data Science Jabalpur", "Big Data Engineering BGIEM"],
  },
  "/departments/civil-engineering": {
    title: "Civil Engineering Department & Labs",
    description:
      "Study B.Tech, M.Tech Structural Engineering at BGIEM Jabalpur with Total Station surveying and material testing.",
    keywords: ["Civil Engineering Jabalpur", "M.Tech Structural Engineering RGPV"],
  },
  "/departments/mechanical-engineering": {
    title: "Mechanical Engineering Dept. & Workshops",
    description:
      "Explore B.Tech and Polytechnic Mechanical Engineering at BGIEM Jabalpur with CNC workshops, CAD/CAM labs, thermal engineering, and BAJA SAE.",
    keywords: ["Mechanical Engineering Jabalpur", "CAD CAM CNC Labs BGIEM"],
  },
  "/departments/electronics-communication": {
    title: "Electronics & Communication (ECE) Dept.",
    description:
      "Pursue B.Tech ECE and M.Tech Embedded Systems at BGIEM Jabalpur featuring VLSI design suites, FPGA workstations, and optical communication labs.",
    keywords: ["ECE Engineering Jabalpur", "M.Tech Embedded Systems VLSI"],
  },
  "/departments/mba": {
    title: "MBA Program Dual Specialization (RDVV)",
    description:
      "Master of Business Administration (MBA) affiliated to RDVV Jabalpur offering specializations in Marketing, Finance, HR, and Analytics at BGIEM.",
    keywords: ["MBA College in Jabalpur", "RDVV MBA Admission", "BGIEM Management"],
  },
  "/departments/mba-hospital-admin": {
    title: "MBA in Hospital & Health Care Management",
    description:
      "Specialized 2-year RDVV-affiliated MBA in Hospital Administration at BGIEM Jabalpur covering NABH standards, clinical ops, and healthcare careers.",
    keywords: ["MBA Hospital Administration Jabalpur", "Healthcare Management MBA MP"],
  },
  "/departments/polytechnic": {
    title: "Polytechnic Engineering Diploma (RGPV)",
    description:
      "Enroll in 3-year RGPV Polytechnic Diploma in CS or Mechanical Engineering after Class 10th with workshop training and B.Tech lateral entry.",
    keywords: ["Polytechnic Diploma Jabalpur", "RGPV Diploma Engineering"],
  },
  "/departments/applied-science": {
    title: "Applied Science & Humanities Department",
    description:
      "First-year engineering physics, chemistry, mathematics, and digital communication labs building strong analytical foundations at BGIEM Jabalpur.",
    keywords: ["Applied Science BGIEM", "Engineering Humanities Jabalpur"],
  },
  "/faculty": {
    title: "Faculty Directory, Professors & HODs",
    description:
      "Meet experienced Ph.D. professors, department heads, and researchers mentoring engineering and management students at BGIEM Jabalpur campus.",
    keywords: ["BGIEM Faculty Directory", "Engineering Professors Jabalpur"],
  },
  "/admissions": {
    title: "Admissions 2026-27 & DTE MP Counseling",
    description:
      "Step-by-step DTE MP counseling, CLC, and direct admission process for B.Tech, M.Tech, MBA, and Polytechnic programs at BGIEM Jabalpur (Code 0188).",
    keywords: ["BGIEM Admission 2026", "DTE MP Counseling 0188", "Jabalpur Admissions"],
  },
  "/admissions/eligibility": {
    title: "Course Eligibility & Admission Cutoffs",
    description:
      "Check 10+2 PCM percentage norms, JEE Main & CMAT cutoffs, and MP reservation eligibility for B.Tech, M.Tech, MBA, and Diploma at BGIEM Jabalpur.",
    keywords: ["B.Tech Eligibility MP", "JEE Main Cutoff BGIEM", "MBA Admission Criteria"],
  },
  "/admissions/fees": {
    title: "Fee Structure & MPTAAS Scholarships",
    description:
      "View AFRC-regulated tuition fees, MPTAAS post-matric scholarships, bus charges, and financial aid norms at Baderia Global Engineering College.",
    keywords: ["BGIEM Fee Structure", "MPTAAS Scholarship Jabalpur", "AFRC Fees"],
  },
  "/admissions/apply": {
    title: "Online Admission Enquiry Form 2026-27",
    description:
      "Submit your online admission enquiry for B.Tech, M.Tech, MBA, or Diploma at BGIEM Jabalpur for personalized DTE counseling & seat guidance.",
    keywords: ["Apply Online BGIEM", "Engineering Admission Enquiry Jabalpur"],
  },
  "/admissions/education-loan": {
    title: "Education Loan & Vidya Lakshmi Support",
    description:
      "Get subsidized student education loan guidance through partner public sector banks and the Vidya Lakshmi portal at Baderia Global, Jabalpur.",
    keywords: ["Education Loan BGIEM", "Vidya Lakshmi Engineering Loan"],
  },
  "/admissions/faqs": {
    title: "Admission FAQs: Counseling, Fees & Bus",
    description:
      "Answers to common questions on DTE MP code 0188, JEE Main criteria, scholarships, 30+ bus routes, hostel options, and placements at BGIEM.",
    keywords: ["BGIEM Admission FAQs", "DTE Counseling Questions", "Hostel Bus Jabalpur"],
  },
  "/placements": {
    title: "Training & Placement Cell Overview",
    description:
      "Official placement cell of BGIEM Jabalpur recording ₹46.71 LPA highest CTC, 1,200+ annual offers, and 250+ corporate recruiters nationwide.",
    keywords: ["BGIEM Placements", "Highest Package 46.71 LPA", "Corporate Resource Centre"],
  },
  "/placements/statistics": {
    title: "Placement Statistics & Salary Packages",
    description:
      "View verified BGIEM placement records including ₹46.71 LPA highest package, ₹4.8 LPA average CTC, 1,200+ offers, and annual recruiter growth.",
    keywords: ["BGIEM Placement Statistics", "Average Package Jabalpur Engineering"],
  },
  "/placements/recruiters": {
    title: "Top 250+ Corporate Recruiters at BGIEM",
    description:
      "Explore 250+ recruiters hiring from Baderia Global Engineering College including Gitpod, Commvault, Cisco, TCS, Infosys, Hexaware, and Deloitte.",
    keywords: ["BGIEM Top Recruiters", "TCS Infosys Cisco Gitpod Placements"],
  },
  "/placements/team": {
    title: "Placement Officers & CRC Contact Team",
    description:
      "Connect with BGIEM Training & Placement Officers, branch coordinators, and corporate relations leads for campus drives and internships.",
    keywords: ["BGIEM Placement Team", "TPO Jabalpur Contact"],
  },
  "/placements/training": {
    title: "Campus Recruitment Training (CRT) Program",
    description:
      "Discover BGIEM's 4-phase Campus Recruitment Training covering DSA coding, aptitude, mock interviews, and communication skills for top offers.",
    keywords: ["Campus Recruitment Training BGIEM", "Coding Placement Prep Jabalpur"],
  },
  "/campus": {
    title: "Campus Facilities & Student Infrastructure",
    description:
      "Tour BGIEM Jabalpur's lush green Wi-Fi campus featuring automated libraries, GPU labs, NCC squadron, sports complex, cafeterias, and bus fleet.",
    keywords: ["BGIEM Campus Infrastructure", "Engineering Campus Jabalpur"],
  },
  "/campus/library": {
    title: "Central Automated Library & Digital Hub",
    description:
      "Access 50,000+ books, IEEE & DELNET e-journals, NDLI resources, and peaceful AC reading halls at the Central Library of BGIEM Jabalpur.",
    keywords: ["BGIEM Central Library", "DELNET Digital Library Jabalpur"],
  },
  "/campus/laboratories": {
    title: "Engineering Laboratories & AI GPU Labs",
    description:
      "Explore 40+ specialized engineering labs, GPU AI computing clusters, VLSI suites, and mechanical workshops at Baderia Global, Jabalpur.",
    keywords: ["BGIEM Engineering Labs", "AI GPU Lab Jabalpur"],
  },
  "/campus/ncc": {
    title: "NCC Unit: 1 MP Armored Squadron Jabalpur",
    description:
      "Join the official National Cadet Corps (NCC) Senior Division & Wing under 1 MP Armored Squadron at Baderia Global Engineering College, Jabalpur.",
    keywords: ["BGIEM NCC Unit", "1 MP Armored Squadron Jabalpur"],
  },
  "/campus/sports": {
    title: "Sports Complex, Turf & Fitness Gym",
    description:
      "Explore cricket ground, football field, basketball courts, indoor badminton/table tennis arenas, and gymnasium facilities at BGIEM Jabalpur.",
    keywords: ["BGIEM Sports Facilities", "College Gymnasium Jabalpur"],
  },
  "/campus/cafeteria": {
    title: "Campus Cafeteria & Student Food Court",
    description:
      "Enjoy fresh, hygienic Indian meals, snacks, and Nescafe coffee corners in the spacious 300+ seat student cafeteria at BGIEM campus in Jabalpur.",
    keywords: ["BGIEM Cafeteria", "Campus Food Court Jabalpur"],
  },
  "/campus/transport": {
    title: "GPS Bus Fleet & Jabalpur City Routes",
    description:
      "View BGIEM's 30+ GPS-tracked college bus routes covering all zones of Jabalpur city with safe, punctual student pick-up and drop schedules.",
    keywords: ["BGIEM Bus Routes Jabalpur", "College Transport Schedule"],
  },
  "/campus/hostel": {
    title: "Student Hostel & Safe PG Assistance",
    description:
      "Outstation boys and girls hostel & PG accommodation assistance near BGIEM Jabalpur featuring hygienic dining, 24x7 security, and bus transit.",
    keywords: ["Hostel Near Global College Jabalpur", "Student Accommodation BGIEM"],
  },
  "/events": {
    title: "College Events, Tech Fests & Student Life",
    description:
      "Celebrate campus culture through Grand Global Garba, Umang Annual Fest, Technova hackathons, blood donation camps, and sports meets at BGIEM.",
    keywords: ["BGIEM Events", "College Festivals Jabalpur", "Technova Hackathon"],
  },
  "/events/global-garba": {
    title: "Grand Global Garba Utsav, Jabalpur",
    description:
      "Experience Central India's signature Grand Global Garba Utsav hosted by Baderia Global in Jabalpur with 10,000+ participants and music.",
    keywords: ["Global Garba Jabalpur", "Baderia Global Garba Utsav"],
  },
  "/events/umang-fest": {
    title: "Umang Annual Cultural & Youth Festival",
    description:
      "Explore Umang, BGIEM Jabalpur's inter-collegiate annual youth festival featuring band battles, classical dance, fashion shows, and star nights.",
    keywords: ["Umang Fest BGIEM", "Cultural Youth Fest Jabalpur"],
  },
  "/gallery": {
    title: "Campus Photo & Event Media Gallery",
    description:
      "Browse campus photographs showcasing smart labs, architecture, Grand Global Garba, NCC parades, and student celebrations at BGIEM Jabalpur.",
    keywords: ["BGIEM Photo Gallery", "Global Engineering College Photos"],
  },
  "/mandatory-disclosures": {
    title: "AICTE Mandatory Disclosures & Cells",
    description:
      "View AICTE statutory committees, institution codes, grievance redressal bodies, and verified PDF compliance orders for BGIEM campus in Jabalpur.",
    keywords: ["AICTE Mandatory Disclosure BGIEM", "Statutory Committees Jabalpur"],
  },
  "/student-support/grievance": {
    title: "Student Grievance Redressal & ICC Cell",
    description:
      "Submit confidential online grievances or contact the 24x7 Anti-Ragging Helpline and Internal Complaints Committee at BGIEM campus in Jabalpur.",
    keywords: ["BGIEM Grievance Cell", "Anti-Ragging Helpline Jabalpur"],
  },
  "/downloads": {
    title: "Official Downloads, EoA & Brochures PDF",
    description:
      "Download verified AICTE EoA orders, RGPV affiliation, NAAC certificate & SSR, admission brochure, bus routes, and service rules PDFs at BGIEM.",
    keywords: ["BGIEM Downloads PDF", "AICTE EoA Download", "Bus Route PDF Jabalpur"],
  },
  "/contact": {
    title: "Contact BGIEM Jabalpur & Campus Map",
    description:
      "Contact admission helpline (+91-9575300122), Registrar, Director, and Placement Cell or get directions to Global Square, Patan Bypass, Jabalpur.",
    keywords: ["Contact BGIEM Jabalpur", "Global Engineering College Address"],
  },
  "/career": {
    title: "Faculty & Staff Career Openings Jabalpur",
    description:
      "Explore teaching and staff job openings, HR contact channels, and official employment rules at Baderia Global Institute in Jabalpur, MP.",
    keywords: ["Jobs at BGIEM Jabalpur", "Faculty Recruitment Engineering College"],
  },
  "/digital-payment": {
    title: "Online Fee & Digital Payment Guide",
    description:
      "Read the official Registrar notice for cashless fee payments via Google Pay, PhonePe, net banking, cards, and My Global App at BGIEM Jabalpur.",
    keywords: ["BGIEM Online Fee Payment", "Digital Fee Notice Jabalpur"],
  },
  "/tcs-invigilator": {
    title: "TCS iON Exam Invigilator Registration",
    description:
      "Apply online for TCS iON exam invigilator duty at BGIEM Jabalpur, review eligibility guidelines, and prepare your required KYC documents.",
    keywords: ["TCS iON Invigilator Jabalpur", "Exam Duty Registration BGIEM"],
  },
  "/student-achievements": {
    title: "Student Achievements, NCC & Placements",
    description:
      "Celebrate BGIEM Jabalpur student milestones across NCC Republic Day Camps, ₹46.71 LPA placements, national sports, and innovation grants.",
    keywords: ["BGIEM Student Achievements", "NCC Republic Day Camp Jabalpur"],
  },
  "/alumni": {
    title: "GEMAA Alumni Network & Pride Stories",
    description:
      "Connect with the Global Engineering & Management Alumni Association (GEMAA), explore global alumni achievers, meets, and alumni portal.",
    keywords: ["BGIEM Alumni GEMAA", "Global Engineering College Alumni"],
  },
  "/blogs": {
    title: "Campus Blogs, AI & Academic Insights",
    description:
      "Read faculty and student insights on computer science, AI in higher education, industry partnerships, and engineering careers at BGIEM.",
    keywords: ["BGIEM Blogs", "Engineering Education Insights Jabalpur"],
  },
  "/naac": {
    title: "NAAC Accreditation (B+ Grade, CGPA 2.61)",
    description:
      "Access BGIEM Jabalpur's official NAAC B+ accreditation certificate (valid until 2030), Self Study Report (SSR), DVV, and Criteria I–VII PDFs.",
    keywords: ["NAAC Accredited BGIEM", "NAAC SSR Criteria PDF Jabalpur"],
  },
  "/student-verification": {
    title: "Student Degree & Document Verification",
    description:
      "Submit official background and academic degree verification requests for employers and agencies at Baderia Global Institute in Jabalpur.",
    keywords: ["BGIEM Student Verification", "Degree Background Check Jabalpur"],
  },
};

export function getPageSeo(route) {
  const entry = ROUTE_SEO[route];
  if (!entry) {
    throw new Error(`Missing SEO config for route: ${route}`);
  }
  return createPageMetadata({
    ...entry,
    path: route,
  });
}

export { ROUTE_SEO };
