import Link from "next/link";
import {
  Wrench,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Cog,
  Laptop,
  Building2,
  Sparkles,
  Award,
  Home,
  ChevronRight,
  Clock,
  GraduationCap,
  FileText,
  Landmark,
  Layers,
  Compass,
  Hammer,
  TrendingUp,
} from "lucide-react";
import { getPrograms } from "@/services/contentService";
import { getPageSeo } from "@/lib/seo/pageMetadata";

export const metadata = getPageSeo("/departments/polytechnic");

/* Decorative patterns (pure CSS) */
const workshopGridPattern = {
  backgroundImage:
    "linear-gradient(rgba(231,201,135,0.16) 1px, transparent 1px), linear-gradient(90deg, rgba(231,201,135,0.16) 1px, transparent 1px), linear-gradient(rgba(197,161,91,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(197,161,91,0.06) 1px, transparent 1px)",
  backgroundSize: "64px 64px, 64px 64px, 16px 16px, 16px 16px",
  maskImage: "radial-gradient(ellipse at center, black 38%, transparent 82%)",
  WebkitMaskImage:
    "radial-gradient(ellipse at center, black 38%, transparent 82%)",
};

const dotPattern = {
  backgroundImage: "radial-gradient(rgba(163,13,45,0.10) 1px, transparent 1px)",
  backgroundSize: "22px 22px",
};

const smallGrid = {
  backgroundImage:
    "linear-gradient(rgba(197,161,91,0.10) 1px, transparent 1px), linear-gradient(90deg, rgba(197,161,91,0.10) 1px, transparent 1px)",
  backgroundSize: "34px 34px",
};

