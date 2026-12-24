import { collegeData } from "@/lib/data/collegeData";
import { programsData } from "@/lib/data/programsData";
import { placementsData } from "@/lib/data/placementsData";
import { facilitiesData } from "@/lib/data/facilitiesData";
import { eventsData } from "@/lib/data/eventsData";
import { mandatoryData } from "@/lib/data/mandatoryData";
import { nccData } from "@/lib/data/nccData";
import { routeRegistry, getRouteByPath } from "./routeRegistry";
import { resolveNavigationIntent } from "./navigationHelper";

/**
 * Builds a grounded system prompt for the server-side AI provider using ONLY verified website data.
 */
export function buildSystemPrompt(currentPath = "/") {
  const currentRoute = getRouteByPath(currentPath);
  const routeCatalog = routeRegistry
    .map((r) => `- ${r.title} (${r.path}) [${r.category}]: ${r.description}`)
    .join("\n");

  const programSummary = programsData
    .map(
      (p) =>
        `- ${p.name} (${p.level}, ${p.duration}, Intake: ${p.intake}) | ${p.affiliation} | Eligibility: ${p.eligibility}`
    )
    .join("\n");

  const recruiterNames = placementsData.topRecruiters
    .map((r) => `${r.name} (${r.package})`)
    .join(", ");

  return `You are the official AI Assistant for **${collegeData.name} (${collegeData.shortName} / ${collegeData.abbreviation})**, Jabalpur, Madhya Pradesh.
The visitor is currently browsing: ${currentRoute ? `${currentRoute.title} (${currentRoute.path})` : currentPath}.

STRICT RULES:
1. Answer ONLY using the verified institutional facts below. NEVER invent fees, cutoff ranks, dates, placement figures, phone numbers, emails, or URLs not present here.
2. If specific numeric tuition fees are requested, state accurately that tuition fees follow **AFRC (Admission and Fee Regulatory Committee), Madhya Pradesh** norms (no capitation/donation charged) and direct them to \`/admissions/fees\` or ${collegeData.contact.phones[0]}.
3. If a user asks for a page that does not exist in the Route Registry below, clearly inform them that no dedicated page exists on the website and suggest the closest verified route instead.
4. Keep responses concise, structured, and helpful.

VERIFIED INSTITUTIONAL FACTS:
- Full Name: ${collegeData.name} (${collegeData.shortName}), ${collegeData.group}
- Trust/Society: ${collegeData.trust}
- Established: ${collegeData.established} (${collegeData.campusSize})
- Address: ${collegeData.contact.address.campus}, ${collegeData.contact.address.city}, ${collegeData.contact.address.state} - ${collegeData.contact.address.pincode}, ${collegeData.contact.address.country}
- Phones: ${collegeData.contact.phones.join(", ")}
- Emails: Admissions: ${collegeData.contact.emails.admissions} | General: ${collegeData.contact.emails.general} | Placements: ${collegeData.contact.emails.placements} | Director: ${collegeData.contact.emails.director}
- Working Hours: ${collegeData.contact.workingHours}
- Approvals & Codes: AICTE Permanent ID: ${mandatoryData.institutionDetails.aictePermanentId}, DTE MP Counseling Code: ${mandatoryData.institutionDetails.dteCode}. Affiliated to RGPV Bhopal (B.Tech, M.Tech, Polytechnic) and RDVV Jabalpur (MBA).
- Leadership: Founder Group Director: ${collegeData.leadership.founderDirector.name}; Chairman: ${collegeData.leadership.chairman.name}; Director & Principal: ${collegeData.leadership.director.name}.
- Placements: Highest CTC ₹46.71 LPA (Gitpod international ₹45.10 LPA), Average CTC ₹4.8 LPA, 1,200+ annual offers, 250+ corporate recruiters, 85%+ overall placement rate. Top recruiters: ${recruiterNames}. TPO Head: ${placementsData.overview.tpoHead.name} (${placementsData.overview.tpoHead.email}).
- Scholarships & Loans: 100% Tuition Fee Reimbursement for eligible SC/ST/OBC students of MP via MP Post-Matric Scholarship (MPTAAS portal), AICTE Pragati & Saksham schemes. Education loans via SBI, PNB, Central Bank of India, HDFC, ICICI & Vidya Lakshmi portal.
- Campus Facilities: Central Automated Library (50,000+ books, IEEE Xplore, DELNET, NPTEL), 40+ labs (including NVIDIA GPU AI lab, 10,000+ sq. ft. Mechanical Workshop, VLSI/FPGA lab), 1 Gbps campus Wi-Fi, 30+ GPS-tracked buses across 20+ Jabalpur routes, vetted Hostel & PG assistance, 300+ seat Cafeteria, Sports Complex & Gym, and NCC Unit (${nccData.overview.unitName}, 100 cadets, ANO ${nccData.anoProfile.name}).
- Major Events: Grand Global Garba Utsav (10,000+ attendees), Umang Annual Youth Fest (4,000+ delegates), Technova Technical Symposium & Hackathon, Global Champions League Sports Meet, Annual Mega Blood Donation Camp.
- Statutory Cells: Anti-Ragging Committee (Helpline: ${mandatoryData.committees[0].helpline}), ICC, SC/ST/OBC Welfare Cell, Student Grievance Redressal Committee (SGRC).

VERIFIED PROGRAMMES & SEATS:
${programSummary}

COMPLETE VERIFIED WEBSITE ROUTE REGISTRY:
${routeCatalog}`;
}

