// Academy information for the Learning Academies page.
// Replace logo and workshop image paths with approved college assets when available.
// Course lists below describe learning areas; current batches, exam vouchers and fees
// should be confirmed with the relevant academy coordinator before publication.

export const learningAcademiesData = [
  {
    id: "aws-academy",
    name: "AWS Academy",
    shortName: "AWS",
    category: "Cloud Computing",
    logo: "/images/academies/logos/aws-academy.png",
    website: "https://aws.amazon.com/training/awsacademy/",
    introduction:
      "AWS Academy provides academic institutions with cloud-computing curriculum and learning resources designed to help students build practical knowledge of cloud technologies.",
    courses: ["Cloud Foundations", "Cloud Architecting", "Cloud Developing", "Machine Learning Foundations"],
    certifications: ["AWS Academy course completion credentials; industry certification preparation may be available separately."],
    eligibility: "Students from computing, IT and related engineering programmes; eligibility for a particular course depends on the current batch.",
    registration: "Contact the department or the designated AWS Academy faculty coordinator for the current course calendar, enrolment link and any certification-exam details.",
    benefits: ["Structured cloud-learning pathway", "Guided labs and practical exercises", "Exposure to AWS services and cloud architecture", "Preparation for further cloud certification"],
    gallery: [
      { image: "/images/academies/workshops/aws-workshop-1.webp", caption: "AWS Academy learning session" },
      { image: "/images/academies/workshops/aws-workshop-2.webp", caption: "Hands-on cloud workshop" },
    ],
    sourceNote: "AWS Academy is shown in the college's 2024–25 placement brochure and AWS Academy membership is documented in the college's EduSkills MoU report."
  },
  {
    id: "cisco-networking-academy",
    name: "Cisco Networking Academy",
    shortName: "CISCO",
    category: "Networking & Cybersecurity",
    logo: "/images/academies/logos/cisco-networking-academy.png",
    website: "https://www.netacad.com/",
    introduction:
      "Cisco Networking Academy offers technology education in networking, cybersecurity, programming and connected technologies through guided online learning and practical activities.",
    courses: ["Introduction to Cybersecurity", "Cybersecurity Essentials", "CCNA learning pathway", "Networking and programming essentials"],
    certifications: ["Course completion certificates; Cisco certification exams are separate and subject to the applicable exam requirements."],
    eligibility: "Students interested in networking, cybersecurity, IT infrastructure or programming. Individual course prerequisites may differ.",
    registration: "Ask the CSE department or Cisco Networking Academy faculty coordinator for the current class, learner-account and registration instructions.",
    benefits: ["Networking fundamentals", "Cybersecurity awareness and skills", "Practical network concepts", "A pathway towards industry-recognised Cisco certifications"],
    gallery: [{ image: "/images/academies/workshops/cisco-workshop-1.webp", caption: "Cisco Networking Academy workshop" }],
    sourceNote: "The college's signed EdCreate report documents Cisco Academy membership and lists cybersecurity, CCNA, networking and programming course areas."
  },
  {
    id: "microsoft",
    name: "Microsoft",
    shortName: "MS",
    category: "Productivity & Cloud",
    logo: "/images/academies/logos/microsoft.png",
    website: "https://learn.microsoft.com/training/",
    introduction:
      "Microsoft Learn provides self-paced and instructor-supported learning paths across cloud, developer tools, data, AI and workplace productivity technologies.",
    courses: ["Azure fundamentals learning paths", "AI and data fundamentals", "Developer tools and GitHub workflows", "Microsoft 365 productivity"],
    certifications: ["Microsoft role-based and fundamentals certification preparation; exam availability and fees are separate."],
    eligibility: "Open to students across relevant disciplines. Some advanced learning paths require prior programming, cloud or data knowledge.",
    registration: "Use Microsoft Learn to create a learner profile, then check with the college coordinator for any institute-led cohort or workshop.",
    benefits: ["Self-paced learning resources", "Hands-on technical modules", "Preparation for Microsoft credentials", "Skills relevant to cloud, AI, data and development"],
    gallery: [{ image: "/images/academies/workshops/microsoft-workshop-1.webp", caption: "Microsoft technology session" }],
    sourceNote: "Microsoft appears in the college's published academy-partner grid."
  },
  {
    id: "oracle",
    name: "Oracle Academy",
    shortName: "ORACLE",
    category: "Database & Software Development",
    logo: "/images/academies/logos/oracle.png",
    website: "https://academy.oracle.com/",
    introduction:
      "Oracle Academy supports computing education with curriculum, software, learning resources and hands-on opportunities in database and Java technologies.",
    courses: ["Database foundations", "SQL and database programming", "Java programming foundations", "Data management concepts"],
    certifications: ["Oracle Academy learning resources and course completion; Oracle professional certification exams are separate."],
    eligibility: "Students studying computer science, IT, data or related subjects. Course prerequisites depend on the selected learning path.",
    registration: "Contact the relevant department coordinator to confirm access to institutional resources and the current student enrolment process.",
    benefits: ["Database and SQL foundations", "Practice with industry tools", "Structured programming concepts", "Preparation for further Oracle learning and certification"],
    gallery: [{ image: "/images/academies/workshops/oracle-workshop-1.webp", caption: "Database and SQL training" }],
    sourceNote: "Oracle appears in the college's academy-partner grid; college faculty profiles also list Oracle Academy certifications."
  },
  {
    id: "github",
    name: "GitHub",
    shortName: "GITHUB",
    category: "Software Development",
    logo: "/images/academies/logos/github.png",
    website: "https://education.github.com/",
    introduction:
      "GitHub Education and GitHub's learning resources help students collaborate on code, manage projects and understand modern software-development workflows.",
    courses: ["Git and version-control fundamentals", "GitHub repositories and collaboration", "Issues, pull requests and code review", "GitHub Actions and CI/CD fundamentals"],
    certifications: ["Learning resources and student benefits; any third-party certification is subject to its own provider and terms."],
    eligibility: "Students learning programming, software engineering, web development or collaborative project work.",
    registration: "Create a GitHub account and review GitHub Education eligibility. Ask the college coordinator whether an institute-led session is scheduled.",
    benefits: ["Portfolio and project collaboration", "Version-control skills", "Team-based development practice", "Exposure to open-source workflows"],
    gallery: [{ image: "/images/academies/workshops/github-workshop-1.webp", caption: "Git and collaborative development session" }],
    sourceNote: "GitHub appears in the college's published academy-partner grid and a GitHub Club is listed in the same brochure."
  },
  {
    id: "codechef",
    name: "CodeChef",
    shortName: "CODECHEF",
    category: "Programming & Competitive Coding",
    logo: "/images/academies/logos/codechef.png",
    website: "https://www.codechef.com/",
    introduction:
      "CodeChef provides programming practice, contests and learning resources that help students strengthen problem-solving and competitive-programming skills.",
    courses: ["Programming fundamentals", "Data structures and algorithms practice", "Problem-solving tracks", "Timed coding contests"],
    certifications: ["Platform learning and contest achievements; availability of certificates depends on the specific programme or event."],
    eligibility: "Students interested in programming and algorithmic problem-solving. Beginners can start with foundational practice.",
    registration: "Create a CodeChef account and follow the department or student-club announcements for institute activities and contest participation.",
    benefits: ["Regular coding practice", "Algorithmic thinking", "Contest experience", "A public record of coding activity and progress"],
    gallery: [{ image: "/images/academies/workshops/codechef-workshop-1.webp", caption: "Competitive programming activity" }],
    sourceNote: "CodeChef appears in the college's published academy-partner grid."
  },
  {
    id: "palo-alto-networks",
    name: "Palo Alto Networks Cybersecurity Academy",
    shortName: "PALO ALTO",
    category: "Cybersecurity",
    logo: "/images/academies/logos/palo-alto-networks.png",
    website: "https://www.paloaltonetworks.com/cyberpedia",
    introduction:
      "Palo Alto Networks' cybersecurity learning ecosystem introduces learners to modern security concepts, threat awareness and network-security practices.",
    courses: ["Cybersecurity fundamentals", "Network security concepts", "Threat and vulnerability awareness", "Security operations fundamentals"],
    certifications: ["Academy course credentials and any vendor certification are distinct; confirm the current programme and exam route with the coordinator."],
    eligibility: "Students interested in cybersecurity, networking and information security. Prior networking knowledge may help for advanced topics.",
    registration: "Contact the CSE department or designated faculty coordinator to check current academy access, course availability and registration.",
    benefits: ["Security-first thinking", "Awareness of modern cyber threats", "Foundation in network protection", "Preparation for further cybersecurity study"],
    gallery: [{ image: "/images/academies/workshops/palo-alto-workshop-1.webp", caption: "Cybersecurity awareness workshop" }],
    sourceNote: "Palo Alto Networks Cybersecurity Academy appears in the college's partner grid and is included in the EduSkills membership report."
  },
  {
    id: "red-hat-academy",
    name: "Red Hat Academy",
    shortName: "RED HAT",
    category: "Linux & Enterprise Open Source",
    logo: "/images/academies/logos/red-hat-academy.png",
    website: "https://www.redhat.com/en/services/training-and-certification/red-hat-academy",
    introduction:
      "Red Hat Academy connects academic learning with enterprise open-source technologies, including Linux, automation, containers and cloud-native platforms.",
    courses: ["Linux system administration foundations", "Red Hat Enterprise Linux learning", "Containers and OpenShift fundamentals", "Automation concepts"],
    certifications: ["RHCSA preparation is documented in the college's EduSkills report; exam registration and certification are separate."],
    eligibility: "Students interested in Linux, system administration, cloud, DevOps and enterprise IT. Some advanced courses require Linux basics.",
    registration: "Contact the department coordinator to confirm the current Red Hat Academy learner account, course schedule and exam arrangements.",
    benefits: ["Hands-on Linux skills", "Enterprise open-source exposure", "System administration foundations", "Preparation for relevant Red Hat certification pathways"],
    gallery: [{ image: "/images/academies/workshops/red-hat-workshop-1.webp", caption: "Linux and open-source training" }],
    sourceNote: "Red Hat Academy is in the college's partner grid, its membership is documented in the EduSkills report, and Red Hat's official academy directory lists Global Engineering College, Jabalpur."
  },
  {
    id: "microchip-academic-program",
    name: "Microchip Academic Program",
    shortName: "MICROCHIP",
    category: "Embedded Systems & Electronics",
    logo: "/images/academies/logos/microchip.png",
    website: "https://www.microchip.com/en-us/about/corporate-responsibility/education",
    introduction:
      "Microchip's academic resources support electronics and embedded-systems education through microcontroller, embedded design and development learning materials.",
    courses: ["Microcontroller fundamentals", "Embedded C concepts", "Digital and embedded system design", "Microchip development tools"],
    certifications: ["Academic learning resources; confirm any current course certificate or assessment with the institute coordinator."],
    eligibility: "Students in electronics, electrical, computer and related engineering programmes, particularly those interested in embedded systems.",
    registration: "Contact the Electronics and Communication department or the academy coordinator for available resources, lab access and current activities.",
    benefits: ["Embedded-systems fundamentals", "Exposure to microcontroller platforms", "Practical electronics learning", "Support for hardware-oriented projects"],
    gallery: [{ image: "/images/academies/workshops/microchip-workshop-1.webp", caption: "Embedded systems practical session" }],
    sourceNote: "Microchip Academic Program appears in the college's partner grid and the EduSkills membership report."
  },
  {
    id: "juniper-networks",
    name: "Juniper Networks Academy",
    shortName: "JUNIPER",
    category: "Networking",
    logo: "/images/academies/logos/juniper-networks.png",
    website: "https://www.juniper.net/us/en/training.html",
    introduction:
      "Juniper learning resources introduce students to networking technologies, routing, switching and network operations.",
    courses: ["Networking fundamentals", "Routing and switching concepts", "Network operations", "Juniper technology learning paths"],
    certifications: ["Juniper learning and certification pathways; current academy course and exam availability should be confirmed."],
    eligibility: "Students interested in computer networks, IT infrastructure and network engineering. Foundational networking knowledge is useful.",
    registration: "Ask the CSE department or academy coordinator for current learner access, course batches and certification information.",
    benefits: ["Practical networking concepts", "Understanding of routing technologies", "Preparation for advanced networking study", "Industry-aligned network skills"],
    gallery: [{ image: "/images/academies/workshops/juniper-workshop-1.webp", caption: "Networking concepts workshop" }],
    sourceNote: "Juniper Networks appears in the college's partner grid and the EduSkills report documents a Juniper Networking Academy partnership."
  },
  {
    id: "blue-prism-university",
    name: "Blue Prism University",
    shortName: "BLUE PRISM",
    category: "Robotic Process Automation",
    logo: "/images/academies/logos/blue-prism.png",
    website: "https://university.blueprism.com/",
    introduction:
      "Blue Prism University offers learning resources around robotic process automation (RPA), helping learners understand how software robots automate business processes.",
    courses: ["RPA foundations", "Process automation concepts", "Digital workforce fundamentals", "Automation design concepts"],
    certifications: ["Blue Prism learning and certification pathways; current course and exam availability should be confirmed."],
    eligibility: "Students interested in automation, software, business processes and digital transformation. Basic programming or process knowledge can be helpful.",
    registration: "Contact the department coordinator to check current institutional access and the process for joining a Blue Prism learning pathway.",
    benefits: ["Understanding of RPA", "Process-analysis skills", "Exposure to enterprise automation", "Useful foundations for automation projects"],
    gallery: [{ image: "/images/academies/workshops/blue-prism-workshop-1.webp", caption: "RPA learning session" }],
    sourceNote: "Blue Prism University appears in the college's partner grid and the EduSkills membership report."
  },
  {
    id: "celonis-academy",
    name: "Celonis Academy",
    shortName: "CELONIS",
    category: "Process Mining & Analytics",
    logo: "/images/academies/logos/celonis.png",
    website: "https://academy.celonis.com/",
    introduction:
      "Celonis Academy provides learning resources in process mining and process intelligence, helping learners understand and analyse how business processes operate.",
    courses: ["Process mining fundamentals", "Process data and analysis", "Process intelligence concepts", "Celonis platform learning paths"],
    certifications: ["Celonis Academy learning paths and credentials; current badge or certification requirements are defined by Celonis."],
    eligibility: "Students interested in data analytics, business processes, information systems and digital transformation.",
    registration: "Create or access a Celonis Academy learner account and contact the faculty coordinator for any institute-led cohort or workshop.",
    benefits: ["Data-driven process understanding", "Exposure to process mining", "Analytical problem-solving", "Skills relevant to business and technology roles"],
    gallery: [{ image: "/images/academies/workshops/celonis-workshop-1.webp", caption: "Process mining and analytics session" }],
    sourceNote: "Celonis appears in the college's partner grid and faculty certification information; its academy membership is also listed in the EduSkills report."
  },
  {
    id: "coding-ninjas",
    name: "Coding Ninjas",
    shortName: "CODING NINJAS",
    category: "Programming & Career Skills",
    logo: "/images/academies/logos/coding-ninjas.png",
    website: "https://www.codingninjas.com/",
    introduction:
      "Coding Ninjas offers structured programming and technology courses with guided practice, projects and career-oriented learning resources.",
    courses: ["Data structures and algorithms", "Full-stack web development", "Programming fundamentals", "Interview preparation"],
    certifications: ["Course completion certificates may be offered for eligible programmes; details depend on the selected course."],
    eligibility: "Students interested in software development and programming. Course-specific prerequisites and fees may apply.",
    registration: "Check the official Coding Ninjas website for current courses and enrolment. Contact the college coordinator for any institute-specific programme.",
    benefits: ["Structured coding practice", "Project-based learning", "Interview preparation", "A guided route to strengthen development skills"],
    gallery: [{ image: "/images/academies/workshops/coding-ninjas-workshop-1.webp", caption: "Programming workshop" }],
    sourceNote: "Coding Ninjas appears in the college's published academy-partner grid."
  },
  {
    id: "alteryx-academy",
    name: "Alteryx Academy",
    shortName: "ALTERYX",
    category: "Data Analytics",
    logo: "/images/academies/logos/alteryx.png",
    website: "https://community.alteryx.com/t5/Alteryx-Academy/ct-p/alteryx-academy",
    introduction:
      "Alteryx Academy provides learning resources for analytics automation, data preparation and workflow-based data analysis.",
    courses: ["Data analytics fundamentals", "Data preparation and blending", "Workflow automation", "Analytics workflow design"],
    certifications: ["Alteryx learning badges and certification pathways; check the official academy for current requirements."],
    eligibility: "Students interested in data analytics, business intelligence and data-driven problem-solving. Basic spreadsheet or data concepts are useful.",
    registration: "Register through Alteryx Community and Academy resources; ask the faculty coordinator about any institute-led sessions.",
    benefits: ["Hands-on analytics workflows", "Data preparation skills", "Automation of repeatable analysis", "Foundation for analytics-focused roles"],
    gallery: [{ image: "/images/academies/workshops/alteryx-workshop-1.webp", caption: "Data analytics workshop" }],
    sourceNote: "Alteryx appears in the college's published academy-partner grid and its academy membership is listed in the EduSkills report."
  }
];

export const academyGallery = [
  { image: "/images/academies/workshops/aws-workshop-1.webp", title: "Cloud learning session", academy: "AWS Academy" },
  { image: "/images/academies/workshops/cisco-workshop-1.webp", title: "Networking workshop", academy: "Cisco Networking Academy" },
  { image: "/images/academies/workshops/red-hat-workshop-1.webp", title: "Linux hands-on training", academy: "Red Hat Academy" },
];
