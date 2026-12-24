import Link from "next/link";
import { 
  CreditCard, ShieldCheck, Award, ArrowRight, 
  CheckCircle2, AlertCircle, HelpCircle,
  Home, ChevronRight, Sparkles, Landmark, Wallet, GraduationCap,
  Banknote, Bus, Clock, Users, BadgeCheck, Building2
} from "lucide-react";
import { getPageSeo } from "@/lib/seo/pageMetadata";

export const metadata = getPageSeo("/admissions/fees");

/* Decorative patterns (pure CSS) */
const gridPattern = {
  backgroundImage:
    "linear-gradient(rgba(197,161,91,0.13) 1px, transparent 1px), linear-gradient(90deg, rgba(197,161,91,0.13) 1px, transparent 1px)",
  backgroundSize: "46px 46px",
  maskImage: "radial-gradient(ellipse at 75% 45%, black 15%, transparent 70%)",
  WebkitMaskImage: "radial-gradient(ellipse at 75% 45%, black 15%, transparent 70%)"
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

export default function FeesPage() {


const feeTable = [
  // B.Tech Courses
  { course: "B.Tech in Computer Science & Engineering", duration: "4 Years", tuitionPerYear: "As per AFRC MP norms", intake: "300 Seats" },
  { course: "B.Tech in CSE (AI & Machine Learning)", duration: "4 Years", tuitionPerYear: "As per AFRC MP norms", intake: "300 Seats" },
  { course: "B.Tech in CSE (IoT & Cyber Security)", duration: "4 Years", tuitionPerYear: "As per AFRC MP norms", intake: "60 Seats" },
  { course: "B.Tech in CSE (Data Science)", duration: "4 Years", tuitionPerYear: "As per AFRC MP norms", intake: "60 Seats" },
  { course: "B.Tech in Civil Engineering", duration: "4 Years", tuitionPerYear: "As per AFRC MP norms", intake: "30 Seats" },
  { course: "B.Tech in Mechanical Engineering", duration: "4 Years", tuitionPerYear: "As per AFRC MP norms", intake: "30 Seats" },
  { course: "B.Tech in Electronics & Communication", duration: "4 Years", tuitionPerYear: "As per AFRC MP norms", intake: "60 Seats" },

  // MBA Courses
  { course: "Master of Business Administration (MBA)", duration: "2 Years", tuitionPerYear: "As per AFRC MP norms", intake: "420 Seats" },
  { course: "MBA in Hospital Administration", duration: "2 Years", tuitionPerYear: "As per AFRC MP norms", intake: "60 Seats" },

  // M.Tech Courses
  { course: "M.Tech in Computer Science & Engineering", duration: "2 Years", tuitionPerYear: "As per AFRC MP norms", intake: "24 Seats" },
  { course: "M.Tech in Embedded Systems", duration: "2 Years", tuitionPerYear: "As per AFRC MP norms", intake: "24 Seats" },
  { course: "M.Tech in Structural Engineering", duration: "2 Years", tuitionPerYear: "As per AFRC MP norms", intake: "30 Seats" },
  { course: "M.Tech in Data Sciences", duration: "2 Years", tuitionPerYear: "As per AFRC MP norms", intake: "30 Seats" },

  // Polytechnic Diploma Courses
  { course: "Diploma in Computer Science Engineering", duration: "3 Years", tuitionPerYear: "As per AFRC MP norms", intake: "60 Seats" },
  { course: "Diploma in Mechanical Engineering", duration: "3 Years", tuitionPerYear: "As per AFRC MP norms", intake: "60 Seats" }
];



  return (
    <>
      {/* Hero animations (respect reduced motion) */}
      <style>{`
        @keyframes heroFloat {
          0%, 100% { transform: translateY(0px) rotate(var(--r, 0deg)); }
          50% { transform: translateY(-16px) rotate(var(--r, 0deg)); }
        }
        @keyframes heroSpin { to { transform: rotate(360deg); } }
        @keyframes heroShine {
          0% { transform: translateX(-140%) skewX(-22deg); }
          55%, 100% { transform: translateX(420%) skewX(-22deg); }
        }
        .hero-float { animation: heroFloat 7s ease-in-out infinite; }
        .hero-spin { animation: heroSpin 80s linear infinite; }
        .hero-shine { animation: heroShine 5s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .hero-float, .hero-spin, .hero-shine { animation: none; }
        }
      `}</style>

      {/* ================= PREMIUM HERO ================= */}
      <header className="relative isolate overflow-hidden bg-[#1B0A10] text-white">
        {/* Layered background */}
        <div className="absolute inset-0 -z-10" aria-hidden="true">
          <div className="absolute inset-0 bg-gradient-to-br from-[#2A0610] via-[#7A0A22] to-[#1B0A10]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_85%_30%,rgba(197,161,91,0.45),transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_0%_100%,rgba(0,0,0,0.65),transparent_55%)]" />
          <div className="absolute inset-0" style={gridPattern} />

          <div className="absolute -top-24 left-1/4 w-[420px] h-[420px] rounded-full bg-[#A30D2D]/40 blur-3xl" />
          <div className="absolute -bottom-40 right-1/4 w-[460px] h-[460px] rounded-full bg-[#C5A15B]/20 blur-3xl" />

          {/* Concentric gold rings behind the card */}
          <svg
            className="hero-spin absolute -right-48 top-1/2 -translate-y-1/2 w-[760px] h-[760px] opacity-45 hidden md:block"
            viewBox="0 0 400 400"
            fill="none"
          >
            <circle cx="200" cy="200" r="195" stroke="#E7C987" strokeWidth="1" strokeDasharray="2 10" />
            <circle cx="200" cy="200" r="160" stroke="#C5A15B" strokeWidth="0.8" strokeDasharray="1 7" />
            <circle cx="200" cy="200" r="125" stroke="#fff" strokeOpacity="0.2" strokeWidth="0.8" />
            <circle cx="200" cy="200" r="90" stroke="#E7C987" strokeOpacity="0.35" strokeWidth="0.8" strokeDasharray="4 8" />
            <circle cx="395" cy="200" r="4" fill="#E7C987" />
            <circle cx="60" cy="90" r="3" fill="#fff" fillOpacity="0.7" />
          </svg>

          {/* Giant outlined rupee watermark */}
          <span
            className="absolute -bottom-16 left-2 sm:left-8 font-serif font-black leading-none select-none text-[200px] sm:text-[320px]"
            style={outlineText}
          >
            ₹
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
                <span className="text-[#E7C987] font-semibold">Fee Structure &amp; Scholarships</span>
              </nav>

              {/* Badge */}
              <div>
                <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#1B0A10] bg-gradient-to-r from-[#E7C987] via-[#C5A15B] to-[#E7C987] px-5 py-2 rounded-full shadow-lg shadow-[#C5A15B]/40">
                  <Sparkles className="w-3.5 h-3.5" />
                  Financial Clarity
                </span>
              </div>

              {/* Title */}
              <h1 className="font-serif font-extrabold leading-[1.06] tracking-tight text-4xl sm:text-5xl lg:text-6xl">
                <span className="bg-gradient-to-b from-white via-white to-[#F3DDE2] bg-clip-text text-transparent">
                  Fee Structure &amp; State Scholarships
                </span>
              </h1>

              {/* Gold divider */}
              <div className="flex items-center gap-2" aria-hidden="true">
                <span className="h-[3px] w-24 rounded-full bg-gradient-to-r from-[#E7C987] to-[#C5A15B]" />
                <span className="h-[3px] w-5 rounded-full bg-[#C5A15B]/70" />
                <span className="h-[3px] w-1.5 rounded-full bg-[#C5A15B]/40" />
              </div>

              {/* Subtitle */}
              <p className="max-w-2xl text-sm sm:text-base leading-[1.9] text-white/85 border-l-2 border-[#E7C987]/70 pl-5">
                Transparent, state-regulated fee norms governed by the Admission and Fee Regulatory Committee (AFRC) of Madhya Pradesh, complemented by 100% scholarship facilitation.
              </p>
            </div>

            {/* Right: floating payment card composition (decorative) */}
            <div className="lg:col-span-5 relative hidden lg:block h-[380px]" aria-hidden="true">
              {/* Back card */}
              <div
                className="hero-float absolute top-6 right-2 w-[300px] h-[185px] rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl shadow-black/40"
                style={{ "--r": "9deg", animationDelay: "1.4s" }}
              >
                <Landmark className="absolute right-5 bottom-4 w-14 h-14 text-white/25" strokeWidth={1.2} />
              </div>

              {/* Main gold card */}
              <div
                className="hero-float absolute top-28 left-4 w-[320px] h-[200px] rounded-3xl overflow-hidden bg-gradient-to-br from-[#F0D699] via-[#C5A15B] to-[#8C6A28] shadow-2xl shadow-black/50 border border-white/40"
                style={{ "--r": "-7deg" }}
              >
                <span className="hero-shine absolute inset-y-0 left-0 w-16 bg-white/50 blur-md" />
                <div className="absolute inset-0 opacity-30" style={smallGrid} />
                <Landmark className="absolute -right-4 -bottom-6 w-32 h-32 text-[#2A0610]/15" strokeWidth={1.2} />

                <div className="relative p-6 h-full flex flex-col justify-between text-[#2A0610]">
                  <div className="flex items-center justify-between">
                    <span className="w-12 h-9 rounded-md bg-gradient-to-br from-[#2A0610]/70 to-[#2A0610]/40 border border-[#2A0610]/30 grid grid-cols-2 gap-px p-1">
                      <span className="rounded-[2px] bg-[#E7C987]/70" />
                      <span className="rounded-[2px] bg-[#E7C987]/40" />
                      <span className="rounded-[2px] bg-[#E7C987]/40" />
                      <span className="rounded-[2px] bg-[#E7C987]/70" />
                    </span>
                    <CreditCard className="w-8 h-8" strokeWidth={1.6} />
                  </div>
                  <div className="space-y-2.5">
                    <span className="block h-2.5 w-40 rounded-full bg-[#2A0610]/45" />
                    <span className="block h-2 w-24 rounded-full bg-[#2A0610]/25" />
                  </div>
                </div>
              </div>

              {/* Floating chips */}
              <div
                className="hero-float absolute top-0 left-0 w-20 h-20 rounded-2xl bg-[#A30D2D]/80 backdrop-blur-xl border border-[#E7C987]/50 shadow-2xl shadow-black/40 flex items-center justify-center"
                style={{ "--r": "-8deg", animationDelay: "2.2s" }}
              >
                <ShieldCheck className="w-9 h-9 text-[#E7C987]" strokeWidth={1.5} />
              </div>
              <div
                className="hero-float absolute bottom-2 right-6 w-24 h-24 rounded-3xl bg-gradient-to-br from-[#E7C987] to-[#B8903F] shadow-2xl shadow-black/40 flex items-center justify-center"
                style={{ "--r": "10deg", animationDelay: "0.8s" }}
              >
                <Award className="w-11 h-11 text-[#2A0610]" strokeWidth={1.6} />
              </div>
              <div
                className="hero-float absolute bottom-6 left-0 w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/25 shadow-2xl shadow-black/30 flex items-center justify-center"
                style={{ "--r": "6deg", animationDelay: "3s" }}
              >
                <GraduationCap className="w-8 h-8 text-white" strokeWidth={1.5} />
              </div>
            </div>
          </div>
        </div>

        {/* Wave bottom edge + gold line */}
        <div className="absolute bottom-0 inset-x-0" aria-hidden="true">
          <div className="h-[3px] bg-gradient-to-r from-transparent via-[#E7C987] to-transparent" />
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="block w-full h-12 sm:h-20 text-white">
            <path fill="currentColor" d="M0,80 L0,40 C180,10 360,10 540,35 C760,66 980,60 1200,28 C1300,14 1380,10 1440,16 L1440,80 Z" />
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
          <Wallet className="absolute top-[45%] right-8 w-60 h-60 text-[#A30D2D]/[0.04] -rotate-12 hidden lg:block" strokeWidth={1} />
          <Banknote className="absolute bottom-24 left-4 w-56 h-56 text-[#C5A15B]/[0.08] rotate-6 hidden lg:block" strokeWidth={1} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          {/* State Scholarship Banner */}
          <div className="relative overflow-hidden isolate bg-gradient-to-br from-[#3B0615] via-[#A30D2D] to-[#2A0610] text-white p-8 sm:p-12 rounded-[32px] shadow-2xl shadow-[#A30D2D]/25 border border-[#C5A15B]/50">
            <div className="absolute inset-0 -z-10" aria-hidden="true">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(197,161,91,0.45),transparent_55%)]" />
              <div className="absolute inset-0 opacity-40" style={smallGrid} />
              <GraduationCap className="absolute -right-8 -bottom-10 w-72 h-72 text-white/[0.06] -rotate-6" strokeWidth={1} />
              <Sparkles className="absolute right-[38%] top-6 w-8 h-8 text-[#E7C987]/40" />
            </div>

            <div className="max-w-3xl space-y-5">
              <span className="text-[10px] font-bold uppercase tracking-wider bg-gradient-to-r from-[#E7C987] to-[#C5A15B] text-[#2A0610] px-4 py-1.5 rounded-full inline-flex items-center gap-1.5 shadow-md">
                <BadgeCheck className="w-3.5 h-3.5" />
                MP Government Scholarship Facilitation
              </span>
              <h2 className="text-2xl sm:text-4xl font-black font-serif tracking-tight text-white leading-tight">
                Zero Tuition Fee Scheme for Eligible SC / ST / OBC Scholars
              </h2>
              <p className="text-xs sm:text-sm text-white/90 leading-[1.9] font-normal">
                Under the Post-Matric Scholarship Scheme administered by the Tribal Welfare Department and Backward Classes Welfare Department, Govt. of Madhya Pradesh, eligible students belonging to SC, ST, and OBC categories with verified family income criteria are eligible for <strong className="text-[#E7C987]">100% Tuition Fee Reimbursement</strong>. Our on-campus Scholarship Desk assists candidates in seamless portal registration and verification.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-3 text-xs font-bold text-[#DFC285]">
                <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur border border-[#E7C987]/30 rounded-full px-4 py-2">
                  <CheckCircle2 className="w-4 h-4" /> MPTAAS Portal Integration
                </span>
                <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur border border-[#E7C987]/30 rounded-full px-4 py-2">
                  <CheckCircle2 className="w-4 h-4" /> AICTE Pragati &amp; Saksham Schemes
                </span>
                <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur border border-[#E7C987]/30 rounded-full px-4 py-2">
                  <CheckCircle2 className="w-4 h-4" /> Direct Benefit Transfer (DBT)
                </span>
              </div>
            </div>
          </div>

          {/* Fee Schedules Table */}
          <div className="space-y-8">
            <div className="flex items-start gap-4 pb-5 border-b border-[#C5A15B]/30">
              <span className="w-12 h-12 shrink-0 rounded-2xl bg-gradient-to-br from-[#C5A15B] to-[#A8843E] text-white flex items-center justify-center shadow-lg shadow-[#C5A15B]/30">
                <Banknote className="w-6 h-6" />
              </span>
              <div>
                <span className="text-xs font-bold text-[#A30D2D] uppercase tracking-[0.2em] block">
                  Tuition Fee Reference
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-[#242126] font-serif mt-0.5">
                  AFRC Regulated Annual Fee Structure
                </h3>
                <p className="text-xs text-[#77727A] mt-2 inline-flex items-start gap-2 bg-[#F9EDEF]/80 border border-[#A30D2D]/15 rounded-xl px-3.5 py-2">
                  <AlertCircle className="w-4 h-4 text-[#A30D2D] shrink-0 mt-px" />
                  <span>Fees are officially designated by the Admission &amp; Fee Regulatory Committee (AFRC), Madhya Pradesh. No capitation or unauthorized donation is ever charged.</span>
                </p>
              </div>
            </div>

            <div className="relative bg-white rounded-3xl border border-[#C5A15B]/40 overflow-hidden shadow-xl shadow-[#A30D2D]/5">
              <span className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#A30D2D] via-[#C5A15B] to-[#A30D2D]" />
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-gradient-to-r from-[#3B0615] via-[#720D27] to-[#A30D2D] text-white font-bold uppercase text-[10px] tracking-wider">
                    <tr>
                      <th className="p-4 sm:p-5">
                        <span className="inline-flex items-center gap-2"><GraduationCap className="w-4 h-4 text-[#E7C987]" />Programme &amp; Discipline</span>
                      </th>
                      <th className="p-4 sm:p-5">
                        <span className="inline-flex items-center gap-2"><Clock className="w-4 h-4 text-[#E7C987]" />Duration</span>
                      </th>
                      <th className="p-4 sm:p-5">
                        <span className="inline-flex items-center gap-2"><Users className="w-4 h-4 text-[#E7C987]" />Approved Intake</span>
                      </th>
                      <th className="p-4 sm:p-5">
                        <span className="inline-flex items-center gap-2"><Banknote className="w-4 h-4 text-[#E7C987]" />Annual Tuition Norms</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {feeTable.map((row, idx) => (
                      <tr
                        key={idx}
                        className={`group transition-colors hover:bg-[#F9EDEF]/70 ${idx % 2 === 0 ? "bg-white" : "bg-[#FAF8F8]"}`}
                      >
                        <td className="p-4 sm:p-5 font-semibold text-[#242126]">
                          <span className="flex items-center gap-3">
                            <span className="w-8 h-8 shrink-0 rounded-lg bg-[#F9EDEF] text-[#A30D2D] flex items-center justify-center group-hover:bg-[#A30D2D] group-hover:text-white transition-colors duration-300">
                              <GraduationCap className="w-4 h-4" />
                            </span>
                            {row.course}
                          </span>
                        </td>
                        <td className="p-4 sm:p-5 text-gray-600">
                          <span className="inline-flex items-center gap-1.5 bg-white border border-gray-200 rounded-full px-3 py-1">
                            <Clock className="w-3 h-3 text-[#A30D2D]" />
                            {row.duration}
                          </span>
                        </td>
                        <td className="p-4 sm:p-5 text-gray-600">
                          <span className="inline-flex items-center gap-1.5 bg-white border border-gray-200 rounded-full px-3 py-1">
                            <Users className="w-3 h-3 text-[#C5A15B]" />
                            {row.intake}
                          </span>
                        </td>
                        <td className="p-4 sm:p-5 font-bold text-[#A30D2D]">
                          <span className="inline-flex items-center gap-1.5">
                            <BadgeCheck className="w-4 h-4 text-[#C5A15B]" />
                            {row.tuitionPerYear}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Transportation & Hostel Fees info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            <div className="group relative overflow-hidden p-7 rounded-3xl bg-gradient-to-br from-white via-[#FAF8F8] to-[#F9EDEF]/70 border border-[#C5A15B]/40 hover:border-[#A30D2D]/40 shadow-lg shadow-[#A30D2D]/5 hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 space-y-4">
              <span className="absolute left-0 top-0 h-full w-1.5 bg-gradient-to-b from-[#A30D2D] via-[#C5A15B] to-[#A30D2D]" />
              <Bus className="pointer-events-none absolute -right-6 -top-6 w-40 h-40 text-[#A30D2D]/[0.05] group-hover:text-[#A30D2D]/[0.09] group-hover:rotate-6 transition-all duration-700" strokeWidth={1} />

              <h4 className="relative text-base font-bold text-[#242126] flex items-center gap-3 font-serif">
                <span className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#A30D2D] to-[#6E081E] text-white flex items-center justify-center shadow-lg shadow-[#A30D2D]/30 ring-4 ring-white group-hover:rotate-3 transition-transform duration-500">
                  <CreditCard className="w-5 h-5" />
                </span>
                Transportation Fee (Optional)
              </h4>
              <p className="relative text-xs sm:text-[13px] text-[#77727A] leading-[1.9]">
                Bus transportation fee is calculated reasonably based on pickup zones across Jabalpur (Patan Bypass, Wright Town, Gorakhpur, Cantt, Ranjhi, Adhartal, Vijay Nagar, etc.). Charges include round-trip transit for 10 academic months with GPS tracking.
              </p>
              <Link href="/campus/transport" className="relative inline-flex items-center gap-2 text-xs font-bold text-[#A30D2D]">
                <span className="group-hover:underline underline-offset-4">View Bus Routes &amp; Stops</span>
                <span className="w-6 h-6 rounded-full bg-[#A30D2D] text-white flex items-center justify-center group-hover:translate-x-1.5 transition-transform duration-300">
                  <ArrowRight className="w-3 h-3" />
                </span>
              </Link>
            </div>

            <div className="group relative overflow-hidden p-7 rounded-3xl bg-gradient-to-br from-white via-[#FAF8F8] to-[#F9EDEF]/70 border border-[#C5A15B]/40 hover:border-[#A30D2D]/40 shadow-lg shadow-[#A30D2D]/5 hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 space-y-4">
              <span className="absolute left-0 top-0 h-full w-1.5 bg-gradient-to-b from-[#C5A15B] via-[#A30D2D] to-[#C5A15B]" />
              <Landmark className="pointer-events-none absolute -right-6 -top-6 w-40 h-40 text-[#A30D2D]/[0.05] group-hover:text-[#A30D2D]/[0.09] group-hover:rotate-6 transition-all duration-700" strokeWidth={1} />

              <h4 className="relative text-base font-bold text-[#242126] flex items-center gap-3 font-serif">
                <span className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#C5A15B] to-[#A8843E] text-white flex items-center justify-center shadow-lg shadow-[#C5A15B]/30 ring-4 ring-white group-hover:rotate-3 transition-transform duration-500">
                  <CreditCard className="w-5 h-5" />
                </span>
                Authorized Payment Gateways
              </h4>
              <p className="relative text-xs sm:text-[13px] text-[#77727A] leading-[1.9]">
                Students and parents can remit semester fees via Net Banking, UPI (Google Pay, PhonePe, Paytm), RTGS / NEFT transfer, or through Bank Demand Draft drawn in favor of <strong className="text-[#242126]">&quot;Baderia Global Institute of Engineering &amp; Management&quot;</strong> payable at Jabalpur.
              </p>
              <Link href="/contact" className="relative inline-flex items-center gap-2 text-xs font-bold text-[#A30D2D]">
                <span className="group-hover:underline underline-offset-4">Contact Accounts Office</span>
                <span className="w-6 h-6 rounded-full bg-[#A30D2D] text-white flex items-center justify-center group-hover:translate-x-1.5 transition-transform duration-300">
                  <ArrowRight className="w-3 h-3" />
                </span>
              </Link>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}