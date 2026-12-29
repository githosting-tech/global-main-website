import Link from "next/link";
import { 
  CreditCard, Building2, CheckCircle2, ArrowRight, 
  FileText, ShieldCheck, Phone, HelpCircle,
  Home, ChevronRight, Sparkles, Landmark, ExternalLink, BadgeCheck
} from "lucide-react";
import { getPageSeo } from "@/lib/seo/pageMetadata";

export const metadata = getPageSeo("/admissions/education-loan");

/* Decorative patterns (pure CSS matching your design system) */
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
  WebkitTextStroke: "1.5px rgba(231,201,135,0.30)",
  color: "transparent"
};

export default function EducationLoanPage() {
  const partnerBanks = [
    { name: "State Bank of India (SBI)", desc: "Direct SBI Scholar Loan / Student Loan Scheme with concession on interest rates for professional engineering programs." },
    { name: "Punjab National Bank (PNB)", desc: "PNB Saraswati Scheme providing hassle-free collateral-free loan sanction for technical and managerial courses." },
    { name: "Central Bank of India", desc: "Preferential education loan facilitation with fast-track processing through local Jabalpur branches." },
    { name: "HDFC Bank & ICICI Bank", desc: "Special private banking tie-ups offering swift education loan approvals for tuition, laptop, and hostel expenses." }
  ];

  const loanDocs = [
    "Admission Allotment Letter from DTE MP or College Bonafide Letter",
    "Detailed Institutional Fee Schedule certified by Registrar / Accounts Office",
    "Mark sheets of Class 10th, 12th, and Graduation (for PG applicants)",
    "Identity & Address Proof of Student and Co-borrower (Aadhar, PAN card)",
    "Last 6 Months Bank Statement of Parent / Co-borrower",
    "Income Tax Returns (ITR) or Form 16 / Salary Slips of Parent",
    "Passport size color photographs of Student and Parent"
  ];

  const heroHighlights = [
    { icon: Landmark, label: "4+ Bank Tie-ups" },
    { icon: ShieldCheck, label: "Vidya Lakshmi" },
    { icon: BadgeCheck, label: "Fast Bonafide" }
  ];

  return (
    <>
      {/* Hero animations (respect reduced motion) */}
      <style>{`
        @keyframes heroFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-7px); }
        }
        @keyframes heroSpin { to { transform: rotate(360deg); } }
        @keyframes heroSweep {
          0% { transform: translateX(-120%) skewX(-20deg); }
          60%, 100% { transform: translateX(320%) skewX(-20deg); }
        }
        .hero-float { animation: heroFloat 5s ease-in-out infinite; }
        .hero-spin { animation: heroSpin 70s linear infinite; }
        .hero-sweep { animation: heroSweep 4.5s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .hero-float, .hero-spin, .hero-sweep { animation: none; }
        }
      `}</style>

      {/* ================= COMPACT & FIXED-HEIGHT PREMIUM HERO ================= */}
      <header className="relative isolate overflow-hidden bg-[#1B0A10] text-white min-h-[350px] sm:min-h-[380px] lg:h-[380px] flex items-center py-8 lg:py-0">
        {/* Layered background */}
        <div className="absolute inset-0 -z-10" aria-hidden="true">
          <div className="absolute inset-0 bg-gradient-to-br from-[#2A0610] via-[#8C0B26] to-[#2A0610]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(197,161,91,0.40),transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_10%_100%,rgba(0,0,0,0.65),transparent_55%)]" />
          <div className="absolute inset-0" style={gridPattern} />

          {/* Diagonal gold light beams */}
          <div className="absolute -top-20 left-[42%] h-[150%] w-20 rotate-[18deg] bg-gradient-to-b from-[#E7C987]/25 via-[#E7C987]/5 to-transparent blur-xl" />
          <div className="absolute -top-20 left-[50%] h-[150%] w-8 rotate-[18deg] bg-gradient-to-b from-white/15 via-white/5 to-transparent blur-lg" />

          {/* Aurora blobs */}
          <div className="absolute -top-24 right-8 w-[360px] h-[360px] rounded-full bg-[#C5A15B]/25 blur-3xl" />
          <div className="absolute -bottom-32 -left-20 w-[340px] h-[340px] rounded-full bg-[#A30D2D]/50 blur-3xl" />

          {/* Rotating gold orbit */}
          <svg
            className="hero-spin absolute -right-40 top-1/2 -translate-y-1/2 w-[520px] h-[520px] opacity-35 hidden md:block"
            viewBox="0 0 400 400"
            fill="none"
          >
            <circle cx="200" cy="200" r="195" stroke="#E7C987" strokeWidth="1" strokeDasharray="2 10" />
            <circle cx="200" cy="200" r="150" stroke="#C5A15B" strokeWidth="0.8" strokeDasharray="1 7" />
            <circle cx="395" cy="200" r="4" fill="#E7C987" />
          </svg>

          {/* Outlined watermark */}
          <span
            className="absolute -bottom-6 left-4 sm:left-10 font-serif font-black leading-none select-none text-[82px] sm:text-[135px] lg:text-[175px] whitespace-nowrap"
            style={outlineText}
          >
            FINANCE
          </span>
        </div>

        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left content */}
            <div className="lg:col-span-8 space-y-4">
              {/* Top Row: Breadcrumbs + Gold Sweep Pill */}
              <div className="flex flex-wrap items-center gap-3">
                <nav
                  aria-label="Breadcrumb"
                  className="inline-flex items-center gap-1.5 text-[11px] font-medium text-white/75 bg-white/10 backdrop-blur-md border border-white/15 rounded-full px-3.5 py-1.5"
                >
                  <Link href="/" className="flex items-center gap-1 hover:text-[#E7C987] transition-colors">
                    <Home className="w-3 h-3" /> Home
                  </Link>
                  <ChevronRight className="w-3 h-3 text-white/40" />
                  <Link href="/admissions" className="hover:text-[#E7C987] transition-colors">
                    Admissions
                  </Link>
                  <ChevronRight className="w-3 h-3 text-white/40" />
                  <span className="text-[#E7C987] font-semibold">Education Loan Assistance</span>
                </nav>

                <span className="relative overflow-hidden inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#1B0A10] bg-gradient-to-r from-[#E7C987] via-[#C5A15B] to-[#E7C987] px-4 py-1.5 rounded-full shadow-lg shadow-[#C5A15B]/30">
                  <span className="hero-sweep absolute inset-y-0 left-0 w-10 bg-white/60 blur-sm" aria-hidden="true" />
                  <Sparkles className="relative w-3 h-3" />
                  <span className="relative">Financial Support</span>
                </span>
              </div>

              {/* Title */}
              <h1 className="font-serif font-extrabold leading-[1.08] tracking-tight text-2xl sm:text-4xl lg:text-[2.75rem]">
                <span className="bg-gradient-to-b from-white via-white to-[#F3DDE2] bg-clip-text text-transparent">
                  Education Loan Assistance
                </span>
              </h1>

              {/* Gold divider */}
              <div className="flex items-center gap-2" aria-hidden="true">
                <span className="h-[3px] w-20 rounded-full bg-gradient-to-r from-[#E7C987] to-[#C5A15B]" />
                <span className="h-[3px] w-4 rounded-full bg-[#C5A15B]/70" />
                <span className="h-[3px] w-1.5 rounded-full bg-[#C5A15B]/40" />
              </div>

              {/* Subtitle */}
              <p className="max-w-2xl text-xs sm:text-sm leading-relaxed text-white/85 border-l-2 border-[#E7C987]/70 pl-4 line-clamp-2">
                Empowering every ambitious student to pursue quality engineering education without financial constraints through nationalized bank partnerships.
              </p>
            </div>

            {/* Right: Compact Glassmorphic Status Card */}
            <div className="lg:col-span-4 hidden lg:block" aria-hidden="true">
              <div className="hero-float relative ml-auto w-[305px] rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 p-4 shadow-2xl shadow-black/40 space-y-3">
                <div className="flex items-center justify-between border-b border-white/15 pb-2.5">
                  <div className="flex items-center gap-2.5">
                    <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#E7C987] to-[#B8903F] text-[#2A0610] flex items-center justify-center shadow-md">
                      <CreditCard className="w-5 h-5" />
                    </span>
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-[#E7C987] font-bold">
                        Financial Cell
                      </p>
                      <p className="text-xs font-serif font-bold text-white">
                        100% Loan Facilitation
                      </p>
                    </div>
                  </div>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                </div>

                <div className="grid grid-cols-3 gap-2 pt-0.5">
                  {heroHighlights.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={idx}
                        className="rounded-xl bg-black/25 border border-white/10 p-2 text-center space-y-1"
                      >
                        <Icon className="w-3.5 h-3.5 text-[#E7C987] mx-auto" />
                        <p className="text-[9px] font-semibold text-white/85 leading-tight">
                          {item.label}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Slanted bottom edge + gold hairline */}
        <div className="absolute bottom-0 inset-x-0" aria-hidden="true">
          <div className="h-[2.5px] bg-gradient-to-r from-transparent via-[#E7C987] to-transparent" />
          <svg viewBox="0 0 1440 50" preserveAspectRatio="none" className="block w-full h-8 sm:h-11 text-white">
            <path fill="currentColor" d="M0,50 L0,30 L1440,0 L1440,50 Z" />
          </svg>
        </div>
      </header>

      {/* ================= CONTENT ================= */}
      <section className="relative overflow-hidden py-16 sm:py-20 bg-gradient-to-b from-white via-[#FDFBFB] to-white border-b border-gray-200">
        {/* Background decoration */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute inset-x-0 top-0 h-[480px] opacity-70" style={dotPattern} />
          <div className="absolute -top-32 -left-32 w-[420px] h-[420px] rounded-full bg-[#A30D2D]/10 blur-3xl" />
          <div className="absolute top-1/3 -right-40 w-[460px] h-[460px] rounded-full bg-[#C5A15B]/15 blur-3xl" />
          <div className="absolute bottom-0 left-1/4 w-[380px] h-[380px] rounded-full bg-[#A30D2D]/5 blur-3xl" />
          <Landmark
            className="absolute top-28 right-8 w-56 h-56 text-[#A30D2D]/[0.04] -rotate-12 hidden lg:block"
            strokeWidth={1}
          />
          <CreditCard
            className="absolute bottom-32 left-4 w-52 h-52 text-[#C5A15B]/[0.07] rotate-6 hidden lg:block"
            strokeWidth={1}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          {/* Intro Section */}
          <div className="max-w-3xl space-y-4">
            <div className="flex items-center gap-3.5">
              <span className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#C5A15B] to-[#A8843E] text-white flex items-center justify-center shadow-lg shadow-[#C5A15B]/30 shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </span>
              <div>
                <span className="text-xs font-bold text-[#A30D2D] uppercase tracking-[0.2em] block">
                  Hassle-Free Financing
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#242126] font-serif leading-tight mt-0.5">
                  Institutional Facilitation for Bank Education Loans
                </h2>
              </div>
            </div>
            <p className="text-sm text-[#77727A] leading-[1.85] pl-1">
              At Baderia Global Engineering College, we believe financial limitations must never impede a meritorious student's ambition. Our designated <strong className="text-[#242126]">Student Financial Assistance Cell</strong> provides prompt issuance of official bonafide certificates, estimated fee structures, and customized bank letters required for quick loan approval.
            </p>
          </div>

          {/* Vidya Lakshmi Portal Banner */}
          <div className="relative overflow-hidden isolate bg-gradient-to-br from-[#3B0615] via-[#A30D2D] to-[#2A0610] text-white p-7 sm:p-10 rounded-[32px] border border-[#C5A15B]/50 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl shadow-[#A30D2D]/25">
            <div className="absolute inset-0 -z-10" aria-hidden="true">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(197,161,91,0.40),transparent_55%)]" />
              <div className="absolute inset-0 opacity-40" style={smallGrid} />
              <Landmark className="absolute -right-8 -bottom-10 w-64 h-64 text-white/[0.06]" strokeWidth={1} />
            </div>

            <div className="space-y-3 flex-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#2A0610] bg-gradient-to-r from-[#E7C987] to-[#C5A15B] px-3.5 py-1 rounded-full inline-flex items-center gap-1.5 shadow-md">
                <Sparkles className="w-3 h-3" />
                Govt. of India Initiative
              </span>
              <h3 className="text-xl sm:text-3xl font-black text-white font-serif leading-tight">
                Vidya Lakshmi Portal Integration
              </h3>
              <p className="text-xs sm:text-sm text-white/85 leading-[1.8] max-w-3xl">
                Vidya Lakshmi is a first-of-its-kind portal for students seeking Education Loans developed under the guidance of Department of Financial Services (Ministry of Finance), Department of Higher Education (Ministry of Education), and IBA. Apply directly to multiple banks through a single common education loan application form.
              </p>
            </div>

            <a
              href="https://www.vidyalakshmi.co.in"
              target="_blank"
              rel="noopener noreferrer"
              className="group/btn w-full md:w-auto bg-gradient-to-r from-[#E7C987] to-[#C5A15B] hover:from-[#F0D699] hover:to-[#D1AE68] text-[#2A0610] font-extrabold text-xs py-3.5 px-6 rounded-xl shadow-xl shadow-black/30 transition-all hover:-translate-y-0.5 text-center inline-flex items-center justify-center gap-2 shrink-0"
            >
              <span>Visit Vidya Lakshmi Portal</span>
              <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
            </a>
          </div>

          {/* Partner Banks Grid */}
          <div className="space-y-8">
            <div className="flex items-center gap-4 pb-4 border-b border-[#C5A15B]/30">
              <span className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#A30D2D] to-[#6E081E] text-[#E7C987] flex items-center justify-center shadow-lg shadow-[#A30D2D]/25">
                <Building2 className="w-5 h-5" />
              </span>
              <div>
                <span className="text-xs font-bold text-[#A30D2D] uppercase tracking-[0.2em] block">
                  Banking Tie-Ups
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#242126] font-serif mt-0.5">
                  Leading Partner Banking Institutions
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {partnerBanks.map((bank, bIdx) => (
                <div
                  key={bIdx}
                  className="group relative overflow-hidden p-6 sm:p-7 rounded-3xl bg-gradient-to-br from-white via-[#FAF8F8] to-[#F9EDEF]/60 border border-gray-200/90 hover:border-[#A30D2D]/40 shadow-sm hover:shadow-xl hover:shadow-[#A30D2D]/10 hover:-translate-y-1 transition-all duration-500 space-y-3"
                >
                  <span className="absolute top-0 left-0 h-1 w-0 group-hover:w-full bg-gradient-to-r from-[#A30D2D] via-[#C5A15B] to-[#A30D2D] transition-all duration-700" />
                  <Building2
                    className="pointer-events-none absolute -right-5 -bottom-5 w-28 h-28 text-[#A30D2D]/[0.05] group-hover:text-[#A30D2D]/[0.09] group-hover:scale-110 transition-all duration-500"
                    strokeWidth={1.2}
                  />

                  <div className="relative flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      <span className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#A30D2D] to-[#6E081E] text-white flex items-center justify-center shadow-md shadow-[#A30D2D]/25 group-hover:scale-105 transition-transform duration-300 shrink-0">
                        <Building2 className="w-5 h-5" />
                      </span>
                      <h4 className="font-bold text-base text-[#242126] font-serif group-hover:text-[#A30D2D] transition-colors">
                        {bank.name}
                      </h4>
                    </div>
                    <span className="text-xs font-black font-serif text-[#C5A15B]/80">
                      0{bIdx + 1}
                    </span>
                  </div>

                  <p className="relative text-xs sm:text-[13px] text-[#77727A] leading-relaxed">
                    {bank.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Required Documents for Loan */}
          <div className="relative overflow-hidden rounded-[32px] border border-[#C5A15B]/35 bg-gradient-to-br from-[#FAF8F8] via-white to-[#F9EDEF] p-7 sm:p-10 space-y-7 shadow-xl shadow-[#A30D2D]/5">
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
              <div className="absolute inset-0 opacity-60" style={smallGrid} />
              <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#A30D2D]/10 blur-3xl" />
              <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#C5A15B]/20 blur-3xl" />
              <FileText className="absolute right-8 top-6 w-40 h-40 text-[#A30D2D]/[0.05]" strokeWidth={1} />
            </div>

            <div className="relative flex items-start gap-4">
              <span className="w-12 h-12 shrink-0 rounded-2xl bg-gradient-to-br from-[#242126] to-[#A30D2D] text-[#E7C987] flex items-center justify-center shadow-lg shadow-[#A30D2D]/25">
                <FileText className="w-6 h-6" />
              </span>
              <div>
                <span className="text-xs font-bold text-[#A30D2D] uppercase tracking-[0.2em] block">
                  Loan Documentation
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-[#242126] font-serif mt-1">
                  Documents Required by Banks for Loan Sanction
                </h3>
                <span className="block h-[3px] w-20 rounded-full bg-gradient-to-r from-[#A30D2D] to-[#C5A15B] mt-2" aria-hidden="true" />
              </div>
            </div>

            <div className="relative grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {loanDocs.map((doc, dIdx) => (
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