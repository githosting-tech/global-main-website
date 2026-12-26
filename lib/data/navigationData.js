export const navigationData = [
  {
    title: "About Us",
    href: "/about",
    items: [
      { name: "Overview & History", href: "/about", desc: `Discover our ${new Date().getFullYear() - 2009}+ year legacy of academic excellence` },
      { name: "Vision & Mission", href: "/about/vision-mission", desc: "Our core pillars, philosophy, and strategic goals" },
      { name: "Leadership & Messages", href: "/about/leadership", desc: "Words from Chairman, Director & Founders" },
      { name: "Governing Body & Trust", href: "/about/governing-body", desc: "Global Nature Care Sangathan's Group of Institutions" },
      { name: "Approvals & Affiliations", href: "/about/affiliations", desc: "AICTE, RGPV Bhopal, RDVV Jabalpur & DTE MP" },
      { name: "Awards & Recognitions", href: "/about/achievements", desc: "Institutional milestones, ranks, and laurels" }
    ]
  },
  {
    title: "Academics",
    href: "/academics",
    megaMenu: true,
    categories: [
      {
        heading: "Engineering (B.Tech)",
        items: [
          { name: "Computer Science & Engineering", href: "/departments/computer-science", tag: "Most Popular" },
          { name: "CSE (AI & Machine Learning)", href: "/departments/aiml", tag: "New Age" },
          { name: "CSE (IoT & Cyber Security)", href: "/departments/cyber-security" },
          { name: "CSE (Data Science)", href: "/departments/data-science" },
          { name: "Civil Engineering", href: "/departments/civil-engineering" },
          { name: "Mechanical Engineering", href: "/departments/mechanical-engineering" },
          { name: "Electronics & Communication", href: "/departments/electronics-communication" }
        ]
      },
      {
        heading: "Postgraduate & Management",
        items: [
          { name: "Master of Business Administration (MBA)", href: "/departments/mba", tag: "RDVV Affiliated" },
          { name: "MBA (Hospital Administration)", href: "/departments/mba-hospital-admin" },
          { name: "M.Tech in Computer Science", href: "/academics/courses#mtech" },
          { name: "M.Tech in Structural Engineering", href: "/academics/courses#mtech" },
          { name: "M.Tech in Embedded Systems", href: "/academics/courses#mtech" },
           { name: "M.Tech in Data Sciences", href: "/academics/courses#mtech" }
        ]
      },
      {
        heading: "Diploma & Foundation",
        items: [
          { name: "Polytechnic Diploma (CS, Mech)", href: "/departments/polytechnic" },
          { name: "Applied Science & Humanities", href: "/departments/applied-science" },
          { name: "All Programmes Catalog", href: "/academics/courses" },
          { name: "Academic Calendar & Syllabus", href: "/downloads" }
        ]
      },
      {
      heading: "Learning Academies",
      items: [
        {
          name: "Learning Academies Overview",
          href: "/academics/learning-academies",
          tag: "Explore"
        },
        {
          name: "AWS Academy",
          href: "/academics/learning-academies#aws-academy"
        }
      ]
    }
    ]
  },
 {
  title: "Admissions",
  href: "/admissions",
  megaMenu: true,
  categories: [
    {
      heading: "Admission Information",
      items: [
        {
          name: "Admission Procedure",
          href: "/admissions",
          desc: "DTE MP counseling, CLC & direct entry steps"
        },
        {
          name: "Eligibility Criteria",
          href: "/admissions/eligibility",
          desc: "Requirements for B.Tech, M.Tech, MBA & Diploma"
        },
        {
          name: "Admission FAQs",
          href: "/admissions/faqs",
          desc: "Common questions regarding entrance, cutoff & seats"
        },
        {
          name: "Student Verification",
          href: "/student-verification"
        }
      ]
    },
    {
      heading: "Fees & Student Services",
      items: [
        {
          name: "Fee Structure & Scholarships",
          href: "/admissions/fees",
          desc: "Transparent fee schedules & state scholarships"
        },
        {
          name: "Education Loan Assistance",
          href: "/admissions/education-loan",
          desc: "Partner nationalized bank loan approvals"
        },
        {
          name: "Digital Payment",
          href: "/digital-payment",
          tag: "Online"
        },
        {
          name: "TCS Invigilator",
          href: "/tcs-invigilator"
        }
      ]
    },
    {
      heading: "Career & Opportunities",
      items: [
        {
          name: "Online Admission Enquiry",
          href: "/admissions/apply",
          desc: "Submit your details for expert counseling guidance",
          tag: "Apply Now"
        },
        {
          name: "Career",
          href: "/career"
        },
        {
          name: "Student Achievements",
          href: "/student-achievements"
        },
        {
          name: "Alumni",
          href: "/alumni"
        }
      ]
    },
    {
      heading: "News & Recognition",
      items: [
        {
          name: "Blogs",
          href: "/blogs"
        },
        {
          name: "NAAC Accredited",
          href: "/naac",
          tag: "Accredited"
        }
      ]
    }
  ]
},
  {
    title: "Placements",
    href: "/placements",
    items: [
      { name: "Placement Cell Overview", href: "/placements", desc: "Dedicated Corporate Resource Center & CRT" },
      { name: "Placement Statistics & Records", href: "/placements/statistics", desc: "Highest CTC ₹46.71 LPA & 1200+ annual offers" },
      { name: "Our Top Recruiters", href: "/placements/recruiters", desc: "250+ MNCs, IT giants, and core engineering brands" },
      { name: "Placement Team & Contact", href: "/placements/team", desc: "TPO coordinators, branch leads & student coordinators" },
      { name: "Training & Skill Development", href: "/placements/training", desc: "Aptitude, coding bootcamps, and soft skills training" }
    ]
  },
  {
    title: "Campus Life",
    href: "/campus",
    items: [
      { name: "Campus & Infrastructure", href: "/campus", desc: "45+ acre lush green campus in Jabalpur" },
      { name: "Central Automated Library", href: "/campus/library", desc: "50,000+ volumes, digital journals & reading hall" },
      { name: "Advanced Laboratories", href: "/campus/laboratories", desc: "State-of-the-art engineering & computing labs" },
      { name: "NCC (1 MP Armored Sqn)", href: "/campus/ncc", desc: "Military discipline, 'B' & 'C' certificate training" },
      { name: "Sports & Gymnasium", href: "/campus/sports", desc: "Outdoor sports arena, indoor courts & modern gym" },
      { name: "Cafeteria & Food Court", href: "/campus/cafeteria", desc: "Nutritious dining, bakery & student hangout zones" },
      { name: "Bus & Transportation Routes", href: "/campus/transport", desc: "Daily fleet covering every zone of Jabalpur" },
      { name: "Hostel & Medical Assistance", href: "/campus/hostel", desc: "Safe accommodation coordination & first-aid center" }
    ]
  },
  {
    title: "Events & Gallery",
    href: "/events",
    items: [
      { name: "College Events & Fests", href: "/events", desc: "Cultural fests, technical symposia & sports meets" },
      { name: "Grand Global Garba", href: "/events/global-garba", desc: "Mahakoshal's largest cultural spectacle (10,000+ attendees)" },
      { name: "Umang Annual Fest", href: "/events/umang-fest", desc: "Inter-collegiate youth extravaganza" },
      { name: "Photo & Video Gallery", href: "/gallery", desc: "Campus snapshots, labs, festivals & celebrations" }
    ]
  },
  {
    title: "Mandatory Info",
    href: "/mandatory-disclosures",
    items: [
      { name: "Mandatory Disclosures (AICTE)", href: "/mandatory-disclosures", desc: "Official compliance reports & EOA approvals" },
      { name: "Student Grievance & Redressal", href: "/student-support/grievance", desc: "Online grievance cell, ICC & Anti-Ragging" },
      { name: "Downloads & Documents", href: "/downloads", desc: "Academic calendars, brochures, and application forms" },
      { name: "Contact & Location", href: "/contact", desc: "Directions, helpline numbers & campus visit enquiry" }
    ]
  }
];

export const quickLinks = [
  { name: "DTE MP Counseling", href: "/admissions" },
  { name: "Placement Portal", href: "/placements" },
  { name: "Anti-Ragging Undertaking", href: "/student-support/grievance" },
  { name: "Apply for 2026-27", href: "/admissions/apply" },
  { name: "RGPV Portal", href: "https://www.rgpv.ac.in", external: true },
  { name: "Contact Campus", href: "/contact" }
];
