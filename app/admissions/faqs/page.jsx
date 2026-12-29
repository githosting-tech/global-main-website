import Link from "next/link";
import { 
  HelpCircle, ChevronRight, Phone, ArrowRight, 
  Home, Sparkles, MessageCircleQuestion, ShieldCheck, 
  GraduationCap, Award, CheckCircle2, Compass 
} from "lucide-react";
import { getCollegeData } from "@/services/contentService";
import JsonLd from "@/components/seo/JsonLd";
import { getPageSeo } from "@/lib/seo/pageMetadata";

export const metadata = getPageSeo("/admissions/faqs");

/* Decorative patterns (pure CSS matching your design system) */
const gridPattern = {
  backgroundImage:
    "linear-gradient(rgba(197,161,91,0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(197,161,91,0.14) 1px, transparent 1px)",
  backgroundSize: "44px 44px",
  maskImage: "radial-gradient(ellipse at 70% 40%, black 25%, transparent 75%)",
  WebkitMaskImage: "radial-gradient(ellipse at 70% 40%, black 25%, transparent 75%)"
};

const dotPattern = {
  backgroundImage: "radial-gradient(rgba(163,13,45,0.10) 1px, transparent 1px)",
  backgroundSize: "22px 22px"
};

const smallGrid = {
  backgroundImage:
    "linear-gradient(rgba(197,161,91,0.10) 1px, transparent 1px), linear-gradient(90deg, rgba(197,161,91,0.10) 1px, transparent 1px)",
  backgroundSize: "34px 34px"
};

const outlineText = {
  WebkitTextStroke: "1.5px rgba(231,201,135,0.30)",
  color: "transparent"
};