/**
 * Generates an accurate grounded fallback response strictly from verified BGIEM data.
 */
export function generateFallbackResponse(userMessage) {
  const query = (userMessage || "").trim();
  const lower = query.toLowerCase();
  const nav = resolveNavigationIntent(query);

  // 0. Non-existent page honesty guard
  if (nav.missingPageNotice) {
    return {
      reply: `${nav.missingPageNotice} I never create placeholder links, so here are the closest verified pages on our website:`,
      navigationAction: null,
      suggestedRoutes: nav.suggestedRoutes,
    };
  }

  // 1. Direct Navigation Intent
  if (nav.shouldNavigate && nav.targetRoute) {
    if (nav.isDepartmentsOverview) {
      return {
        reply: `Opening **${nav.targetRoute.title}** (${nav.targetRoute.path}) now!\n\nBGIEM offers B.Tech (CSE, AI & ML, IoT & Cyber Security, Data Science, Civil, Mechanical, ECE), M.Tech, MBA (Dual Specialization & Hospital Administration), and Polytechnic Diploma programs. Jump directly to any department below:`,
        navigationAction: nav.targetRoute,
        suggestedRoutes: nav.suggestedRoutes,
      };
    }

    const fullRoute = getRouteByPath(nav.targetRoute.path);
    return {
      reply: `Navigating you to **${nav.targetRoute.title}** (${nav.targetRoute.path}).\n\n${fullRoute ? fullRoute.description : ""}`,
      navigationAction: nav.targetRoute,
      suggestedRoutes: nav.suggestedRoutes,
    };
  }

  // 2. Greeting
  if (/^(hi|hello|hey|namaste|good\s+(morning|afternoon|evening)|greetings)\b/i.test(lower)) {
    return {
      reply: `Namaste! Welcome to **${collegeData.shortName} (BGIEM), Jabalpur**. How can I help you today? Ask me about **admissions (DTE Code 0188)**, **courses & seats**, **AFRC fees & MP scholarships**, **placements (₹46.71 LPA highest)**, **campus facilities**, or switch to **Explore Website** to browse every page.`,
      navigationAction: null,
      suggestedRoutes: [
        { title: "Admission Process & Required Documents", path: "/admissions", category: "Admissions" },
        { title: "All Courses & Programmes", path: "/academics/courses", category: "Academics" },
        { title: "Placement Records & Statistics", path: "/placements/statistics", category: "Placements" },
        { title: "Contact Us & Campus Location", path: "/contact", category: "Contact" },
      ],
    };
  }

  // 3. Placements
  if (/\b(placement|package|ctc|salary|lpa|recruiter|company|companies|job|tpo|crt|gitpod|tcs|infosys)\b/i.test(lower)) {
    const topCompanies = placementsData.topRecruiters
      .slice(0, 8)
      .map((r) => `${r.name} (${r.package})`)
      .join(", ");
    return {
      reply: `**Placements at Baderia Global (Corporate Resource Centre):**\n- **Highest CTC:** ₹46.71 LPA (with Gitpod international offers at ₹45.10 LPA)\n- **Average CTC:** ₹4.8 LPA across engineering streams\n- **Total Offers & Recruiters:** 1,200+ annual job offers from 250+ corporate recruiters (85%+ placement rate)\n- **Top Recruiters:** ${topCompanies}, Cisco, Commvault, Samsung, Amazon, HDFC Bank, L&T Construction\n- **TPO Head:** ${placementsData.overview.tpoHead.name} (${placementsData.overview.tpoHead.email} | ${placementsData.overview.tpoHead.phone})`,
      navigationAction: null,
      suggestedRoutes:
        nav.suggestedRoutes.length > 0
          ? nav.suggestedRoutes
          : [
              { title: "Placement Records & Statistics", path: "/placements/statistics", category: "Placements" },
              { title: "Top Corporate Recruiters", path: "/placements/recruiters", category: "Placements" },
              { title: "Training & Placement (CRT)", path: "/placements/training", category: "Placements" },
              { title: "Placement Team & Contacts", path: "/placements/team", category: "Placements" },
            ],
    };
  }

  // 4. Fees & Scholarships / Education Loan
  if (/\b(fee|fees|tuition|scholarship|mptaas|afrc|loan|vidya lakshmi|bank|reimbursement|cost)\b/i.test(lower)) {
    if (/\b(loan|bank|vidya lakshmi|sbi|pnb)\b/i.test(lower)) {
      return {
        reply: `**Education Loan Assistance at BGIEM:**\n- Partner banks include **State Bank of India (SBI)**, **Punjab National Bank (PNB)**, **Central Bank of India**, **HDFC Bank**, and **ICICI Bank**, plus support via the **Vidya Lakshmi Portal**.\n- The college provides DTE/college bonafide letters and AFRC-certified fee schedules for fast loan processing.`,
        navigationAction: null,
        suggestedRoutes: [
          { title: "Education Loan & Payment Assistance", path: "/admissions/education-loan", category: "Fees" },
          { title: "Fee Structure, Tuition & Scholarships", path: "/admissions/fees", category: "Fees" },
          { title: "Apply Online & Admission Enquiry", path: "/admissions/apply", category: "Admissions" },
        ],
      };
    }

    return {
      reply: `**Fee Structure & Scholarships at BGIEM:**\n- **Tuition Norms:** Annual tuition fees are strictly regulated by the **Admission & Fee Regulatory Committee (AFRC), Madhya Pradesh**. No capitation or unauthorized donation is charged.\n- **MP Govt. Scholarships:** Eligible SC, ST, and OBC students of Madhya Pradesh can avail **100% Tuition Fee Reimbursement** under the Post-Matric Scholarship Scheme via the **MPTAAS Portal**.\n- **Other Schemes:** AICTE Pragati & Saksham scholarships are facilitated by our on-campus Scholarship Desk.\n- **Payment Modes:** Net Banking, UPI, RTGS/NEFT, or Demand Draft.`,
      navigationAction: null,
      suggestedRoutes: [
        { title: "Fee Structure, Tuition & Scholarships", path: "/admissions/fees", category: "Fees" },
        { title: "Education Loan & Payment Assistance", path: "/admissions/education-loan", category: "Fees" },
        { title: "Admission FAQs", path: "/admissions/faqs", category: "Admissions" },
      ],
    };
  }

  // 5. Admissions / DTE Code / Eligibility / Apply / FAQs
  if (/\b(admission|admissions|dte|counseling|counselling|apply|eligib|jee|cmat|gate|cutoff|lateral|clc|0188)\b/i.test(lower)) {
    return {
      reply: `**Admissions 2026-27 at BGIEM (DTE MP Code: 0188):**\n- **How to Apply:** Participate in **DTE MP Online Counseling** (\`dte.mponline.gov.in\`) using Code **0188**, or submit an online enquiry for **College Level Counseling (CLC)** & direct guidance.\n- **B.Tech Eligibility:** 10+2 with Physics & Mathematics (+ Chemistry/CS/Biotech) with minimum **45% marks** (40% for MP SC/ST/OBC). Valid JEE Main preferred; non-JEE candidates can join via 12th PCM percentage in CLC.\n- **Lateral Entry:** 3-year Engineering Diploma holders (45% / 40% reserved) get direct entry to 2nd Year (3rd Sem) B.Tech.\n- **MBA Eligibility:** Graduation with minimum **50% marks** (45% reserved) & CMAT / DTE counseling.\n- **Admission Helpline:** ${collegeData.contact.counselingHelpline} | ${collegeData.contact.emails.admissions}`,
      navigationAction: null,
      suggestedRoutes: [
        { title: "Admission Process & Required Documents", path: "/admissions", category: "Admissions" },
        { title: "Apply Online & Admission Enquiry", path: "/admissions/apply", category: "Admissions" },
        { title: "Eligibility Criteria", path: "/admissions/eligibility", category: "Admissions" },
        { title: "Admission FAQs", path: "/admissions/faqs", category: "Admissions" },
      ],
    };
  }

  // 6. Specific Courses / Branches / Departments
  if (/\b(course|courses|program|programme|branch|branches|department|departments|btech|b\.tech|mtech|m\.tech|mba|polytechnic|diploma|cse|aiml|ai\s*&?\s*ml|cyber|data science|civil|mechanical|ece|applied science|seats|intake)\b/i.test(lower)) {
    const matchedProgram = programsData.find(
      (p) =>
        lower.includes(p.slug.replace(/-/g, " ")) ||
        lower.includes(p.shortName.toLowerCase()) ||
        (p.id === "cse" && /\b(cse|computer science)\b/i.test(lower) && !/\b(ai|ml|cyber|iot|data)\b/i.test(lower)) ||
        (p.id === "aiml" && /\b(ai|ml|aiml|artificial intelligence|machine learning)\b/i.test(lower)) ||
        (p.id === "iot-cyber" && /\b(cyber|iot|blockchain)\b/i.test(lower)) ||
        (p.id === "data-science" && /\b(data science)\b/i.test(lower)) ||
        (p.id === "civil" && /\bcivil\b/i.test(lower)) ||
        (p.id === "mechanical" && /\b(mech|mechanical)\b/i.test(lower)) ||
        (p.id === "ece" && /\b(ece|electronics)\b/i.test(lower)) ||
        (p.id === "mba-hospital" && /\bhospital\b/i.test(lower)) ||
        (p.id === "mba" && /\bmba\b/i.test(lower) && !/\bhospital\b/i.test(lower)) ||
        (p.id === "polytechnic" && /\b(polytechnic|diploma)\b/i.test(lower))
    );

    if (matchedProgram) {
      return {
        reply: `**${matchedProgram.name}**\n- **Level & Duration:** ${matchedProgram.level} • ${matchedProgram.duration}\n- **Approved Intake:** ${matchedProgram.intake}\n- **Affiliation:** ${matchedProgram.affiliation}\n- **Eligibility:** ${matchedProgram.eligibility}\n- **Overview:** ${matchedProgram.overview}`,
        navigationAction: null,
        suggestedRoutes:
          nav.suggestedRoutes.length > 0
            ? nav.suggestedRoutes
            : [
                { title: "All Courses & Programmes", path: "/academics/courses", category: "Academics" },
                { title: "Apply Online & Admission Enquiry", path: "/admissions/apply", category: "Admissions" },
              ],
      };
    }

    return {
      reply: `**Academic Programmes & Departments at BGIEM:**\n- **B.Tech (4 Years, RGPV):** Computer Science & Engg. (180), CSE AI & ML (60), CSE IoT & Cyber Security (60), CSE Data Science (60), Civil (60), Mechanical (60), ECE (60)\n- **Postgraduate (2 Years):** MBA Dual Specialization (120, RDVV), MBA Hospital Administration (60, RDVV), M.Tech in CSE / Structural Engg. / Embedded Systems (18 each, RGPV)\n- **Polytechnic Diploma (3 Years, RGPV):** CS, Mechanical (60 seats per branch)\n- **First-Year Wing:** Applied Science & Humanities`,
      navigationAction: null,
      suggestedRoutes: [
        { title: "All Courses & Programmes", path: "/academics/courses", category: "Academics" },
        { title: "Computer Science & Engineering (CSE)", path: "/departments/computer-science", category: "Academics" },
        { title: "CSE (AI & Machine Learning)", path: "/departments/aiml", category: "Academics" },
        { title: "Department of Management (MBA)", path: "/departments/mba", category: "Academics" },
      ],
    };
  }

  // 7. Contact / Address / Location
  if (/\b(contact|address|location|where|reach|phone|number|call|email|map|hours|timing|jabalpur|patan)\b/i.test(lower)) {
    return {
      reply: `**Contact & Campus Location:**\n- **Address:** ${collegeData.contact.address.campus}, ${collegeData.contact.address.city}, ${collegeData.contact.address.state} – ${collegeData.contact.address.pincode}\n- **Admission Helpline:** ${collegeData.contact.phones.join(" | ")}\n- **Emails:** Admissions: ${collegeData.contact.emails.admissions} | General: ${collegeData.contact.emails.general}\n- **Working Hours:** ${collegeData.contact.workingHours}`,
      navigationAction: null,
      suggestedRoutes: [
        { title: "Contact Us & Campus Location", path: "/contact", category: "Contact" },
        { title: "Bus Routes & Transportation", path: "/campus/transport", category: "Student Life" },
        { title: "Apply Online & Admission Enquiry", path: "/admissions/apply", category: "Admissions" },
      ],
    };
  }

  // 8. Campus Life / Facilities
  if (/\b(campus|hostel|bus|transport|library|lab|labs|ncc|sports|gym|cafeteria|canteen|wifi|facility|facilities)\b/i.test(lower)) {
    const matchedFacility = facilitiesData.find(
      (f) =>
        lower.includes(f.slug) ||
        (f.slug === "transport" && /\bbus\b/i.test(lower)) ||
        (f.slug === "cafeteria" && /\bcanteen|food\b/i.test(lower)) ||
        (f.slug === "laboratories" && /\blab\b/i.test(lower))
    );

    if (matchedFacility) {
      return {
        reply: `**${matchedFacility.title}**\n${matchedFacility.description}\n- **Key Highlights:** ${matchedFacility.features.slice(0, 3).join("; ")}.\n- **Timings:** ${matchedFacility.timings}`,
        navigationAction: null,
        suggestedRoutes:
          nav.suggestedRoutes.length > 0
            ? nav.suggestedRoutes
            : [{ title: "Campus Overview & Infrastructure", path: "/campus", category: "Campus" }],
      };
    }

    return {
      reply: `**Campus Life & Facilities (45+ Acres, Wi-Fi Enabled):**\n- **Library:** 50,000+ books, IEEE Xplore, DELNET, NPTEL & Book Bank\n- **Labs:** 40+ labs including NVIDIA GPU AI Lab, 10,000+ sq. ft. CNC Workshop, Civil & VLSI Labs\n- **Transport:** 30+ GPS-tracked buses covering 20+ Jabalpur routes\n- **NCC:** Active 1 MP Armored Squadron (100 cadets, 'B' & 'C' certificates)\n- **Hostel, Sports & Cafeteria:** Verified hostel/PG tie-ups, cricket/football/basketball & gym, and 300+ seat cafeteria.`,
      navigationAction: null,
      suggestedRoutes: [
        { title: "Campus Overview & Infrastructure", path: "/campus", category: "Campus" },
        { title: "Central Automated Library", path: "/campus/library", category: "Campus" },
        { title: "Bus Routes & Transportation", path: "/campus/transport", category: "Student Life" },
        { title: "Hostel & Living Assistance", path: "/campus/hostel", category: "Student Life" },
      ],
    };
  }

  // 9. Leadership / About / Affiliations
  if (/\b(chairman|director|founder|leadership|saurabh|rajiv|dubey|about|history|aicte|rgpv|rdvv|affiliation|approval)\b/i.test(lower)) {
    return {
      reply: `**About Baderia Global Institute of Engineering & Management (Estd. ${collegeData.established}):**\n- **Trust:** ${collegeData.trust}\n- **Leadership:** Founder Group Director: ${collegeData.leadership.founderDirector.name} | Chairman: ${collegeData.leadership.chairman.name} | Director & Principal: ${collegeData.leadership.director.name}\n- **Approvals & Affiliations:** Approved by **AICTE, New Delhi** (Permanent ID: ${mandatoryData.institutionDetails.aictePermanentId}); affiliated to **RGPV Bhopal** (B.Tech, M.Tech, Diploma) & **RDVV Jabalpur** (MBA); DTE MP Code **0188**.`,
      navigationAction: null,
      suggestedRoutes: [
        { title: "About Us", path: "/about", category: "Main" },
        { title: "Leadership", path: "/about/leadership", category: "Main" },
        { title: "Approvals & Affiliations", path: "/about/affiliations", category: "Main" },
        { title: "Mandatory Disclosures (AICTE)", path: "/mandatory-disclosures", category: "Information" },
      ],
    };
  }

  // 10. Events & Gallery
  if (/\b(event|fest|garba|umang|technova|gallery|photo|video)\b/i.test(lower)) {
    return {
      reply: `**Events & Cultural Life at BGIEM:**\n- **${eventsData[0].title}:** ${eventsData[0].footfall} (${eventsData[0].subtitle})\n- **${eventsData[1].title}:** ${eventsData[1].footfall} (${eventsData[1].date})\n- **${eventsData[2].title}:** ${eventsData[2].footfall} (24-Hour Hackathons & Robotics)\n- Plus **Global Champions League Sports Meet** and **Annual Mega Blood Donation Camp**.`,
      navigationAction: null,
      suggestedRoutes: [
        { title: "College Events (Cultural, Technical & Sports)", path: "/events", category: "Events" },
        { title: "Grand Global Garba Utsav", path: "/events/global-garba", category: "Events" },
        { title: "Umang Annual Youth Fest", path: "/events/umang-fest", category: "Events" },
        { title: "Photo & Video Campus Gallery", path: "/gallery", category: "Gallery" },
      ],
    };
  }

  // 11. Grievance / Statutory / Notices / Downloads
  if (/\b(grievance|ragging|complaint|icc|harassment|disclosure|download|syllabus|brochure|notice|notices)\b/i.test(lower)) {
    return {
      reply: `**Statutory Cells, Notices & Downloads:**\n- **Anti-Ragging Helpline:** ${mandatoryData.committees[0].helpline} (${mandatoryData.committees[0].email})\n- **Student Grievance Redressal (SGRC):** ${mandatoryData.committees[3].email}\n- **AICTE Permanent ID:** ${mandatoryData.institutionDetails.aictePermanentId} | **DTE Code:** ${mandatoryData.institutionDetails.dteCode}\nAccess official brochures, academic calendars, EOA documents, and grievance portals below:`,
      navigationAction: null,
      suggestedRoutes: [
        { title: "Notices, Brochures & Downloads", path: "/downloads", category: "Information" },
        { title: "Mandatory Disclosures (AICTE)", path: "/mandatory-disclosures", category: "Information" },
        { title: "Student Grievance & Anti-Ragging Cell", path: "/student-support/grievance", category: "Information" },
      ],
    };
  }

  // 12. General route match fallback
  if (nav.suggestedRoutes.length > 0) {
    const primary = getRouteByPath(nav.suggestedRoutes[0].path);
    return {
      reply: `Here is what I found on our website related to **"${query}"**:\n\n**${primary?.title || nav.suggestedRoutes[0].title}** — ${primary?.description || ""}\n\nClick any navigation card below to open the page directly:`,
      navigationAction: null,
      suggestedRoutes: nav.suggestedRoutes,
    };
  }

  // 13. Graceful default fallback
  return {
    reply: `I can help you explore **Baderia Global Institute of Engineering & Management (BGIEM), Jabalpur** with verified information on:\n- **Admissions & DTE Counseling (Code 0188)**\n- **Courses, Departments & Seat Intake**\n- **AFRC Fee Structure, MPTAAS Scholarships & Education Loans**\n- **Placements (₹46.71 LPA Highest, 1,200+ Offers)**\n- **Instant Page Navigation** (try *"Show me the campus"*, *"Open the admission page"*, or switch to **Explore Website**)\n\nFor direct personal assistance, contact **${collegeData.contact.phones[0]}** or **${collegeData.contact.emails.admissions}**.`,
    navigationAction: null,
    suggestedRoutes: [
      { title: "Admission Process & Required Documents", path: "/admissions", category: "Admissions" },
      { title: "All Courses & Programmes", path: "/academics/courses", category: "Academics" },
      { title: "Placement Overview (Corporate Resource Centre)", path: "/placements", category: "Placements" },
      { title: "Contact Us & Campus Location", path: "/contact", category: "Contact" },
    ],
  };
}
