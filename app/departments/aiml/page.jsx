import Link from "next/link";
import {
  Cpu, Sparkles, CheckCircle2, ArrowRight, Laptop, Award, ShieldCheck,
  Home, ChevronRight, Brain, Clock, Users, Landmark, FileText,
  GraduationCap, Briefcase, Terminal
} from "lucide-react";
import { getPrograms } from "@/services/contentService";
import { getPageSeo } from "@/lib/seo/pageMetadata";

export const metadata = getPageSeo("/departments/aiml");

/* Decorative patterns (pure CSS) */
const gridPattern = {
  backgroundImage:
    "linear-gradient(rgba(197,161,91,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(197,161,91,0.12) 1px, transparent 1px)",
  backgroundSize: "44px 44px",
  maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
  WebkitMaskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)"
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

export default async function AIMLDeptPage() {
  const programsData = await getPrograms();
  const prog = programsData.find((p) => p.id === "aiml") || { highlights: [], careers: [] };

  return (
    <>
      {/* Hero animation (gentle float + slow spin, respects reduced motion) */}
      <style>{`
        @keyframes heroFloat {
          0%, 100% { transform: translateY(0px) rotate(var(--r, 0deg)); }
          50% { transform: translateY(-14px) rotate(var(--r, 0deg)); }
        }
        @keyframes heroSpin { to { transform: rotate(360deg); } }
        .hero-float { animation: heroFloat 7s ease-in-out infinite; }
        .hero-spin { animation: heroSpin 60s linear infinite; }
        @media (prefers-reduced-motion: reduce) {
          .hero-float, .hero-spin { animation: none; }
        }
      `}</style>

      {/* ================= PREMIUM HERO ================= */}
      <header className="relative isolate overflow-hidden bg-[#1B0A10] text-white">
        <div className="absolute inset-0 -z-10" aria-hidden="true">
          <div className="absolute inset-0 bg-gradient-to-br from-[#3B0615] via-[#A30D2D] to-[#2A0610]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(197,161,91,0.35),transparent_55%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(0,0,0,0.55),transparent_60%)]" />
          <div className="absolute inset-0" style={gridPattern} />
          <div className="absolute -top-24 left-1/3 w-[420px] h-[420px] rounded-full bg-[#C5A15B]/20 blur-3xl" />
          <div className="absolute -bottom-32 -left-20 w-[380px] h-[380px] rounded-full bg-black/40 blur-3xl" />

          <svg
            className="hero-spin absolute -right-40 top-1/2 -translate-y-1/2 w-[640px] h-[640px] opacity-40 hidden md:block"
            viewBox="0 0 400 400"
            fill="none"
          >
            <circle cx="200" cy="200" r="190" stroke="#C5A15B" strokeWidth="1" strokeDasharray="3 9" />
            <circle cx="200" cy="200" r="150" stroke="#C5A15B" strokeWidth="0.8" strokeDasharray="1 7" />
            <circle cx="200" cy="200" r="110" stroke="#fff" strokeOpacity="0.25" strokeWidth="0.8" />
          </svg>

          <Brain
            className="absolute right-[6%] top-1/2 -translate-y-1/2 w-72 h-72 text-white/[0.05] hidden lg:block"
            strokeWidth={0.8}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-28 sm:pt-20 sm:pb-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-8 space-y-7">
              {/* Breadcrumbs */}
              <nav aria-label="Breadcrumb" className="inline-flex flex-wrap items-center gap-1.5 text-xs font-medium text-white/70 bg-white/10 backdrop-blur-md border border-white/15 rounded-full px-4 py-2">
                <Link href="/" className="flex items-center gap-1 hover:text-[#C5A15B] transition-colors">
                  <Home className="w-3.5 h-3.5" /> Home
                </Link>
                <ChevronRight className="w-3.5 h-3.5 text-white/40" />
                <Link href="/academics" className="hover:text-[#C5A15B] transition-colors">
                  Academics
                </Link>
                <ChevronRight className="w-3.5 h-3.5 text-white/40" />
                <span className="text-[#E7C987] font-semibold">CSE (AI &amp; ML)</span>
              </nav>

              {/* Badge */}
              <div>
                <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#1B0A10] bg-gradient-to-r from-[#E7C987] via-[#C5A15B] to-[#E7C987] px-4 py-1.5 rounded-full shadow-lg shadow-[#C5A15B]/30">
                  <Sparkles className="w-3.5 h-3.5" />
                  Specialized B.Tech
                </span>
              </div>

              {/* Title */}
              <h1 className="font-serif font-extrabold leading-[1.08] tracking-tight text-4xl sm:text-5xl lg:text-6xl">
                <span className="bg-gradient-to-b from-white via-white to-[#F3DDE2] bg-clip-text text-transparent">
                  CSE (Artificial Intelligence &amp; Machine Learning)
                </span>
              </h1>

              {/* Gold divider */}
              <div className="flex items-center gap-2" aria-hidden="true">
                <span className="h-[3px] w-20 rounded-full bg-gradient-to-r from-[#C5A15B] to-[#E7C987]" />
                <span className="h-[3px] w-4 rounded-full bg-[#C5A15B]/70" />
                <span className="h-[3px] w-1.5 rounded-full bg-[#C5A15B]/40" />
              </div>

              {/* Subtitle */}
              <p className="max-w-2xl text-sm sm:text-base leading-[1.9] text-white/80 border-l-2 border-[#C5A15B]/70 pl-5">
                Mastering deep learning, neural networks, natural language processing, and computer vision on high-performance GPU workstations.
              </p>
            </div>

            {/* Floating icon cluster (decorative) */}
            <div className="lg:col-span-4 relative hidden lg:block h-[340px]" aria-hidden="true">
              <div
                className="hero-float absolute top-2 left-10 w-28 h-28 rounded-3xl bg-white/10 backdrop-blur-xl border border-white/25 shadow-2xl shadow-black/30 flex items-center justify-center"
                style={{ "--r": "-8deg" }}
              >
                <Brain className="w-12 h-12 text-[#E7C987]" strokeWidth={1.5} />
              </div>
              <div
                className="hero-float absolute top-24 right-0 w-24 h-24 rounded-3xl bg-gradient-to-br from-[#E7C987] to-[#B8903F] shadow-2xl shadow-black/40 flex items-center justify-center"
                style={{ "--r": "10deg", animationDelay: "1.2s" }}
              >
                <Cpu className="w-10 h-10 text-[#2A0610]" strokeWidth={1.7} />
              </div>
              <div
                className="hero-float absolute bottom-10 left-0 w-24 h-24 rounded-3xl bg-white/10 backdrop-blur-xl border border-white/25 shadow-2xl shadow-black/30 flex items-center justify-center"
                style={{ "--r": "6deg", animationDelay: "2.4s" }}
              >
                <Terminal className="w-10 h-10 text-white" strokeWidth={1.5} />
              </div>
              <div
                className="hero-float absolute bottom-0 right-12 w-20 h-20 rounded-2xl bg-[#A30D2D]/70 backdrop-blur-xl border border-[#C5A15B]/50 shadow-2xl shadow-black/30 flex items-center justify-center"
                style={{ "--r": "-6deg", animationDelay: "3.4s" }}
              >
                <Laptop className="w-8 h-8 text-[#E7C987]" strokeWidth={1.5} />
              </div>
            </div>
          </div>
        </div>

        {/* Curved bottom edge + gold line */}
        <div className="absolute bottom-0 inset-x-0" aria-hidden="true">
          <div className="h-[3px] bg-gradient-to-r from-transparent via-[#C5A15B] to-transparent" />
          <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="block w-full h-10 sm:h-14 text-white">
            <path fill="currentColor" d="M0,60 L0,30 C240,0 480,0 720,20 C960,40 1200,40 1440,10 L1440,60 Z" />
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
          <Brain className="absolute top-40 right-8 w-60 h-60 text-[#A30D2D]/[0.04] -rotate-12 hidden lg:block" strokeWidth={1} />
          <Cpu className="absolute bottom-32 left-4 w-56 h-56 text-[#C5A15B]/[0.07] rotate-6 hidden lg:block" strokeWidth={1} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8 space-y-7">
              <div className="space-y-5 relative pl-6 border-l-2 border-[#C5A15B]/60">
                <span className="absolute -left-[5px] top-1 w-2 h-2 rounded-full bg-[#A30D2D] ring-4 ring-[#A30D2D]/15" />

                <span className="inline-flex items-center gap-2 text-xs font-bold text-[#A30D2D] uppercase tracking-[0.2em]">
                  <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#A30D2D] to-[#7A0A22] text-white flex items-center justify-center shadow-lg shadow-[#A30D2D]/25">
                    <GraduationCap className="w-[18px] h-[18px]" />
                  </span>
                  Specialized Engineering Degree
                </span>

                <h2 className="text-2xl sm:text-4xl font-extrabold text-[#242126] font-serif leading-tight tracking-tight">
                  Architecting the Intelligent Future with Deep Learning &amp; AI
                </h2>

                <div className="flex items-center gap-2" aria-hidden="true">
                  <span className="h-[3px] w-16 rounded-full bg-gradient-to-r from-[#A30D2D] to-[#C5A15B]" />
                  <span className="h-[3px] w-3 rounded-full bg-[#C5A15B]/60" />
                  <span className="h-[3px] w-1.5 rounded-full bg-[#C5A15B]/30" />
                </div>

                <p className="text-sm sm:text-[15px] text-[#77727A] leading-[1.9]">
                  {prog.overview}
                </p>
                <p className="text-sm sm:text-[15px] text-[#77727A] leading-[1.9]">
                  The Department of Computer Science &amp; Engineering has established a state-of-the-art <strong className="text-[#242126]">NVIDIA GPU-Accelerated Research Center</strong> specifically for this program. Students build, train, and deploy real-world machine intelligence models across natural language processing, automated robotics perception, generative AI, and medical image diagnostics.
                </p>
              </div>

              {/* Highlights */}
              <div className="relative overflow-hidden p-7 rounded-3xl bg-gradient-to-br from-[#FAF8F8] via-white to-[#F9EDEF] border border-[#C5A15B]/40 shadow-lg shadow-[#A30D2D]/5 space-y-4">
                <span className="absolute left-0 top-0 h-full w-1.5 bg-gradient-to-b from-[#A30D2D] via-[#C5A15B] to-[#A30D2D]" />
                <Award className="pointer-events-none absolute -right-6 -top-6 w-36 h-36 text-[#A30D2D]/[0.05]" strokeWidth={1} />

                <h3 className="relative flex items-center gap-3 text-base font-bold text-[#242126] font-serif">
                  <span className="w-10 h-10 rounded-xl bg-[#F9EDEF] text-[#A30D2D] flex items-center justify-center">
                    <Award className="w-5 h-5" />
                  </span>
                  Key Program Highlights
                </h3>
                <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {prog.highlights.map((hl, hIdx) => (
                    <div
                      key={hIdx}
                      className="flex items-start gap-2.5 text-xs text-gray-800 bg-white/90 border border-gray-100 hover:border-[#A30D2D]/30 rounded-xl px-3.5 py-2.5 transition-colors"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#A30D2D] shrink-0 mt-0.5" />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Career Opportunities */}
              <div className="space-y-4">
                <h3 className="flex items-center gap-3 text-base font-bold text-[#242126] font-serif">
                  <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#C5A15B] to-[#A8843E] text-white flex items-center justify-center shadow-md shadow-[#C5A15B]/30">
                    <Briefcase className="w-5 h-5" />
                  </span>
                  Career Pathways &amp; Job Profiles
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {prog.careers.map((car, cIdx) => (
                    <span
                      key={cIdx}
                      className="group inline-flex items-center gap-1.5 bg-white border border-gray-200 hover:border-[#A30D2D]/40 hover:bg-[#F9EDEF] hover:-translate-y-0.5 shadow-sm hover:shadow-lg hover:shadow-[#A30D2D]/10 text-xs font-semibold text-[#242126] px-4 py-2 rounded-full transition-all duration-300"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-[#C5A15B] group-hover:text-[#A30D2D] transition-colors" />
                      {car}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Card: Quick Info & Apply */}
            <div className="lg:col-span-4 relative group lg:sticky lg:top-28">
              <div className="absolute -inset-1 rounded-[32px] bg-gradient-to-br from-[#C5A15B]/50 via-transparent to-[#A30D2D]/40 blur-sm opacity-70 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative bg-white rounded-[28px] border border-[#C5A15B]/40 shadow-xl shadow-[#A30D2D]/5 overflow-hidden">
                {/* Header band */}
                <div className="relative px-6 py-4 bg-gradient-to-r from-[#242126] via-[#3a1620] to-[#A30D2D] overflow-hidden">
                  <div className="absolute inset-0 opacity-20" style={smallGrid} />
                  <Brain className="absolute -right-3 -bottom-4 w-20 h-20 text-[#C5A15B]/25" strokeWidth={1.2} />
                  <span className="relative flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.25em] text-[#C5A15B]">
                    <ShieldCheck className="w-4 h-4" />
                    Program Credentials
                  </span>
                </div>

                <div className="p-6 space-y-4 bg-gradient-to-b from-[#FAF8F8] to-white">
                  <div className="space-y-3 text-xs divide-y divide-gray-200/80">
                    <div className="pt-2 first:pt-0 flex items-start gap-3">
                      <span className="mt-0.5 w-8 h-8 shrink-0 rounded-lg bg-[#F9EDEF] text-[#A30D2D] flex items-center justify-center">
                        <Clock className="w-4 h-4" />
                      </span>
                      <div>
                        <span className="text-gray-500 block">Duration</span>
                        <strong className="text-sm text-[#242126]">{prog.duration}</strong>
                      </div>
                    </div>
                    <div className="pt-3 flex items-start gap-3">
                      <span className="mt-0.5 w-8 h-8 shrink-0 rounded-lg bg-[#A30D2D] text-white flex items-center justify-center shadow-md shadow-[#A30D2D]/30">
                        <Users className="w-4 h-4" />
                      </span>
                      <div>
                        <span className="text-gray-500 block">Approved Intake</span>
                        <strong className="text-sm text-[#A30D2D]">{prog.intake}</strong>
                      </div>
                    </div>
                    <div className="pt-3 flex items-start gap-3">
                      <span className="mt-0.5 w-8 h-8 shrink-0 rounded-lg bg-[#F9EDEF] text-[#A30D2D] flex items-center justify-center">
                        <Landmark className="w-4 h-4" />
                      </span>
                      <div>
                        <span className="text-gray-500 block">Affiliation</span>
                        <strong className="text-xs text-[#242126]">{prog.affiliation}</strong>
                      </div>
                    </div>
                    <div className="pt-3 flex items-start gap-3">
                      <span className="mt-0.5 w-8 h-8 shrink-0 rounded-lg bg-[#F9EDEF] text-[#A30D2D] flex items-center justify-center">
                        <FileText className="w-4 h-4" />
                      </span>
                      <div>
                        <span className="text-gray-500 block">Eligibility</span>
                        <p className="text-[11px] text-gray-700 leading-snug mt-1">{prog.eligibility}</p>
                      </div>
                    </div>
                  </div>

                  <Link
                    href="/admissions/apply"
                    className="group/btn w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#A30D2D] to-[#7A0A22] hover:from-[#8C0B26] hover:to-[#650819] text-white text-xs font-bold py-3.5 px-4 rounded-xl text-center transition-all shadow-lg shadow-[#A30D2D]/25 hover:shadow-xl hover:-translate-y-0.5"
                  >
                    Apply for AI &amp; ML Admission
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}