export default async function AdmissionFaqsPage() {
  const collegeData = await getCollegeData();
  const faqs = [
    {
      q: "What is the official college counseling code for DTE MP Online Counseling?",
      a: "The official DTE counseling code for Baderia Global Institute of Engineering & Management (Global Engineering College, Jabalpur) is 0188. Use this code during preference choice filling on dte.mponline.gov.in."
    },
    {
      q: "Can I get admission if I did not appear for JEE Main?",
      a: "Yes. While first preference in DTE counseling is given to candidates with valid JEE Main scores, non-JEE candidates can participate in subsequent rounds and College Level Counseling (CLC) based on their Class 12th PCM aggregate percentage."
    },
    {
      q: "What is the eligibility requirement for B.Tech CSE and specialized AI/ML courses?",
      a: "Candidates must have passed 10+2 Examination with Physics and Mathematics as compulsory subjects, plus Chemistry, Computer Science, or Biotechnology, securing at least 45% aggregate marks (40% for candidates belonging to SC, ST, and OBC of MP)."
    },
    {
      q: "Are government scholarships available for MP domicile students?",
      a: "Yes. Eligible SC, ST, and OBC students of Madhya Pradesh can avail 100% Tuition Fee Reimbursement under the Post-Matric Scholarship Scheme through the MPTAAS portal. The college scholarship cell assists with registration and document verification."
    },
    {
      q: "Does the college provide campus bus transportation across Jabalpur?",
      a: "Yes. The college operates an extensive fleet of over 30 GPS-tracked buses covering every major area of Jabalpur city including Wright Town, Gorakhpur, Cantt, Ranjhi, Adhartal, Vijay Nagar, and Patan Bypass."
    },
    {
      q: "What is the highest and average placement package recorded at Baderia Global?",
      a: "The highest package recorded is ₹46.71 LPA (with international offers of ₹45.10 LPA from Gitpod). The average package across engineering disciplines consistently stands at ₹4.8 LPA, with over 1,200 offers bagged annually."
    },
    {
      q: "Is hostel accommodation available for students coming from outside Jabalpur?",
      a: "Yes. The Student Welfare Cell coordinates safe, vetted hostel and PG lodging for boys and girls in prime residential areas of Jabalpur, complete with hygienic mess food, 24x7 security, and dedicated bus transit."
    },
    {
      q: "Are Diploma Polytechnic holders eligible for direct 2nd-year B.Tech admission?",
      a: "Yes. 3-year Engineering Diploma holders with at least 45% marks (40% for reserved category) can gain direct lateral entry into the 3rd Semester (2nd Year) of B.Tech through DTE Lateral Entry counseling."
    }
  ];

  const quickHighlights = [
    { label: "DTE Code", value: "0188" },
    { label: "Highest CTC", value: "₹46.71 LPA" },
    { label: "GPS Buses", value: "30+ Routes" }
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <>
      <JsonLd data={faqSchema} />
      {/* Hero animations (respect reduced motion) */}
      <style>{`
        @keyframes heroFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-7px); }
        }
        @keyframes heroFloatReverse {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(6px); }
        }
        @keyframes heroSpin { to { transform: rotate(360deg); } }
        @keyframes heroSpinReverse { to { transform: rotate(-360deg); } }
        @keyframes heroSweep {
          0% { transform: translateX(-120%) skewX(-20deg); }
          60%, 100% { transform: translateX(320%) skewX(-20deg); }
        }
        @keyframes heroPulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(231,201,135,0.5); }
          50% { box-shadow: 0 0 0 12px rgba(231,201,135,0); }
        }
        .hero-float { animation: heroFloat 5s ease-in-out infinite; }
        .hero-float-rev { animation: heroFloatReverse 6s ease-in-out infinite; }
        .hero-spin { animation: heroSpin 65s linear infinite; }
        .hero-spin-rev { animation: heroSpinReverse 45s linear infinite; }
        .hero-sweep { animation: heroSweep 4.5s ease-in-out infinite; }
        .hero-pulse { animation: heroPulse 2.8s ease-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .hero-float, .hero-float-rev, .hero-spin, .hero-spin-rev, .hero-sweep, .hero-pulse { animation: none; }
        }
      `}</style>

      {/* ================= SHOWSTOPPER COMPACT HERO ================= */}
      <header className="relative isolate overflow-hidden bg-[#1B0A10] text-white min-h-[355px] sm:min-h-[385px] lg:h-[385px] flex items-center py-8 lg:py-0">
        {/* Multi-layered luxury background */}
        <div className="absolute inset-0 -z-10" aria-hidden="true">
          <div className="absolute inset-0 bg-gradient-to-br from-[#2A0610] via-[#8C0B26] to-[#1B0A10]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(231,201,135,0.45),transparent_48%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_12%_95%,rgba(0,0,0,0.75),transparent_55%)]" />
          <div className="absolute inset-0" style={gridPattern} />

          {/* Diagonal champagne-gold light beams */}
          <div className="absolute -top-20 left-[36%] h-[155%] w-24 rotate-[20deg] bg-gradient-to-b from-[#E7C987]/28 via-[#E7C987]/5 to-transparent blur-xl" />
          <div className="absolute -top-20 left-[45%] h-[155%] w-7 rotate-[20deg] bg-gradient-to-b from-white/25 via-white/5 to-transparent blur-md" />
          <div className="absolute -top-20 right-[16%] h-[155%] w-16 rotate-[20deg] bg-gradient-to-b from-[#C5A15B]/20 via-transparent to-transparent blur-xl" />

          {/* Aurora glow blobs */}
          <div className="absolute -top-24 right-8 w-[380px] h-[380px] rounded-full bg-[#C5A15B]/25 blur-3xl" />
          <div className="absolute -bottom-32 -left-20 w-[340px] h-[340px] rounded-full bg-[#A30D2D]/55 blur-3xl" />

          {/* Dual counter-rotating gold celestial rings */}
          <svg
            className="hero-spin absolute -right-36 top-1/2 -translate-y-1/2 w-[540px] h-[540px] opacity-40 hidden md:block"
            viewBox="0 0 400 400"
            fill="none"
          >
            <circle cx="200" cy="200" r="195" stroke="#E7C987" strokeWidth="1" strokeDasharray="2 9" />
            <circle cx="200" cy="200" r="165" stroke="#C5A15B" strokeWidth="0.7" strokeDasharray="6 6" />
            <circle cx="395" cy="200" r="4" fill="#E7C987" />
            <circle cx="200" cy="5" r="3" fill="#fff" fillOpacity="0.85" />
          </svg>
          <svg
            className="hero-spin-rev absolute -right-20 top-1/2 -translate-y-1/2 w-[410px] h-[410px] opacity-30 hidden md:block"
            viewBox="0 0 400 400"
            fill="none"
          >
            <circle cx="200" cy="200" r="180" stroke="#E7C987" strokeWidth="0.9" strokeDasharray="1 8" />
            <circle cx="20" cy="200" r="3.5" fill="#C5A15B" />
          </svg>

          {/* Outlined architectural watermark */}
          <span
            className="absolute -bottom-6 left-4 sm:left-10 font-serif font-black leading-none select-none text-[82px] sm:text-[135px] lg:text-[175px] whitespace-nowrap"
            style={outlineText}
          >
            ANSWERS
          </span>
        </div>

        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-4">
              {/* Top Row: Breadcrumbs + Gold Sweep Badge */}
              <div className="flex flex-wrap items-center gap-2.5">
                <nav
                  aria-label="Breadcrumb"
                  className="inline-flex items-center gap-1.5 text-[11px] font-medium text-white/80 bg-white/10 backdrop-blur-md border border-white/15 rounded-full px-3.5 py-1.5"
                >
                  <Link href="/" className="flex items-center gap-1 hover:text-[#E7C987] transition-colors">
                    <Home className="w-3 h-3" /> Home
                  </Link>
                  <ChevronRight className="w-3 h-3 text-white/40" />
                  <Link href="/admissions" className="hover:text-[#E7C987] transition-colors">
                    Admissions
                  </Link>
                  <ChevronRight className="w-3 h-3 text-white/40" />
                  <span className="text-[#E7C987] font-semibold">FAQs</span>
                </nav>

                <span className="relative overflow-hidden inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#1B0A10] bg-gradient-to-r from-[#E7C987] via-[#C5A15B] to-[#E7C987] px-4 py-1.5 rounded-full shadow-lg shadow-[#C5A15B]/35">
                  <span className="hero-sweep absolute inset-y-0 left-0 w-10 bg-white/60 blur-sm" aria-hidden="true" />
                  <Sparkles className="relative w-3 h-3" />
                  <span className="relative">Clarifications</span>
                </span>
              </div>

              {/* Title */}
              <h1 className="font-serif font-extrabold leading-[1.06] tracking-tight text-2xl sm:text-4xl lg:text-[2.85rem]">
                <span className="bg-gradient-to-b from-white via-white to-[#F3DDE2] bg-clip-text text-transparent">
                  Frequently Asked Questions (FAQs)
                </span>
              </h1>

              {/* Gold divider */}
              <div className="flex items-center gap-2" aria-hidden="true">
                <span className="h-[3px] w-24 rounded-full bg-gradient-to-r from-[#E7C987] to-[#C5A15B]" />
                <span className="h-[3px] w-5 rounded-full bg-[#C5A15B]/70" />
                <span className="h-[3px] w-1.5 rounded-full bg-[#C5A15B]/40" />
              </div>

              {/* Subtitle */}
              <p className="max-w-xl text-xs sm:text-sm leading-relaxed text-white/85 border-l-2 border-[#E7C987]/75 pl-4 line-clamp-2">
                Clear answers to the most common inquiries regarding counseling schedules, seat reservation, tuition fee concessions, and campus facilities.
              </p>
            </div>

            {/* Right: Floating Glassmorphic Knowledge Hub Card */}
            <div className="lg:col-span-5 hidden lg:block" aria-hidden="true">
              <div className="relative ml-auto w-[340px]">
                {/* Floating top-right mini pill */}
                <div className="hero-float-rev absolute -top-4 -right-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#E7C987] to-[#C5A15B] text-[#1B0A10] px-3 py-1 text-[10px] font-extrabold shadow-lg shadow-black/40">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>{faqs.length} Verified Answers</span>
                </div>

                {/* Main Glassmorphic Card */}
                <div className="hero-float rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 p-4 shadow-2xl shadow-black/45 space-y-3.5">
                  <div className="flex items-center gap-3 border-b border-white/15 pb-3">
                    <span className="hero-pulse w-10 h-10 rounded-xl bg-gradient-to-br from-[#E7C987] to-[#B8903F] text-[#2A0610] flex items-center justify-center shadow-md shrink-0">
                      <MessageCircleQuestion className="w-5 h-5" />
                    </span>
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-[#E7C987] font-bold">
                        Candidate Helpdesk
                      </p>
                      <p className="text-xs font-serif font-bold text-white">
                        Instant Admission Insights
                      </p>
                    </div>
                  </div>

                  {/* Quick Highlight Chips */}
                  <div className="grid grid-cols-3 gap-2">
                    {quickHighlights.map((item, i) => (
                      <div
                        key={i}
                        className="rounded-xl bg-black/30 border border-white/10 px-2.5 py-2 text-center"
                      >
                        <p className="text-[11px] font-extrabold font-serif text-[#E7C987] leading-tight">
                          {item.value}
                        </p>
                        <p className="text-[9px] text-white/75 mt-0.5 font-medium">
                          {item.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Slanted bottom edge + glowing gold hairline */}
        <div className="absolute bottom-0 inset-x-0" aria-hidden="true">
          <div className="h-[2.5px] bg-gradient-to-r from-transparent via-[#E7C987] to-transparent" />
          <svg viewBox="0 0 1440 50" preserveAspectRatio="none" className="block w-full h-8 sm:h-11 text-white">
            <path fill="currentColor" d="M0,50 L0,30 L1440,0 L1440,50 Z" />
          </svg>
        </div>
      </header>

      {/* ================= CONTENT SECTION ================= */}
      <section className="relative overflow-hidden py-16 sm:py-20 bg-gradient-to-b from-white via-[#FDFBFB] to-white border-b border-gray-200">
        {/* Background decoration matching design system */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute inset-x-0 top-0 h-[480px] opacity-70" style={dotPattern} />
          <div className="absolute -top-32 -left-32 w-[420px] h-[420px] rounded-full bg-[#A30D2D]/10 blur-3xl" />
          <div className="absolute top-1/3 -right-40 w-[460px] h-[460px] rounded-full bg-[#C5A15B]/15 blur-3xl" />
          <div className="absolute bottom-0 left-1/4 w-[380px] h-[380px] rounded-full bg-[#A30D2D]/5 blur-3xl" />
          <HelpCircle
            className="absolute top-28 right-8 w-56 h-56 text-[#A30D2D]/[0.04] -rotate-12 hidden lg:block"
            strokeWidth={1}
          />
          <GraduationCap
            className="absolute bottom-32 left-4 w-52 h-52 text-[#C5A15B]/[0.07] rotate-6 hidden lg:block"
            strokeWidth={1}
          />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          {/* Section Header */}
          <div className="flex items-center gap-3.5 pb-4 border-b border-[#C5A15B]/30">
            <span className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#C5A15B] to-[#A8843E] text-white flex items-center justify-center shadow-lg shadow-[#C5A15B]/30 shrink-0">
              <Compass className="w-5 h-5" />
            </span>
            <div>
              <span className="text-xs font-bold text-[#A30D2D] uppercase tracking-[0.2em] block">
                Counseling & Campus Guide
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#242126] font-serif mt-0.5">
                Common Questions Answered
              </h2>
            </div>
          </div>

          {/* FAQ Cards */}
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="group relative overflow-hidden bg-gradient-to-br from-white via-[#FAF8F8] to-[#F9EDEF]/60 p-6 sm:p-7 rounded-3xl border border-gray-200/90 hover:border-[#A30D2D]/40 shadow-sm hover:shadow-xl hover:shadow-[#A30D2D]/10 hover:-translate-y-0.5 transition-all duration-300 space-y-3"
              >
                {/* Top hover accent sweep */}
                <span className="absolute top-0 left-0 h-1 w-0 group-hover:w-full bg-gradient-to-r from-[#A30D2D] via-[#C5A15B] to-[#A30D2D] transition-all duration-700" />
                <HelpCircle
                  className="pointer-events-none absolute -right-4 -bottom-4 w-24 h-24 text-[#A30D2D]/[0.04] group-hover:text-[#A30D2D]/[0.08] transition-colors"
                  strokeWidth={1.2}
                />

                <h3 className="relative text-sm sm:text-base font-bold text-[#242126] font-serif flex items-start justify-between gap-3">
                  <span className="flex items-start gap-3">
                    <span className="w-7 h-7 rounded-xl bg-gradient-to-br from-[#A30D2D] to-[#6E081E] text-[#E7C987] flex items-center justify-center font-serif font-black text-xs shrink-0 mt-0.5 shadow-sm">
                      Q
                    </span>
                    <span className="group-hover:text-[#A30D2D] transition-colors leading-snug pt-0.5">
                      {faq.q}
                    </span>
                  </span>
                  <span className="text-xs font-black font-serif text-[#C5A15B]/75 shrink-0 pt-1">
                    0{idx + 1}
                  </span>
                </h3>

                <p className="relative text-xs sm:text-sm text-[#77727A] leading-[1.8] pl-10">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>

          {/* Need more help banner */}
          <div className="relative overflow-hidden isolate rounded-[32px] border border-[#C5A15B]/50 bg-gradient-to-br from-[#3B0615] via-[#A30D2D] to-[#2A0610] text-white p-7 sm:p-10 text-center space-y-4 shadow-2xl shadow-[#A30D2D]/25">
            <div className="absolute inset-0 -z-10" aria-hidden="true">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(197,161,91,0.40),transparent_55%)]" />
              <div className="absolute inset-0 opacity-40" style={smallGrid} />
              <Phone className="absolute -right-6 -bottom-8 w-48 h-48 text-white/[0.06]" strokeWidth={1} />
            </div>

            <span className="text-[11px] font-bold uppercase tracking-wider text-[#2A0610] bg-gradient-to-r from-[#E7C987] to-[#C5A15B] px-3.5 py-1 rounded-full inline-flex items-center gap-1.5 shadow-md">
              <Sparkles className="w-3 h-3" />
              <span>24x7 Admission Desk</span>
            </span>

            <h4 className="text-xl sm:text-2xl font-black text-white font-serif">
              Have a Specific Question Not Listed Here?
            </h4>

            <p className="text-xs sm:text-sm text-white/85 max-w-lg mx-auto leading-relaxed">
              Our admission officers are on standby to address your individual academic requirements and branch counseling queries.
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href={`tel:${collegeData.contact.phones[0]}`}
                className="bg-gradient-to-r from-[#E7C987] to-[#C5A15B] hover:from-[#F0D699] hover:to-[#D1AE68] text-[#2A0610] font-extrabold text-xs py-3.5 px-6 rounded-xl shadow-xl shadow-black/30 transition-all hover:-translate-y-0.5 flex items-center gap-2"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Admission Helpline</span>
              </a>
              <Link
                href="/admissions/apply"
                className="group/btn bg-white/10 backdrop-blur border border-white/30 hover:bg-white hover:text-[#A30D2D] text-white font-bold text-xs py-3.5 px-6 rounded-xl transition-all inline-flex items-center gap-2"
              >
                <span>Submit Online Enquiry</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}