export default async function PolytechnicDeptPage() {
  const programsData = await getPrograms();
  const polytechnicPrograms = programsData.filter(
  (p) => p.category === "Diploma" && p.level === "Diploma (Polytechnic)"
);

const prog = polytechnicPrograms[0];

  const branches = [
    {
      name: "Diploma in Computer Science",
      seats: "60 Seats",
      desc: "Foundational programming in C/C++, Python, computer hardware maintenance, web technologies, and networking.",
      icon: Laptop,
    },
    {
      name: "Diploma in Mechanical Engineering",
      seats: "60 Seats",
      desc: "Machine shop practice, CNC operation, lathe turning, welding, CAD drafting, and manufacturing technology.",
      icon: Cog,
    },
    // {
    //   name: "Diploma in Civil Engineering",
    //   seats: "60 Seats",
    //   desc: "Site construction supervision, survey instruments, concrete testing, building drawing, and CAD drafting.",
    //   icon: Building2,
    // },
  ];

  return (
    <>
      {/* Custom Precision Craft & Polytechnic Kinetic Animations */}
      <style>{`
        @keyframes gearSpinSlow {
          to { transform: rotate(360deg); }
        }
        @keyframes gearSpinReverse {
          to { transform: rotate(-360deg); }
        }
        @keyframes polyHalo {
          0%, 100% { transform: scale(0.92); opacity: 0.45; }
          50% { transform: scale(1.14); opacity: 0.88; }
        }
        @keyframes craftFloat {
          0%, 100% { transform: translateY(0px) rotate(var(--r, 0deg)); }
          50% { transform: translateY(-10px) rotate(var(--r, 0deg)); }
        }
        .gear-spin-slow { animation: gearSpinSlow 48s linear infinite; }
        .gear-spin-rev { animation: gearSpinReverse 32s linear infinite; }
        .poly-halo { animation: polyHalo 4.8s ease-in-out infinite; }
        .craft-float { animation: craftFloat 6s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .gear-spin-slow, .gear-spin-rev, .poly-halo, .craft-float { animation: none; }
        }
      `}</style>

      {/* ================= ULTRA-PREMIUM FIXED-HEIGHT POLYTECHNIC ROYAL HERO ================= */}
      <header className="relative isolate overflow-hidden bg-[#150610] text-white border-b-2 border-[#C5A15B]/80 min-h-[470px] lg:min-h-[520px] flex items-center">
        {/* Multi-layered Imperial Burgundy, Plum-Crimson & Champagne Gold Backdrop */}
        <div className="absolute inset-0 -z-10" aria-hidden="true">
          <div className="absolute inset-0 bg-gradient-to-br from-[#2B081B] via-[#8A0B2B] to-[#1D0512]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(248,217,144,0.35),transparent_54%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(197,161,91,0.18),transparent_62%)]" />
          <div className="absolute inset-0" style={workshopGridPattern} />

          {/* Diagonal Heritage Pattern */}
          <div
            className="absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                "repeating-linear-gradient(-45deg, #F8D990 0px, #F8D990 1px, transparent 1px, transparent 15px)",
            }}
          />

          {/* Ambient Radial Glows */}
          <div className="absolute -top-28 left-1/4 w-[440px] h-[440px] rounded-full bg-[#C5A15B]/22 blur-3xl" />
          <div className="absolute -bottom-32 -left-20 w-[400px] h-[400px] rounded-full bg-black/55 blur-3xl" />

          {/* Giant Translucent Wrench & Gear Watermark */}
          <Cog
            className="gear-spin-slow hidden xl:block absolute -right-14 -bottom-16 w-96 h-96 text-[#F8D990]/[0.055]"
            strokeWidth={0.85}
          />
        </div>

        {/* Top Shimmer Gold Hairline */}
        <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#4A0622] via-[#F8D990] to-[#4A0622]" />

        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Editorial Title Column (Span 8) */}
            <div className="lg:col-span-8 space-y-5">
              {/* Top Row: Breadcrumbs + Prestige Badge */}
              <div className="flex flex-wrap items-center gap-3">
                <nav
                  aria-label="Breadcrumb"
                  className="inline-flex flex-wrap items-center gap-1.5 text-xs font-medium text-white/85 bg-black/30 backdrop-blur-md border border-[#C5A15B]/40 rounded-full px-4 py-1.5 shadow-sm"
                >
                  <Link
                    href="/"
                    className="flex items-center gap-1 hover:text-[#F8D990] transition-colors"
                  >
                    <Home className="w-3.5 h-3.5 text-[#E7C987]" /> Home
                  </Link>
                  <ChevronRight className="w-3.5 h-3.5 text-[#C5A15B]/60" />
                  <Link
                    href="/academics"
                    className="hover:text-[#F8D990] transition-colors"
                  >
                    Academics
                  </Link>
                  <ChevronRight className="w-3.5 h-3.5 text-[#C5A15B]/60" />
                  <span className="text-[#F8D990] font-semibold">
                    Polytechnic Diploma
                  </span>
                </nav>

                <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#1B0A10] bg-gradient-to-r from-[#F8D990] via-[#E7C987] to-[#C5A15B] px-4 py-1.5 rounded-full shadow-lg shadow-[#C5A15B]/35">
                  <Sparkles className="w-3.5 h-3.5" />
                  Polytechnic Wing
                </span>
              </div>

              {/* Display Heading */}
              <h1 className="font-serif font-black leading-[1.07] tracking-tight text-3xl sm:text-4xl lg:text-[50px]">
                <span className="text-white block">Polytechnic Diploma</span>
                <span className="bg-gradient-to-r from-[#F8D990] via-[#E7C987] to-[#FFF2CC] bg-clip-text text-transparent">
                  in Engineering
                </span>
              </h1>

              {/* Signature Gold & Diamond Rail */}
              <div className="flex items-center gap-3" aria-hidden="true">
                <span className="h-[3px] w-20 rounded-full bg-gradient-to-r from-[#F8D990] to-[#C5A15B]" />
                <span className="h-2.5 w-2.5 rotate-45 border border-[#F8D990] bg-[#A30D2D]" />
                <span className="h-[2px] w-8 rounded-full bg-[#C5A15B]/60" />
              </div>

              {/* Subtitle */}
              <p className="max-w-2xl text-sm sm:text-base leading-[1.8] text-white/85 pl-4 border-l-2 border-[#C5A15B]/85">
                Practice-intensive 3-year technical education directly after
                Class 10th, with seamless direct lateral entry to 2nd-year
                B.Tech.
              </p>

              {/* 3 Key Highlights Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 max-w-2xl">
                <div className="flex items-center gap-2.5 rounded-2xl bg-white/[0.08] backdrop-blur-md border border-white/15 px-3.5 py-2.5">
                  <span className="w-8 h-8 shrink-0 rounded-xl bg-gradient-to-br from-[#F8D990] to-[#C5A15B] text-[#1B0A10] flex items-center justify-center shadow">
                    <GraduationCap className="w-4 h-4" />
                  </span>
                  <div className="text-xs">
                    <strong className="text-white block leading-tight">
                      After Class 10th
                    </strong>
                    <span className="text-[10px] text-white/70">
                      3-Year RGPV Diploma
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 rounded-2xl bg-white/[0.08] backdrop-blur-md border border-white/15 px-3.5 py-2.5">
                  <span className="w-8 h-8 shrink-0 rounded-xl bg-white/10 border border-[#C5A15B]/45 text-[#F8D990] flex items-center justify-center">
                    <TrendingUp className="w-4 h-4" />
                  </span>
                  <div className="text-xs">
                    <strong className="text-white block leading-tight">
                      Direct 2nd Yr B.Tech
                    </strong>
                    <span className="text-[10px] text-white/70">
                      Lateral Entry Pathway
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 rounded-2xl bg-white/[0.08] backdrop-blur-md border border-white/15 px-3.5 py-2.5">
                  <span className="w-8 h-8 shrink-0 rounded-xl bg-white/10 border border-[#C5A15B]/45 text-[#F8D990] flex items-center justify-center">
                    <Wrench className="w-4 h-4" />
                  </span>
                  <div className="text-xs">
                    <strong className="text-white block leading-tight">
                      120 Total Seats
                    </strong>
                    <span className="text-[10px] text-white/70">
                      CSE • Mechanical
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Multi-Discipline Craft Medallion & Satellite Cluster (Span 4) */}
            <div
              className="lg:col-span-4 hidden lg:flex items-center justify-center relative h-[350px]"
              aria-hidden="true"
            >
              {/* Pulsing Champagne Aura */}
              <div className="poly-halo absolute w-56 h-56 rounded-full bg-gradient-to-br from-[#F8D990]/30 via-[#A30D2D]/30 to-transparent blur-xl" />

              {/* Rotating Orbital Precision Rings */}
              <div className="gear-spin-slow absolute w-[315px] h-[315px] rounded-full border border-dashed border-[#C5A15B]/50" />
              <div className="gear-spin-rev absolute w-[248px] h-[248px] rounded-full border border-dotted border-white/25" />

              {/* Center Royal Polytechnic Medallion */}
              <div className="relative z-10 w-36 h-36 rounded-full p-[2.5px] bg-gradient-to-br from-[#F8D990] via-[#C5A15B] to-[#720D27] shadow-[0_25px_60px_-10px_rgba(0,0,0,0.8)]">
                <div className="w-full h-full rounded-full bg-gradient-to-br from-[#3B0615] via-[#720D27] to-[#1D050B] flex flex-col items-center justify-center text-center p-3">
                  <Wrench
                    className="w-12 h-12 text-[#F8D990] drop-shadow"
                    strokeWidth={1.6}
                  />
                  <span className="mt-1.5 text-[9px] font-extrabold uppercase tracking-[0.2em] text-[#E7C987]">
                    RGPV • Diploma
                  </span>
                </div>
              </div>

              {/* 4 Floating Discipline Satellite Cards */}
              <div
                className="craft-float absolute top-3 left-5 w-14 h-14 rounded-2xl bg-[#2A0610]/90 backdrop-blur-xl border border-[#C5A15B]/55 shadow-xl flex items-center justify-center text-[#F8D990]"
                style={{ "--r": "-6deg" }}
              >
                <Laptop className="w-6 h-6" strokeWidth={1.7} />
              </div>

              <div
                className="craft-float absolute top-4 right-4 w-14 h-14 rounded-2xl bg-gradient-to-br from-[#F8D990] to-[#C5A15B] shadow-xl flex items-center justify-center text-[#1B0A10]"
                style={{ "--r": "8deg", animationDelay: "1.5s" }}
              >
                <Cog className="w-6 h-6" strokeWidth={1.8} />
              </div>

              <div
                className="craft-float absolute bottom-5 left-6 w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/25 shadow-xl flex items-center justify-center text-white"
                style={{ "--r": "6deg", animationDelay: "3s" }}
              >
                <Building2 className="w-6 h-6" strokeWidth={1.7} />
              </div>

              <div
                className="craft-float absolute bottom-3 right-6 w-14 h-14 rounded-2xl bg-[#2A0610]/90 backdrop-blur-xl border border-[#C5A15B]/55 shadow-xl flex items-center justify-center text-[#E7C987]"
                style={{ "--r": "-8deg", animationDelay: "4.5s" }}
              >
                <Hammer className="w-6 h-6" strokeWidth={1.7} />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Gold Gradient Line */}
        <div className="absolute bottom-0 inset-x-0 h-[4px] bg-gradient-to-r from-[#4A0622] via-[#F8D990] to-[#4A0622]" />
      </header>

      {/* ================= CONTENT ================= */}
      <section className="relative overflow-hidden py-20 bg-gradient-to-b from-white via-[#FDFBFB] to-white border-b border-gray-200">
        {/* Background decoration */}
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
        >
          <div
            className="absolute inset-x-0 top-0 h-[480px] opacity-70"
            style={dotPattern}
          />
          <div className="absolute -top-32 -left-32 w-[420px] h-[420px] rounded-full bg-[#A30D2D]/10 blur-3xl" />
          <div className="absolute top-1/3 -right-40 w-[460px] h-[460px] rounded-full bg-[#C5A15B]/15 blur-3xl" />
          <div className="absolute bottom-0 left-1/4 w-[380px] h-[380px] rounded-full bg-[#A30D2D]/5 blur-3xl" />
          <Wrench
            className="absolute top-40 right-8 w-60 h-60 text-[#A30D2D]/[0.04] -rotate-12 hidden lg:block"
            strokeWidth={1}
          />
          <Cog
            className="absolute bottom-32 left-4 w-56 h-56 text-[#C5A15B]/[0.07] rotate-6 hidden lg:block"
            strokeWidth={1}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Editorial Column (Span 8) */}
            <div className="lg:col-span-8 space-y-8">
              <div className="space-y-5 relative pl-6 border-l-2 border-[#C5A15B]/60">
                <span className="absolute -left-[5px] top-1 w-2 h-2 rounded-full bg-[#A30D2D] ring-4 ring-[#A30D2D]/15" />

                <span className="inline-flex items-center gap-2 text-xs font-bold text-[#A30D2D] uppercase tracking-[0.2em]">
                  <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#A30D2D] to-[#7A0A22] text-white flex items-center justify-center shadow-lg shadow-[#A30D2D]/25">
                    <Compass className="w-[18px] h-[18px]" />
                  </span>
                  Foundational Technical Craft
                </span>

                <h2 className="text-2xl sm:text-4xl font-extrabold text-[#242126] font-serif leading-tight tracking-tight">
                  Empowering Students with Hands-on Engineering Skills Right
                  After 10th Grade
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
                  Affiliated to Rajiv Gandhi Proudyogiki Vishwavidyalaya
                  (Polytechnic Division), Bhopal, and approved by AICTE, our
                  diploma programs prepare junior engineering technicians, CAD
                  draftsmen, and plant supervisors who can immediately join
                  industry or pursue direct lateral entry into the 2nd Year (3rd
                  Semester) of B.Tech.
                </p>
              </div>

              {/* 3 Branches Cards */}
              <div className="space-y-4 pt-2">
                <h3 className="flex items-center gap-3 text-lg font-bold text-[#242126] font-serif">
                  <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#C5A15B] to-[#A8843E] text-white flex items-center justify-center shadow-md shadow-[#C5A15B]/30">
                    <Layers className="w-5 h-5" />
                  </span>
                  Diploma Disciplines Offered
                </h3>

                <div className="space-y-4">
                  {branches.map((b, bIdx) => {
                    const BranchIcon = b.icon;
                    return (
                      <div
                        key={bIdx}
                        className="group relative overflow-hidden p-6 rounded-3xl bg-gradient-to-br from-white via-[#FAF8F8] to-[#F9EDEF]/60 border border-gray-200/90 hover:border-[#A30D2D]/40 shadow-sm hover:shadow-xl hover:shadow-[#A30D2D]/10 hover:-translate-y-1 transition-all duration-500"
                      >
                        <span className="absolute left-0 top-0 h-full w-1.5 bg-gradient-to-b from-[#A30D2D] via-[#C5A15B] to-[#A30D2D]" />
                        <BranchIcon
                          className="pointer-events-none absolute -right-4 -bottom-4 w-28 h-28 text-[#A30D2D]/[0.05] group-hover:text-[#A30D2D]/[0.1] group-hover:scale-110 transition-all duration-700"
                          strokeWidth={1.2}
                        />

                        <div className="relative flex items-start gap-4">
                          <span className="w-12 h-12 shrink-0 rounded-2xl bg-gradient-to-br from-[#A30D2D] to-[#6E081E] text-white flex items-center justify-center shadow-md shadow-[#A30D2D]/25 ring-4 ring-white group-hover:rotate-6 transition-transform duration-500">
                            <BranchIcon className="w-5 h-5" />
                          </span>

                          <div className="flex-1 space-y-1.5">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <h4 className="font-bold text-base text-[#242126] font-serif group-hover:text-[#A30D2D] transition-colors">
                                {b.name}
                              </h4>
                              <span className="text-[10px] font-extrabold uppercase tracking-wider bg-gradient-to-r from-[#F9EDEF] to-[#FBF3E3] text-[#A30D2D] border border-[#C5A15B]/40 px-3 py-1 rounded-full">
                                {b.seats}
                              </span>
                            </div>
                            <p className="text-xs sm:text-[13px] text-[#77727A] leading-relaxed">
                              {b.desc}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Direct Lateral Entry Advantage */}
              <div className="relative overflow-hidden p-7 rounded-3xl bg-gradient-to-br from-[#F9EDEF]/85 via-[#FDF6F7] to-[#FBF3E3]/70 border border-[#C5A15B]/50 shadow-lg shadow-[#A30D2D]/5 space-y-2.5">
                <span className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#A30D2D] via-[#C5A15B] to-[#A30D2D]" />
                <Award
                  className="pointer-events-none absolute -right-4 -bottom-4 w-28 h-28 text-[#A30D2D]/[0.07]"
                  strokeWidth={1.2}
                />
                <h4 className="relative text-base font-bold text-[#720D27] font-serif flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-xl bg-[#A30D2D] text-[#F8D990] flex items-center justify-center shadow-sm">
                    <CheckCircle2 className="w-4 h-4" />
                  </span>
                  Direct B.Tech Lateral Entry Pathway
                </h4>
                <p className="relative text-xs sm:text-[13px] text-[#77727A] leading-relaxed pl-10">
                  Upon completing the 3-year Diploma with 45% marks (40% for
                  reserved category), scholars can gain direct admission into
                  the 2nd Year (3rd Semester) of B.Tech at Baderia Global
                  without needing to appear for Class 12th or JEE Main.
                </p>
              </div>
            </div>

            {/* Right Card: Polytechnic Admissions (Sticky) */}
            <div className="lg:col-span-4 relative group lg:sticky lg:top-28">
              <div className="absolute -inset-1 rounded-[32px] bg-gradient-to-br from-[#C5A15B]/50 via-transparent to-[#A30D2D]/40 blur-sm opacity-70 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative bg-white rounded-[28px] border border-[#C5A15B]/40 shadow-xl shadow-[#A30D2D]/5 overflow-hidden">
                {/* Header band */}
                <div className="relative px-6 py-4 bg-gradient-to-r from-[#242126] via-[#3a1620] to-[#A30D2D] overflow-hidden">
                  <div
                    className="absolute inset-0 opacity-20"
                    style={smallGrid}
                  />
                  <Wrench
                    className="absolute -right-3 -bottom-4 w-20 h-20 text-[#C5A15B]/25"
                    strokeWidth={1.2}
                  />
                  <span className="relative flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.25em] text-[#C5A15B]">
                    <ShieldCheck className="w-4 h-4" />
                    Polytechnic Admissions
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
                        <strong className="text-sm text-[#242126]">
                          3 Years (6 Semesters)
                        </strong>
                      </div>
                    </div>
                    <div className="pt-3 flex items-start gap-3">
                      <span className="mt-0.5 w-8 h-8 shrink-0 rounded-lg bg-[#A30D2D] text-white flex items-center justify-center shadow-md shadow-[#A30D2D]/30">
                        <FileText className="w-4 h-4" />
                      </span>
                      <div>
                        <span className="text-gray-500 block">Eligibility</span>
                        <strong className="text-xs text-[#242126]">
                          Passed 10th (SSC) with min 35% marks
                        </strong>
                      </div>
                    </div>
                    <div className="pt-3 flex items-start gap-3">
                      <span className="mt-0.5 w-8 h-8 shrink-0 rounded-lg bg-[#F9EDEF] text-[#A30D2D] flex items-center justify-center">
                        <Landmark className="w-4 h-4" />
                      </span>
                      <div>
                        <span className="text-gray-500 block">Counseling</span>
                        <strong className="text-xs text-[#242126]">
                          DTE MP Online PPT / CLC Rounds
                        </strong>
                      </div>
                    </div>
                  </div>

                  <Link
                    href="/admissions/apply"
                    className="group/btn w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#A30D2D] to-[#7A0A22] hover:from-[#8C0B26] hover:to-[#650819] text-white text-xs font-bold py-3.5 px-4 rounded-xl text-center transition-all shadow-lg shadow-[#A30D2D]/25 hover:shadow-xl hover:-translate-y-0.5"
                  >
                    Apply for Polytechnic Diploma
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