import Link from "next/link";
import { 
  CheckCircle2, ArrowRight, FileText, Phone, 
  HelpCircle, Sparkles, ShieldCheck, Download, AlertCircle,
  Home, ChevronRight, Building2, GraduationCap, Users, BadgeCheck, Landmark
} from "lucide-react";
import { getCollegeData } from "@/services/contentService";
import { getPageSeo } from "@/lib/seo/pageMetadata";

export const metadata = getPageSeo("/admissions");

/* Decorative patterns (pure CSS) */
const gridPattern = {
  backgroundImage:
    "linear-gradient(rgba(197,161,91,0.13) 1px, transparent 1px), linear-gradient(90deg, rgba(197,161,91,0.13) 1px, transparent 1px)",
  backgroundSize: "48px 48px",
  maskImage: "radial-gradient(ellipse at 70% 40%, black 20%, transparent 70%)",
  WebkitMaskImage: "radial-gradient(ellipse at 70% 40%, black 20%, transparent 70%)"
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
  WebkitTextStroke: "1.5px rgba(231,201,135,0.35)",
  color: "transparent"
};

export default async function AdmissionsPage() {
  const collegeData = await getCollegeData();
  const steps = [
    {
      step: "01",
      title: "Online DTE Registration & Choice Filling",
      desc: "Register on the Directorate of Technical Education (DTE) Madhya Pradesh portal (dte.mponline.gov.in). Select Baderia Global Institute of Engineering & Management (Code: 0188) as your priority college."
    },
    {
      step: "02",
      title: "Document Verification at Nodal Center",
      desc: "Get your original 10th, 12th mark sheets, JEE Main scorecard, domicile, and category certificates verified at the authorized help center on campus."
    },
    {
      step: "03",
      title: "Seat Allotment & Provisional Letter",
      desc: "Upon release of DTE counseling rounds, download your provisional allotment letter for your preferred engineering branch or MBA specialization."
    },
    {
      step: "04",
      title: "Physical Reporting at Campus & Fee Submission",
      desc: "Report to the Admission Cell at Global Square, Patan Bypass with required original documents and photographs to secure and confirm your admission."
    }
  ];

  const documents = [
    "DTE MP Online Seat Allotment Letter (Original + 3 copies)",
    "JEE Main / CMAT Scorecard (if applicable)",
    "Class 10th (High School) Mark Sheet & Certificate (Proof of Date of Birth)",
    "Class 12th (Higher Secondary) Mark Sheet (Physics, Chemistry & Maths)",
    "Graduation Mark Sheets & Degree Certificate (For M.Tech / MBA Applicants)",
    "Transfer Certificate (TC) & Character Certificate (Original from previous institution)",
    "Migration Certificate (Original for CBSE / ICSE / Other State Board candidates)",
    "M.P. Domicile / Resident Certificate (Mandatory for State Quota / Scholarships)",
    "Caste Certificate (SC / ST / OBC Non-Creamy Layer) issued by competent SDM/Tehsildar",
    "Current Family Income Certificate (For scholarship & fee concession eligibility)",
    "Aadhaar Card of Candidate & Father / Mother",
    "Recent Passport Size Color Photographs (6 copies with white background)"
  ];

  /* Icons for the 4 steps (visual only) */
  const stepIcons = [FileText, ShieldCheck, Download, Building2];

  return (
    <>
      {/* Hero animations (respect reduced motion) */}
      <style>{`
        @keyframes heroFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes heroSpin { to { transform: rotate(360deg); } }
        @keyframes heroSweep {
          0% { transform: translateX(-120%) skewX(-20deg); }
          60%, 100% { transform: translateX(320%) skewX(-20deg); }
        }
        @keyframes heroPulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(231,201,135,0.55); }
          50% { box-shadow: 0 0 0 14px rgba(231,201,135,0); }
        }
        .hero-float { animation: heroFloat 6s ease-in-out infinite; }
        .hero-spin { animation: heroSpin 70s linear infinite; }
        .hero-sweep { animation: heroSweep 4.5s ease-in-out infinite; }
        .hero-pulse { animation: heroPulse 2.8s ease-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .hero-float, .hero-spin, .hero-sweep, .hero-pulse { animation: none; }
        }
      `}</style>

      {/* ================= PREMIUM HERO ================= */}
      <header className="relative isolate overflow-hidden bg-[#1B0A10] text-white">
        {/* Layered background */}
        <div className="absolute inset-0 -z-10" aria-hidden="true">
          <div className="absolute inset-0 bg-gradient-to-br from-[#2A0610] via-[#8C0B26] to-[#2A0610]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(197,161,91,0.40),transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_10%_100%,rgba(0,0,0,0.65),transparent_55%)]" />
          <div className="absolute inset-0" style={gridPattern} />

          {/* Diagonal gold light beams */}
          <div className="absolute -top-20 left-[38%] h-[140%] w-24 rotate-[18deg] bg-gradient-to-b from-[#E7C987]/25 via-[#E7C987]/5 to-transparent blur-xl" />
          <div className="absolute -top-20 left-[48%] h-[140%] w-10 rotate-[18deg] bg-gradient-to-b from-white/15 via-white/5 to-transparent blur-lg" />

          {/* Aurora blobs */}
          <div className="absolute -top-28 right-10 w-[460px] h-[460px] rounded-full bg-[#C5A15B]/25 blur-3xl" />
          <div className="absolute -bottom-40 -left-24 w-[420px] h-[420px] rounded-full bg-[#A30D2D]/50 blur-3xl" />

          {/* Rotating gold orbit */}
          <svg
            className="hero-spin absolute -right-52 top-1/2 -translate-y-1/2 w-[720px] h-[720px] opacity-40 hidden md:block"
            viewBox="0 0 400 400"
            fill="none"
          >
            <circle cx="200" cy="200" r="195" stroke="#E7C987" strokeWidth="1" strokeDasharray="2 10" />
            <circle cx="200" cy="200" r="155" stroke="#C5A15B" strokeWidth="0.8" strokeDasharray="1 7" />
            <circle cx="200" cy="200" r="115" stroke="#fff" strokeOpacity="0.2" strokeWidth="0.8" />
            <circle cx="395" cy="200" r="4" fill="#E7C987" />
            <circle cx="200" cy="45" r="3" fill="#fff" fillOpacity="0.7" />
          </svg>

          {/* Huge outlined year watermark */}
          <span
            className="absolute -bottom-10 left-4 sm:left-10 font-serif font-black leading-none select-none text-[110px] sm:text-[190px] lg:text-[260px] whitespace-nowrap"
            style={outlineText}
          >
            2026-27
          </span>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-32 sm:pt-20 sm:pb-40">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
            {/* Left content */}
            <div className="lg:col-span-7 space-y-7">
              {/* Breadcrumbs */}
              <nav aria-label="Breadcrumb" className="inline-flex flex-wrap items-center gap-1.5 text-xs font-medium text-white/70 bg-white/10 backdrop-blur-md border border-white/15 rounded-full px-4 py-2">
                <Link href="/" className="flex items-center gap-1 hover:text-[#E7C987] transition-colors">
                  <Home className="w-3.5 h-3.5" /> Home
                </Link>
                <ChevronRight className="w-3.5 h-3.5 text-white/40" />
                <Link href="/admissions" className="hover:text-[#E7C987] transition-colors">
                  Admissions
                </Link>
                <ChevronRight className="w-3.5 h-3.5 text-white/40" />
                <span className="text-[#E7C987] font-semibold">Admission Procedure</span>
              </nav>

              {/* Badge with light sweep */}
              <div>
                <span className="relative overflow-hidden inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#1B0A10] bg-gradient-to-r from-[#E7C987] via-[#C5A15B] to-[#E7C987] px-5 py-2 rounded-full shadow-lg shadow-[#C5A15B]/40">
                  <span className="hero-sweep absolute inset-y-0 left-0 w-10 bg-white/60 blur-sm" aria-hidden="true" />
                  <Sparkles className="relative w-3.5 h-3.5" />
                  <span className="relative">Admissions 2026-27</span>
                </span>
              </div>

              {/* Title */}
              <h1 className="font-serif font-extrabold leading-[1.06] tracking-tight text-4xl sm:text-5xl lg:text-6xl xl:text-[4rem]">
                <span className="bg-gradient-to-b from-white via-white to-[#F3DDE2] bg-clip-text text-transparent">
                  Admission Procedure &amp; Counseling Guidelines
                </span>
              </h1>

              {/* Gold divider */}
              <div className="flex items-center gap-2" aria-hidden="true">
                <span className="h-[3px] w-24 rounded-full bg-gradient-to-r from-[#E7C987] to-[#C5A15B]" />
                <span className="h-[3px] w-5 rounded-full bg-[#C5A15B]/70" />
                <span className="h-[3px] w-1.5 rounded-full bg-[#C5A15B]/40" />
              </div>

              {/* Subtitle */}
              <p className="max-w-xl text-sm sm:text-base leading-[1.9] text-white/85 border-l-2 border-[#E7C987]/70 pl-5">
                Step-by-step roadmap for securing enrollment in B.Tech, M.Tech, MBA, and Polytechnic Diploma programs at Baderia Global Engineering College.
              </p>
            </div>

            {/* Right: glowing step path (decorative icons only) */}
            <div className="lg:col-span-5 relative hidden lg:block" aria-hidden="true">
              <div className="relative mx-auto w-[340px] py-4">
                {/* vertical glowing line */}
                <span className="absolute left-[39px] top-10 bottom-10 w-[2px] bg-gradient-to-b from-[#E7C987] via-[#C5A15B]/60 to-transparent" />

                <div className="space-y-5">
                  {stepIcons.map((Icon, i) => (
                    <div
                      key={i}
                      className="hero-float relative flex items-center gap-4 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl shadow-black/30 pl-3 pr-5 py-3"
                      style={{
                        animationDelay: `${i * 0.9}s`,
                        marginLeft: i % 2 === 0 ? 0 : 34
                      }}
                    >
                      <span
                        className={`relative w-14 h-14 shrink-0 rounded-xl flex items-center justify-center ${
                          i === 0
                            ? "hero-pulse bg-gradient-to-br from-[#E7C987] to-[#B8903F] text-[#2A0610]"
                            : "bg-[#A30D2D]/80 border border-[#E7C987]/50 text-[#E7C987]"
                        }`}
                      >
                        <Icon className="w-6 h-6" strokeWidth={1.7} />
                      </span>
                      <div className="flex-1 space-y-2">
                        <span className="block h-2 w-24 rounded-full bg-white/50" />
                        <span className="block h-2 w-16 rounded-full bg-white/20" />
                      </div>
                      <CheckCircle2 className="w-5 h-5 text-[#E7C987]" />
                    </div>
                  ))}
                </div>

                <GraduationCap
                  className="absolute -right-14 -bottom-6 w-28 h-28 text-[#E7C987]/20"
                  strokeWidth={1}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Slanted bottom edge + gold line */}
        <div className="absolute bottom-0 inset-x-0" aria-hidden="true">
          <div className="h-[3px] bg-gradient-to-r from-transparent via-[#E7C987] to-transparent" />
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="block w-full h-12 sm:h-20 text-white">
            <path fill="currentColor" d="M0,80 L0,48 L1440,0 L1440,80 Z" />
          </svg>
        </div>
      </header>

      {/* ================= CONTENT ================= */}
      <section className="relative overflow-hidden py-20 bg-gradient-to-b from-white via-[#FDFBFB] to-white border-b border-gray-200">
        {/* Background decoration */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute inset-x-0 top-0 h-[480px] opacity-70" style={dotPattern} />
          <div className="absolute -top-32 -left-32 w-[420px] h-[420px] rounded-full bg-[#A30D2D]/10 blur-3xl" />
          <div className="absolute top-1/3 -right-40 w-[460px] h-[460px] rounded-full bg-[#C5A15B]/15 blur-3xl" />
          <div className="absolute bottom-0 left-1/4 w-[380px] h-[380px] rounded-full bg-[#A30D2D]/5 blur-3xl" />
          <GraduationCap className="absolute top-40 right-8 w-60 h-60 text-[#A30D2D]/[0.04] -rotate-12 hidden lg:block" strokeWidth={1} />
          <FileText className="absolute bottom-32 left-4 w-56 h-56 text-[#C5A15B]/[0.07] rotate-6 hidden lg:block" strokeWidth={1} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          
          {/* Top Banner: Free DTE Help Center on Campus */}
          <div className="relative overflow-hidden isolate bg-gradient-to-br from-[#3B0615] via-[#A30D2D] to-[#2A0610] text-white p-7 sm:p-10 rounded-[32px] border border-[#C5A15B]/50 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl shadow-[#A30D2D]/25">
            <div className="absolute inset-0 -z-10" aria-hidden="true">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(197,161,91,0.40),transparent_55%)]" />
              <div className="absolute inset-0 opacity-40" style={smallGrid} />
              <HelpCircle className="absolute -right-8 -bottom-10 w-64 h-64 text-white/[0.06]" strokeWidth={1} />
            </div>

            <div className="space-y-3 flex-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#2A0610] bg-gradient-to-r from-[#E7C987] to-[#C5A15B] px-3.5 py-1 rounded-full inline-flex items-center gap-1.5 shadow-md">
                <Sparkles className="w-3 h-3" />
                Free Candidate Facilitation Desk
              </span>
              <h2 className="text-xl sm:text-3xl font-black text-white font-serif leading-tight">
                Need Help with DTE MP Online Registration &amp; Choice Filling?
              </h2>
              <p className="text-xs sm:text-sm text-white/80 leading-[1.8] max-w-2xl">
                Visit the authorized Campus Admission Cell at Patan Bypass, Jabalpur. Our counseling experts will assist you with free online registration, preference choice-filling, and document verification.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
              <Link
                href="/admissions/apply"
                className="group/btn w-full sm:w-auto bg-gradient-to-r from-[#E7C987] to-[#C5A15B] hover:from-[#F0D699] hover:to-[#D1AE68] text-[#2A0610] font-extrabold text-xs py-3.5 px-6 rounded-xl shadow-xl shadow-black/30 transition-all hover:-translate-y-0.5 text-center inline-flex items-center justify-center gap-2"
              >
                Apply Online Now
                <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              </Link>
              <a
                href={`tel:${collegeData.contact.phones[0]}`}
                className="w-full sm:w-auto bg-white/10 backdrop-blur border border-white/30 hover:bg-white hover:text-[#A30D2D] text-white font-bold text-xs py-3.5 px-5 rounded-xl transition-all text-center flex items-center justify-center gap-1.5"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Helpline</span>
              </a>
            </div>
          </div>

          {/* 4 Step Process Grid */}
          <div className="space-y-10">
            <div className="flex items-center gap-4 pb-5 border-b border-[#C5A15B]/30">
              <span className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#C5A15B] to-[#A8843E] text-white flex items-center justify-center shadow-lg shadow-[#C5A15B]/30">
                <ShieldCheck className="w-6 h-6" />
              </span>
              <div className="max-w-2xl">
                <span className="text-xs font-bold text-[#A30D2D] uppercase tracking-[0.2em] block">
                  Structured Counseling Stages
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#242126] font-serif mt-1">
                  4 Steps to Secure Your Seat
                </h2>
              </div>
            </div>

            <div className="relative">
              {/* connecting line on large screens */}
              <span className="hidden lg:block absolute top-[58px] left-[12%] right-[12%] h-[2px] bg-gradient-to-r from-[#A30D2D]/30 via-[#C5A15B] to-[#A30D2D]/30" aria-hidden="true" />

              <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
                {steps.map((st, idx) => {
                  const StepIcon = stepIcons[idx];
                  return (
                    <div
                      key={idx}
                      className="group relative overflow-hidden bg-gradient-to-br from-white via-[#FAF8F8] to-[#F9EDEF]/70 p-7 pt-8 rounded-3xl border border-gray-200/90 hover:border-[#A30D2D]/40 shadow-sm hover:shadow-2xl hover:shadow-[#A30D2D]/10 hover:-translate-y-2 transition-all duration-500 space-y-4"
                    >
                      <span className="absolute top-0 left-0 h-1 w-0 group-hover:w-full bg-gradient-to-r from-[#A30D2D] via-[#C5A15B] to-[#A30D2D] transition-all duration-700" />
                      <StepIcon
                        className="absolute -right-6 -bottom-6 w-32 h-32 text-[#A30D2D]/[0.05] group-hover:text-[#A30D2D]/[0.09] group-hover:scale-110 group-hover:-rotate-6 transition-all duration-700"
                        strokeWidth={1.2}
                      />
                      <span className="absolute -top-10 -left-10 w-32 h-32 rounded-full bg-[#C5A15B]/15 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                      <div className="relative flex items-center justify-between">
                        <span className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#A30D2D] to-[#6E081E] text-white flex items-center justify-center shadow-lg shadow-[#A30D2D]/30 ring-4 ring-white group-hover:scale-105 group-hover:rotate-3 transition-transform duration-500">
                          <StepIcon className="w-6 h-6" />
                        </span>
                        <span className="text-4xl font-black text-[#C5A15B]/70 group-hover:text-[#A30D2D] font-serif transition-colors">
                          {st.step}
                        </span>
                      </div>
                      <h3 className="relative text-sm font-bold text-[#242126] leading-snug font-serif group-hover:text-[#A30D2D] transition-colors">
                        {st.title}
                      </h3>
                      <p className="relative text-xs text-[#77727A] leading-relaxed">
                        {st.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Alternative Entry Routes: CLC & Institutional Seats */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            <div className="group relative overflow-hidden p-7 rounded-3xl bg-white border border-[#C5A15B]/40 hover:border-[#A30D2D]/40 shadow-lg shadow-[#A30D2D]/5 hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 space-y-4">
              <span className="absolute left-0 top-0 h-full w-1.5 bg-gradient-to-b from-[#A30D2D] via-[#C5A15B] to-[#A30D2D]" />
              <Users className="pointer-events-none absolute -right-6 -top-6 w-40 h-40 text-[#A30D2D]/[0.05] group-hover:text-[#A30D2D]/[0.09] group-hover:rotate-6 transition-all duration-700" strokeWidth={1} />
              <div className="relative flex items-center gap-4">
                <span className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#A30D2D] to-[#6E081E] text-white flex items-center justify-center shadow-lg shadow-[#A30D2D]/30">
                  <Users className="w-6 h-6" />
                </span>
                <span className="text-xs font-bold uppercase tracking-wider bg-[#F9EDEF] text-[#A30D2D] border border-[#A30D2D]/15 px-3 py-1 rounded-full inline-block">
                  Alternative Route 01
                </span>
              </div>
              <h3 className="relative text-xl font-bold text-[#242126] font-serif">
                College Level Counseling (CLC)
              </h3>
              <p className="relative text-xs sm:text-[13px] text-[#77727A] leading-[1.9]">
                Vacant seats remaining after centralized DTE counseling rounds are filled directly through College Level Counseling (CLC). Candidates must report in person with qualifying Class 12th marks or JEE rankings for on-the-spot merit allotment.
              </p>
              <Link href="/admissions/apply" className="relative inline-flex items-center gap-2 text-xs font-bold text-[#A30D2D] pt-1">
                <span className="group-hover:underline underline-offset-4">Register for Upcoming CLC Rounds</span>
                <span className="w-6 h-6 rounded-full bg-[#A30D2D] text-white flex items-center justify-center group-hover:translate-x-1.5 transition-transform duration-300">
                  <ArrowRight className="w-3 h-3" />
                </span>
              </Link>
            </div>

            <div className="group relative overflow-hidden p-7 rounded-3xl bg-white border border-[#C5A15B]/40 hover:border-[#A30D2D]/40 shadow-lg shadow-[#A30D2D]/5 hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 space-y-4">
              <span className="absolute left-0 top-0 h-full w-1.5 bg-gradient-to-b from-[#C5A15B] via-[#A30D2D] to-[#C5A15B]" />
              <BadgeCheck className="pointer-events-none absolute -right-6 -top-6 w-40 h-40 text-[#A30D2D]/[0.05] group-hover:text-[#A30D2D]/[0.09] group-hover:rotate-6 transition-all duration-700" strokeWidth={1} />
              <div className="relative flex items-center gap-4">
                <span className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#C5A15B] to-[#A8843E] text-white flex items-center justify-center shadow-lg shadow-[#C5A15B]/30">
                  <BadgeCheck className="w-6 h-6" />
                </span>
                <span className="text-xs font-bold uppercase tracking-wider bg-[#F9EDEF] text-[#A30D2D] border border-[#A30D2D]/15 px-3 py-1 rounded-full inline-block">
                  Alternative Route 02
                </span>
              </div>
              <h3 className="relative text-xl font-bold text-[#242126] font-serif">
                Institutional Preference Seats (IPS)
              </h3>
              <p className="relative text-xs sm:text-[13px] text-[#77727A] leading-[1.9]">
                As per DTE Madhya Pradesh norms, a designated quota of Institutional Preference Seats is available for meritorious candidates seeking direct branch reservation based on qualifying high school PCM aggregate.
              </p>
              <Link href="/admissions/apply" className="relative inline-flex items-center gap-2 text-xs font-bold text-[#A30D2D] pt-1">
                <span className="group-hover:underline underline-offset-4">Check IPS Seat Availability</span>
                <span className="w-6 h-6 rounded-full bg-[#A30D2D] text-white flex items-center justify-center group-hover:translate-x-1.5 transition-transform duration-300">
                  <ArrowRight className="w-3 h-3" />
                </span>
              </Link>
            </div>
          </div>

          {/* Required Documents Checklist */}
          <div className="relative overflow-hidden rounded-[32px] border border-[#C5A15B]/30 bg-gradient-to-br from-[#FAF8F8] via-white to-[#F9EDEF] p-7 sm:p-10 space-y-8 shadow-xl shadow-[#A30D2D]/5">
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
              <div className="absolute inset-0 opacity-60" style={smallGrid} />
              <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#A30D2D]/10 blur-3xl" />
              <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#C5A15B]/20 blur-3xl" />
              <Landmark className="absolute right-8 top-6 w-44 h-44 text-[#A30D2D]/[0.05]" strokeWidth={1} />
            </div>

            <div className="relative flex items-start gap-4">
              <span className="w-12 h-12 shrink-0 rounded-2xl bg-gradient-to-br from-[#242126] to-[#A30D2D] text-[#E7C987] flex items-center justify-center shadow-lg shadow-[#A30D2D]/25">
                <FileText className="w-6 h-6" />
              </span>
              <div>
                <span className="text-xs font-bold text-[#A30D2D] uppercase tracking-[0.2em] block">
                  Mandatory Documentation
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-[#242126] font-serif mt-1">
                  Checklist of Documents Required at Physical Reporting
                </h3>
                <span className="block h-[3px] w-20 rounded-full bg-gradient-to-r from-[#A30D2D] to-[#C5A15B] mt-2" aria-hidden="true" />
                <p className="text-xs text-[#77727A] mt-3 inline-flex items-start gap-2 bg-[#F9EDEF]/80 border border-[#A30D2D]/15 rounded-xl px-3.5 py-2">
                  <AlertCircle className="w-4 h-4 text-[#A30D2D] shrink-0 mt-px" />
                  <span>Please bring original documents for in-person verification along with 3 sets of self-attested photocopies.</span>
                </p>
              </div>
            </div>

            <div className="relative grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {documents.map((doc, dIdx) => (
                <div
                  key={dIdx}
                  className="group bg-white/90 backdrop-blur p-4 rounded-2xl border border-gray-200/80 hover:border-[#A30D2D]/40 hover:shadow-lg hover:shadow-[#A30D2D]/10 hover:-translate-y-0.5 transition-all duration-300 flex items-start gap-3 text-xs text-gray-700"
                >
                  <span className="w-7 h-7 shrink-0 rounded-lg bg-[#F9EDEF] text-[#A30D2D] flex items-center justify-center group-hover:bg-[#A30D2D] group-hover:text-white transition-colors duration-300">
                    <CheckCircle2 className="w-4 h-4" />
                  </span>
                  <span className="pt-0.5 leading-relaxed">{doc}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>
    </>
  );
}