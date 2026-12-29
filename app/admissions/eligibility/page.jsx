import Link from "next/link";
import { 
  CheckCircle2, ArrowRight, ShieldCheck, GraduationCap, 
  AlertCircle, Home, ChevronRight, Sparkles, Award, 
  BookOpen, Layers, BadgeCheck 
} from "lucide-react";
import { getPrograms } from "@/services/contentService";
import { getPageSeo } from "@/lib/seo/pageMetadata";

export const metadata = getPageSeo("/admissions/eligibility");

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
  WebkitTextStroke: "1.5px rgba(231,201,135,0.28)",
  color: "transparent"
};

export default async function EligibilityPage() {
  const programsData = await getPrograms();
  const heroStandards = [
    { icon: ShieldCheck, title: "AICTE & DTE MP", sub: "Approved Norms" },
    { icon: Award, title: "RGPV Affiliated", sub: "Official Curriculum" },
    { icon: Layers, title: "UG • PG • Diploma", sub: "All Entry Levels" }
  ];

  return (
    <>
      {/* Hero animations (respect reduced motion) */}
      <style>{`
        @keyframes heroFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        @keyframes heroSpin { to { transform: rotate(360deg); } }
        @keyframes heroSpinReverse { to { transform: rotate(-360deg); } }
        @keyframes heroSweep {
          0% { transform: translateX(-120%) skewX(-20deg); }
          60%, 100% { transform: translateX(320%) skewX(-20deg); }
        }
        @keyframes heroPulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(231,201,135,0.45); }
          50% { box-shadow: 0 0 0 10px rgba(231,201,135,0); }
        }
        .hero-float { animation: heroFloat 5.5s ease-in-out infinite; }
        .hero-spin { animation: heroSpin 65s linear infinite; }
        .hero-spin-rev { animation: heroSpinReverse 45s linear infinite; }
        .hero-sweep { animation: heroSweep 4.5s ease-in-out infinite; }
        .hero-pulse { animation: heroPulse 3s ease-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .hero-float, .hero-spin, .hero-spin-rev, .hero-sweep, .hero-pulse { animation: none; }
        }
      `}</style>

      {/* ================= ULTRA-PREMIUM COMPACT HERO ================= */}
      <header className="relative isolate overflow-hidden bg-[#1B0A10] text-white min-h-[355px] sm:min-h-[385px] lg:h-[385px] flex items-center py-8 lg:py-0">
        {/* Multi-layered luxury background */}
        <div className="absolute inset-0 -z-10" aria-hidden="true">
          <div className="absolute inset-0 bg-gradient-to-br from-[#2A0610] via-[#8C0B26] to-[#1B0A10]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_82%_20%,rgba(231,201,135,0.42),transparent_48%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_15%_95%,rgba(0,0,0,0.72),transparent_55%)]" />
          <div className="absolute inset-0" style={gridPattern} />

          {/* Diagonal gold & prism light beams */}
          <div className="absolute -top-20 left-[38%] h-[150%] w-24 rotate-[20deg] bg-gradient-to-b from-[#E7C987]/25 via-[#E7C987]/5 to-transparent blur-xl" />
          <div className="absolute -top-20 left-[47%] h-[150%] w-6 rotate-[20deg] bg-gradient-to-b from-white/20 via-white/5 to-transparent blur-md" />
          <div className="absolute -top-20 right-[18%] h-[150%] w-16 rotate-[20deg] bg-gradient-to-b from-[#C5A15B]/20 via-transparent to-transparent blur-xl" />

          {/* Aurora glow orbs */}
          <div className="absolute -top-24 right-10 w-[380px] h-[380px] rounded-full bg-[#C5A15B]/25 blur-3xl" />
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
            <circle cx="200" cy="5" r="3" fill="#fff" fillOpacity="0.8" />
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
            className="absolute -bottom-6 left-4 sm:left-10 font-serif font-black leading-none select-none text-[80px] sm:text-[135px] lg:text-[175px] whitespace-nowrap"
            style={outlineText}
          >
            CRITERIA
          </span>
        </div>

        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-4">
              {/* Top Row: Breadcrumbs + Sweeping Gold Badge */}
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
                  <span className="text-[#E7C987] font-semibold">Eligibility Criteria</span>
                </nav>

                <span className="relative overflow-hidden inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#1B0A10] bg-gradient-to-r from-[#E7C987] via-[#C5A15B] to-[#E7C987] px-4 py-1.5 rounded-full shadow-lg shadow-[#C5A15B]/35">
                  <span className="hero-sweep absolute inset-y-0 left-0 w-10 bg-white/60 blur-sm" aria-hidden="true" />
                  <Sparkles className="relative w-3 h-3" />
                  <span className="relative">Admissions 2026-27</span>
                </span>
              </div>

              {/* Title */}
              <h1 className="font-serif font-extrabold leading-[1.06] tracking-tight text-2xl sm:text-4xl lg:text-[2.85rem]">
                <span className="bg-gradient-to-b from-white via-white to-[#F3DDE2] bg-clip-text text-transparent">
                  Programme Eligibility Criteria
                </span>
              </h1>

              {/* Gold accent divider */}
              <div className="flex items-center gap-2" aria-hidden="true">
                <span className="h-[3px] w-24 rounded-full bg-gradient-to-r from-[#E7C987] to-[#C5A15B]" />
                <span className="h-[3px] w-5 rounded-full bg-[#C5A15B]/70" />
                <span className="h-[3px] w-1.5 rounded-full bg-[#C5A15B]/40" />
              </div>

              {/* Subtitle */}
              <p className="max-w-xl text-xs sm:text-sm leading-relaxed text-white/85 border-l-2 border-[#E7C987]/75 pl-4 line-clamp-2">
                Official academic entry standards, entrance exam score guidelines, and reservation policies across all engineering, postgraduate, and diploma degrees.
              </p>
            </div>

            {/* Right: Layered Glassmorphic Academic Standards Stack */}
            <div className="lg:col-span-5 hidden lg:block" aria-hidden="true">
              <div className="relative ml-auto w-[345px] space-y-2.5">
                {heroStandards.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={idx}
                      className="hero-float flex items-center justify-between gap-3.5 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 px-4 py-2.5 shadow-xl shadow-black/35"
                      style={{
                        animationDelay: `${idx * 0.7}s`,
                        marginLeft: idx === 1 ? "22px" : "0px"
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                            idx === 0
                              ? "hero-pulse bg-gradient-to-br from-[#E7C987] to-[#B8903F] text-[#2A0610]"
                              : "bg-[#A30D2D]/85 border border-[#E7C987]/40 text-[#E7C987]"
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </span>
                        <div>
                          <p className="text-xs font-serif font-bold text-white leading-tight">
                            {item.title}
                          </p>
                          <p className="text-[10px] text-[#E7C987]/85 font-medium">
                            {item.sub}
                          </p>
                        </div>
                      </div>
                      <BadgeCheck className="w-4 h-4 text-[#E7C987] shrink-0" />
                    </div>
                  );
                })}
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
          <GraduationCap
            className="absolute top-28 right-8 w-56 h-56 text-[#A30D2D]/[0.04] -rotate-12 hidden lg:block"
            strokeWidth={1}
          />
          <BookOpen
            className="absolute bottom-32 left-4 w-52 h-52 text-[#C5A15B]/[0.07] rotate-6 hidden lg:block"
            strokeWidth={1}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          
          {/* Section Header */}
          <div className="max-w-3xl space-y-4">
            <div className="flex items-center gap-3.5">
              <span className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#C5A15B] to-[#A8843E] text-white flex items-center justify-center shadow-lg shadow-[#C5A15B]/30 shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </span>
              <div>
                <span className="text-xs font-bold text-[#A30D2D] uppercase tracking-[0.2em] block">
                  Admission Prerequisites
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#242126] font-serif leading-tight mt-0.5">
                  Standard Academic Qualifications Required for Entry
                </h2>
              </div>
            </div>
            <p className="text-sm text-[#77727A] leading-[1.85] pl-1">
              Eligibility criteria are formulated in strict accordance with the Directorate of Technical Education (DTE), Govt. of Madhya Pradesh, All India Council for Technical Education (AICTE), and Rajiv Gandhi Proudyogiki Vishwavidyalaya (RGPV).
            </p>
          </div>

          {/* Criteria Cards by Level */}
          <div className="space-y-6">
            {programsData.map((prog, idx) => (
              <div
                key={prog.id}
                className="group relative overflow-hidden bg-gradient-to-br from-white via-[#FAF8F8] to-[#F9EDEF]/60 p-6 sm:p-8 rounded-3xl border border-gray-200/90 hover:border-[#A30D2D]/40 shadow-sm hover:shadow-xl hover:shadow-[#A30D2D]/10 hover:-translate-y-1 transition-all duration-500 space-y-5"
              >
                {/* Hover top border sweep */}
                <span className="absolute top-0 left-0 h-1 w-0 group-hover:w-full bg-gradient-to-r from-[#A30D2D] via-[#C5A15B] to-[#A30D2D] transition-all duration-700" />
                <GraduationCap
                  className="pointer-events-none absolute -right-6 -bottom-6 w-36 h-36 text-[#A30D2D]/[0.04] group-hover:text-[#A30D2D]/[0.08] group-hover:scale-110 transition-all duration-500"
                  strokeWidth={1.1}
                />

                <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#C5A15B]/30 pb-4">
                  <div className="flex items-start sm:items-center gap-3.5">
                    <span className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#A30D2D] to-[#6E081E] text-[#E7C987] font-serif font-black text-sm flex items-center justify-center shadow-md shadow-[#A30D2D]/25 shrink-0">
                      0{idx + 1}
                    </span>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.18em] bg-[#F9EDEF] text-[#A30D2D] border border-[#A30D2D]/15 px-3 py-0.5 rounded-full inline-block mb-1.5">
                        {prog.level}
                      </span>
                      <h3 className="text-lg sm:text-xl font-bold text-[#242126] font-serif group-hover:text-[#A30D2D] transition-colors">
                        {prog.name}
                      </h3>
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-2 text-xs font-bold text-[#77727A] bg-white px-4 py-2 rounded-xl border border-gray-200/80 shadow-2xs shrink-0">
                    <span>Duration: <span className="text-[#A30D2D]">{prog.duration}</span></span>
                    <span className="text-[#C5A15B]">•</span>
                    <span>Intake: <span className="text-[#242126]">{prog.intake}</span></span>
                  </div>
                </div>

                <div className="relative space-y-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#242126] flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#A30D2D]" />
                    Eligibility Requirement:
                  </span>
                  <p className="text-xs sm:text-sm text-[#77727A] leading-[1.8] bg-white/95 backdrop-blur p-4 sm:p-5 rounded-2xl border border-gray-200/80">
                    {prog.eligibility}
                  </p>
                </div>

                <div className="relative flex flex-wrap items-center justify-between gap-3 pt-1 text-xs">
                  <span className="text-[#77727A]">
                    Affiliation: <strong className="text-[#242126]">{prog.affiliation}</strong>
                  </span>
                  <Link
                    href="/admissions/apply"
                    className="group/link inline-flex items-center gap-2 font-bold text-[#A30D2D]"
                  >
                    <span className="group-hover/link:underline underline-offset-4">
                      Check Seat Eligibility & Apply
                    </span>
                    <span className="w-6 h-6 rounded-full bg-[#A30D2D] text-white flex items-center justify-center group-hover/link:translate-x-1 transition-transform duration-300">
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Lateral Entry Premium Banner Box */}
          <div className="relative overflow-hidden isolate rounded-[32px] border border-[#C5A15B]/50 bg-gradient-to-br from-[#3B0615] via-[#A30D2D] to-[#2A0610] text-white p-7 sm:p-9 shadow-2xl shadow-[#A30D2D]/25">
            <div className="absolute inset-0 -z-10" aria-hidden="true">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(197,161,91,0.38),transparent_55%)]" />
              <div className="absolute inset-0 opacity-40" style={smallGrid} />
              <GraduationCap className="absolute -right-8 -bottom-10 w-56 h-56 text-white/[0.06]" strokeWidth={1} />
            </div>

            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-2.5 max-w-4xl">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#2A0610] bg-gradient-to-r from-[#E7C987] to-[#C5A15B] px-3.5 py-1 rounded-full inline-flex items-center gap-1.5 shadow-md">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>Direct 2nd Year Entry</span>
                </span>
                <h3 className="text-lg sm:text-2xl font-black text-white font-serif leading-snug">
                  Direct Lateral Entry into 2nd Year (3rd Semester) B.Tech
                </h3>
                <p className="text-xs sm:text-sm text-white/85 leading-[1.8]">
                  Candidates who have passed a 3-year Engineering Polytechnic Diploma examination in relevant engineering branch with minimum 45% aggregate marks (40% for reserved candidates of MP) or B.Sc Degree with Mathematics are eligible for direct admission into 2nd Year B.Tech under DTE Lateral Entry counseling rounds.
                </p>
              </div>

              <Link
                href="/admissions/apply"
                className="group/btn w-full md:w-auto bg-gradient-to-r from-[#E7C987] to-[#C5A15B] hover:from-[#F0D699] hover:to-[#D1AE68] text-[#2A0610] font-extrabold text-xs py-3.5 px-6 rounded-xl shadow-xl shadow-black/30 transition-all hover:-translate-y-0.5 text-center inline-flex items-center justify-center gap-2 shrink-0"
              >
                <span>Apply for Lateral Entry</span>
                <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}