import Link from "next/link";
import {
  Cog,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Wrench,
  Flame,
  Award,
  Users,
  Sparkles,
  Quote,
  Home,
  ChevronRight,
  Mail,
  GraduationCap,
  FlaskConical,
  Compass,
  Gauge,
  Zap,
  Settings,
  Cpu,
} from "lucide-react";
import { getDepartments } from "@/services/contentService";
import { getPageSeo } from "@/lib/seo/pageMetadata";

export const metadata = getPageSeo("/departments/mechanical-engineering");

/* Decorative patterns (pure CSS) */
const blueprintGridPattern = {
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

export default async function MechanicalEngineeringDeptPage() {
  const departmentsData = await getDepartments();
  const dept = departmentsData.find((d) => d.id === "mechanical-engineering") || { hod: {}, mission: [], faculty: [], laboratories: [], programsOffered: [], keyStats: [] };

  return (
    <>
      {/* Custom Precision Gear & Turbine Kinetic Animations */}
      <style>{`
        @keyframes gearClockwise {
          to { transform: rotate(360deg); }
        }
        @keyframes gearCounterClockwise {
          to { transform: rotate(-360deg); }
        }
        @keyframes turbinePulse {
          0%, 100% { transform: scale(0.92); opacity: 0.45; }
          50% { transform: scale(1.14); opacity: 0.88; }
        }
        @keyframes mechFloat {
          0%, 100% { transform: translateY(0px) rotate(var(--r, 0deg)); }
          50% { transform: translateY(-10px) rotate(var(--r, 0deg)); }
        }
        .gear-cw { animation: gearClockwise 34s linear infinite; }
        .gear-ccw { animation: gearCounterClockwise 26s linear infinite; }
        .gear-cw-slow { animation: gearClockwise 60s linear infinite; }
        .turbine-pulse { animation: turbinePulse 4.6s ease-in-out infinite; }
        .mech-float { animation: mechFloat 6s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .gear-cw, .gear-ccw, .gear-cw-slow, .turbine-pulse, .mech-float { animation: none; }
        }
      `}</style>

      {/* ================= ULTRA-PREMIUM FIXED-HEIGHT MECHANICAL & ROBOTICS ROYAL HERO ================= */}
      <header className="relative isolate overflow-hidden bg-[#17050B] text-white border-b-2 border-[#C5A15B]/80 min-h-[470px] lg:min-h-[520px] flex items-center">
        {/* Multi-layered Crimson, Forged Burgundy & Brushed Champagne Gold Backdrop */}
        <div className="absolute inset-0 -z-10" aria-hidden="true">
          <div className="absolute inset-0 bg-gradient-to-br from-[#3D0616] via-[#8E0B26] to-[#1F040B]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(248,217,144,0.34),transparent_54%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(0,0,0,0.65),transparent_62%)]" />
          <div className="absolute inset-0" style={blueprintGridPattern} />

          {/* Machined Brushed-Metal Diagonal Stripes */}
          <div
            className="absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                "repeating-linear-gradient(-45deg, #F8D990 0px, #F8D990 1px, transparent 1px, transparent 14px)",
            }}
          />

          {/* Ambient Radial Glows */}
          <div className="absolute -top-28 left-1/4 w-[440px] h-[440px] rounded-full bg-[#C5A15B]/22 blur-3xl" />
          <div className="absolute -bottom-32 -left-20 w-[400px] h-[400px] rounded-full bg-black/55 blur-3xl" />

          {/* Giant Translucent Interlocking Gear Watermark */}
          <Cog
            className="gear-cw-slow hidden xl:block absolute -right-14 -bottom-16 w-96 h-96 text-[#F8D990]/[0.055]"
            strokeWidth={0.85}
          />
        </div>

        {/* Top Shimmer Gold Hairline */}
        <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#59071A] via-[#F8D990] to-[#59071A]" />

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
                    Mechanical Engineering
                  </span>
                </nav>

                <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#1B0A10] bg-gradient-to-r from-[#F8D990] via-[#E7C987] to-[#C5A15B] px-4 py-1.5 rounded-full shadow-lg shadow-[#C5A15B]/35">
                  <Sparkles className="w-3.5 h-3.5" />
                  Engineering Department
                </span>
              </div>

              {/* Display Heading */}
              <h1 className="font-serif font-black leading-[1.07] tracking-tight text-3xl sm:text-4xl lg:text-[50px]">
                <span className="text-white block">
                  Department of Mechanical
                </span>
                <span className="bg-gradient-to-r from-[#F8D990] via-[#E7C987] to-[#FFF2CC] bg-clip-text text-transparent">
                  Engineering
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
                Bridging thermodynamics, manufacturing craft, robotics,
                automated CAD/CAM modeling, and green electric mobility.
              </p>

              {/* 3 Core Engineering Domain Chips */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 max-w-2xl">
                <div className="flex items-center gap-2.5 rounded-2xl bg-white/[0.08] backdrop-blur-md border border-white/15 px-3.5 py-2.5">
                  <span className="w-8 h-8 shrink-0 rounded-xl bg-gradient-to-br from-[#F8D990] to-[#C5A15B] text-[#1B0A10] flex items-center justify-center shadow">
                    <Settings className="w-4 h-4" />
                  </span>
                  <div className="text-xs">
                    <strong className="text-white block leading-tight">
                      CNC &amp; CAD/CAM
                    </strong>
                    <span className="text-[10px] text-white/70">
                      10,000+ Sq. Ft. Workshop
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 rounded-2xl bg-white/[0.08] backdrop-blur-md border border-white/15 px-3.5 py-2.5">
                  <span className="w-8 h-8 shrink-0 rounded-xl bg-white/10 border border-[#C5A15B]/45 text-[#F8D990] flex items-center justify-center">
                    <Zap className="w-4 h-4" />
                  </span>
                  <div className="text-xs">
                    <strong className="text-white block leading-tight">
                      EV &amp; BAJA SAE
                    </strong>
                    <span className="text-[10px] text-white/70">
                      ATV &amp; Green Mobility
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 rounded-2xl bg-white/[0.08] backdrop-blur-md border border-white/15 px-3.5 py-2.5">
                  <span className="w-8 h-8 shrink-0 rounded-xl bg-white/10 border border-[#C5A15B]/45 text-[#F8D990] flex items-center justify-center">
                    <Flame className="w-4 h-4" />
                  </span>
                  <div className="text-xs">
                    <strong className="text-white block leading-tight">
                      Thermal &amp; Robotics
                    </strong>
                    <span className="text-[10px] text-white/70">
                      Fluid &amp; Automation Labs
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Precision Gearbox & Turbine Medallion Cluster (Span 4) */}
            <div
              className="lg:col-span-4 hidden lg:flex items-center justify-center relative h-[350px]"
              aria-hidden="true"
            >
              {/* Soft Pulsing Gold Turbine Glow */}
              <div className="turbine-pulse absolute w-56 h-56 rounded-full bg-gradient-to-br from-[#F8D990]/30 via-[#A30D2D]/30 to-transparent blur-xl" />

              {/* Outer Precision Caliper Ring */}
              <div className="gear-cw-slow absolute w-[315px] h-[315px] rounded-full border border-dashed border-[#C5A15B]/50" />
              <div className="gear-ccw absolute w-[250px] h-[250px] rounded-full border border-dotted border-white/25" />

              {/* Interlocking Secondary Gold Gear (Top-Right Orbit) */}
              <div className="absolute top-9 right-11 w-16 h-16 rounded-full bg-[#2A0610]/85 border border-[#C5A15B]/50 flex items-center justify-center shadow-lg">
                <Cog
                  className="gear-ccw w-11 h-11 text-[#E7C987]/80"
                  strokeWidth={1.5}
                />
              </div>

              {/* Center Precision Forged Medallion */}
              <div className="relative z-10 w-36 h-36 rounded-full p-[2.5px] bg-gradient-to-br from-[#F8D990] via-[#C5A15B] to-[#720D27] shadow-[0_25px_60px_-10px_rgba(0,0,0,0.8)]">
                <div className="w-full h-full rounded-full bg-gradient-to-br from-[#3B0615] via-[#720D27] to-[#1D050B] flex flex-col items-center justify-center text-center p-3">
                  <Cog
                    className="gear-cw w-13 h-13 text-[#F8D990] drop-shadow"
                    strokeWidth={1.6}
                  />
                  <span className="mt-1.5 text-[9px] font-extrabold uppercase tracking-[0.2em] text-[#E7C987]">
                    CAD • EV • SAE
                  </span>
                </div>
              </div>

              {/* 4 Floating Industrial Satellite Nodes */}
              <div
                className="mech-float absolute top-3 left-5 w-14 h-14 rounded-2xl bg-[#2A0610]/90 backdrop-blur-xl border border-[#C5A15B]/55 shadow-xl flex items-center justify-center text-[#F8D990]"
                style={{ "--r": "-6deg" }}
              >
                <Wrench className="w-6 h-6" strokeWidth={1.7} />
              </div>

              <div
                className="mech-float absolute top-4 right-4 w-14 h-14 rounded-2xl bg-gradient-to-br from-[#F8D990] to-[#C5A15B] shadow-xl flex items-center justify-center text-[#1B0A10]"
                style={{ "--r": "8deg", animationDelay: "1.5s" }}
              >
                <Flame className="w-6 h-6" strokeWidth={1.8} />
              </div>

              <div
                className="mech-float absolute bottom-5 left-6 w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/25 shadow-xl flex items-center justify-center text-white"
                style={{ "--r": "6deg", animationDelay: "3s" }}
              >
                <Gauge className="w-6 h-6" strokeWidth={1.7} />
              </div>

              <div
                className="mech-float absolute bottom-3 right-6 w-14 h-14 rounded-2xl bg-[#2A0610]/90 backdrop-blur-xl border border-[#C5A15B]/55 shadow-xl flex items-center justify-center text-[#E7C987]"
                style={{ "--r": "-8deg", animationDelay: "4.5s" }}
              >
                <Cpu className="w-6 h-6" strokeWidth={1.7} />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Gold Gradient Line */}
        <div className="absolute bottom-0 inset-x-0 h-[4px] bg-gradient-to-r from-[#59071A] via-[#F8D990] to-[#59071A]" />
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
          <Cog
            className="absolute top-40 right-8 w-60 h-60 text-[#A30D2D]/[0.04] -rotate-12 hidden lg:block"
            strokeWidth={1}
          />
          <Wrench
            className="absolute bottom-32 left-4 w-56 h-56 text-[#C5A15B]/[0.07] rotate-6 hidden lg:block"
            strokeWidth={1}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {/* Key Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {dept.keyStats.map((st, idx) => {
              const StatIcon = [Users, Award, Wrench, GraduationCap][idx % 4];
              return (
                <div
                  key={idx}
                  className="group relative overflow-hidden bg-gradient-to-br from-white via-[#FAF8F8] to-[#F9EDEF]/70 p-6 rounded-3xl border border-gray-200 hover:border-[#A30D2D]/40 text-center shadow-sm hover:shadow-2xl hover:shadow-[#A30D2D]/10 hover:-translate-y-1.5 transition-all duration-500"
                >
                  <span className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#A30D2D] via-[#C5A15B] to-[#A30D2D]" />
                  <StatIcon
                    className="absolute -right-4 -bottom-4 w-24 h-24 text-[#A30D2D]/[0.05] group-hover:text-[#A30D2D]/[0.1] group-hover:scale-110 transition-all duration-700"
                    strokeWidth={1.2}
                  />
                  <span className="relative mx-auto mb-3 w-11 h-11 rounded-2xl bg-gradient-to-br from-[#A30D2D] to-[#6E081E] text-white flex items-center justify-center shadow-lg shadow-[#A30D2D]/30 ring-4 ring-white group-hover:rotate-6 transition-transform duration-500">
                    <StatIcon className="w-5 h-5" />
                  </span>
                  <span className="relative text-2xl sm:text-4xl font-black text-[#A30D2D] font-serif block">
                    {st.value}
                  </span>
                  <span className="relative text-xs font-semibold text-gray-600 block mt-1.5">
                    {st.label}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Overview & HOD */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Content (Span 7) */}
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-5 relative pl-6 border-l-2 border-[#C5A15B]/60">
                <span className="absolute -left-[5px] top-1 w-2 h-2 rounded-full bg-[#A30D2D] ring-4 ring-[#A30D2D]/15" />

                <span className="inline-flex items-center gap-2 text-xs font-bold text-[#A30D2D] uppercase tracking-[0.2em]">
                  <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#A30D2D] to-[#7A0A22] text-white flex items-center justify-center shadow-lg shadow-[#A30D2D]/25">
                    <Compass className="w-[18px] h-[18px]" />
                  </span>
                  Department Overview
                </span>

                <h2 className="text-2xl sm:text-4xl font-extrabold text-[#242126] font-serif leading-tight tracking-tight">
                  {dept.tagline}
                </h2>

                <div className="flex items-center gap-2" aria-hidden="true">
                  <span className="h-[3px] w-16 rounded-full bg-gradient-to-r from-[#A30D2D] to-[#C5A15B]" />
                  <span className="h-[3px] w-3 rounded-full bg-[#C5A15B]/60" />
                  <span className="h-[3px] w-1.5 rounded-full bg-[#C5A15B]/30" />
                </div>

                <p className="text-sm sm:text-[15px] text-[#77727A] leading-[1.9]">
                  Mechanical Engineering at Baderia Global is an experiential
                  playground for future automotive designers, thermal power
                  specialists, and automation engineers. Operating a massive{" "}
                  <strong className="text-[#242126]">
                    10,000+ sq. ft. Central Workshop
                  </strong>{" "}
                  equipped with industrial production lathes, milling machines,
                  shaper bays, and advanced CNC machining centers.
                </p>
                <p className="text-sm sm:text-[15px] text-[#77727A] leading-[1.9]">
                  Student innovation teams actively design and fabricate
                  all-terrain vehicles (ATVs) and Go-Karts, competing in
                  prestigious national BAJA SAE and automotive engineering
                  symposiums.
                </p>
              </div>

              {/* Programs Offered */}
              <div className="relative overflow-hidden p-7 rounded-3xl bg-gradient-to-br from-[#FAF8F8] via-white to-[#F9EDEF] border border-[#C5A15B]/40 shadow-lg shadow-[#A30D2D]/5 space-y-4">
                <span className="absolute left-0 top-0 h-full w-1.5 bg-gradient-to-b from-[#A30D2D] via-[#C5A15B] to-[#A30D2D]" />
                <GraduationCap
                  className="pointer-events-none absolute -right-6 -top-6 w-36 h-36 text-[#A30D2D]/[0.05]"
                  strokeWidth={1}
                />

                <h3 className="relative flex items-center gap-3 text-base font-bold text-[#242126] font-serif">
                  <span className="w-10 h-10 rounded-xl bg-[#F9EDEF] text-[#A30D2D] flex items-center justify-center">
                    <GraduationCap className="w-5 h-5" />
                  </span>
                  Programs Offered
                </h3>
                <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {dept.programsOffered.map((prog, pIdx) => (
                    <div
                      key={pIdx}
                      className="flex items-center gap-2.5 text-xs font-semibold text-gray-800 bg-white/90 border border-gray-100 hover:border-[#A30D2D]/30 rounded-xl px-3.5 py-2.5 transition-colors"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#A30D2D] shrink-0" />
                      <span>{prog}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* HOD Card (Span 5) */}
            <div className="lg:col-span-5 relative group">
              <div className="absolute -inset-1 rounded-[32px] bg-gradient-to-br from-[#C5A15B]/50 via-transparent to-[#A30D2D]/40 blur-sm opacity-70 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative bg-white rounded-[28px] border border-[#C5A15B]/40 shadow-xl shadow-[#A30D2D]/5 overflow-hidden">
                {/* Header band */}
                <div className="relative px-7 py-4 bg-gradient-to-r from-[#242126] via-[#3a1620] to-[#A30D2D] overflow-hidden">
                  <div
                    className="absolute inset-0 opacity-20"
                    style={smallGrid}
                  />
                  <Award
                    className="absolute -right-3 -bottom-4 w-20 h-20 text-[#C5A15B]/25"
                    strokeWidth={1.2}
                  />
                  <span className="relative flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.25em] text-[#C5A15B]">
                    <ShieldCheck className="w-4 h-4" />
                    Head of Department (HOD)
                  </span>
                </div>

                <div className="p-7 space-y-5 bg-gradient-to-b from-[#FAF8F8] to-white">
                  <div className="flex items-center gap-4">
                    <div className="relative shrink-0">
                      <span className="absolute -inset-1.5 rounded-[22px] bg-gradient-to-br from-[#C5A15B] to-[#A30D2D] opacity-70 blur-[2px]" />
                      <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-[#A30D2D] to-[#720D27] text-white flex items-center justify-center font-bold font-serif text-xl shadow-lg ring-2 ring-white">
                        SP
                      </div>
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-[#242126] font-serif">
                        {dept.hod.name}
                      </h3>
                      <span className="text-xs text-[#A30D2D] font-medium block">
                        {dept.hod.designation}
                      </span>
                      <span className="text-[11px] text-gray-500 block">
                        {dept.hod.qualification} • {dept.hod.experience}
                      </span>
                    </div>
                  </div>

                  <div className="relative p-5 bg-white rounded-2xl border border-gray-200 text-xs text-[#77727A] italic leading-relaxed font-serif">
                    <Quote className="absolute -top-3 left-4 w-7 h-7 p-1.5 rounded-full bg-[#A30D2D] text-white" />
                    <Quote
                      className="absolute right-3 bottom-3 w-10 h-10 text-[#C5A15B]/20 rotate-180"
                      strokeWidth={1.5}
                    />
                    <span className="relative block pt-1">
                      &ldquo;{dept.hod.message}&rdquo;
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs pt-1 bg-[#F9EDEF]/60 border border-[#A30D2D]/10 rounded-xl px-4 py-3">
                    <span className="flex shrink-0 items-center gap-1.5 text-gray-500">
                      <Mail className="w-3.5 h-3.5 text-[#C5A15B]" />
                      Official Desk:
                    </span>
                    <a
                      href={`mailto:${dept.hod.email}`}
                      className="break-all font-bold text-[#A30D2D] hover:underline underline-offset-4"
                    >
                      {dept.hod.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Laboratories */}
          <div className="space-y-8">
            <div className="flex items-center gap-4 pb-5 border-b border-[#C5A15B]/30">
              <span className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#C5A15B] to-[#A8843E] text-white flex items-center justify-center shadow-lg shadow-[#C5A15B]/30">
                <FlaskConical className="w-6 h-6" />
              </span>
              <div className="max-w-2xl">
                <span className="text-xs font-bold text-[#A30D2D] uppercase tracking-[0.2em] block">
                  Hands-on Infrastructure
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#242126] font-serif mt-1">
                  Central Workshops &amp; Simulation Laboratories
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {dept.laboratories.map((lab, lIdx) => {
                const LabIcon = [Cog, Flame, Wrench, Gauge, Settings][lIdx % 5];
                return (
                  <div
                    key={lIdx}
                    className="group relative overflow-hidden bg-gradient-to-br from-white via-[#FAF8F8] to-[#F9EDEF]/60 p-7 rounded-3xl border border-gray-200 hover:border-[#A30D2D]/40 shadow-sm hover:shadow-2xl hover:shadow-[#A30D2D]/10 hover:-translate-y-1.5 transition-all duration-500 space-y-3"
                  >
                    <span className="absolute top-0 left-0 h-1 w-0 group-hover:w-full bg-gradient-to-r from-[#A30D2D] via-[#C5A15B] to-[#A30D2D] transition-all duration-700" />
                    <LabIcon
                      className="absolute -right-6 -bottom-6 w-32 h-32 text-[#A30D2D]/[0.05] group-hover:text-[#A30D2D]/[0.09] group-hover:scale-110 group-hover:-rotate-6 transition-all duration-700"
                      strokeWidth={1.2}
                    />
                    <span className="absolute -top-10 -left-10 w-32 h-32 rounded-full bg-[#C5A15B]/15 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                    <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-[#A30D2D] to-[#6E081E] text-white flex items-center justify-center font-bold shadow-lg shadow-[#A30D2D]/30 ring-4 ring-white group-hover:scale-105 group-hover:rotate-3 transition-transform duration-500">
                      <LabIcon className="w-6 h-6" />
                    </div>
                    <h4 className="relative font-bold text-base text-[#242126] font-serif group-hover:text-[#A30D2D] transition-colors">
                      {lab.name}
                    </h4>
                    <p className="relative text-xs text-[#77727A] leading-relaxed">
                      {lab.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Faculty (Royal Circular Medallion Cards) */}
          <div className="space-y-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#C5A15B]/35">
              <div className="flex items-center gap-4">
                <span className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#A30D2D] via-[#880A24] to-[#59071A] text-[#F8D990] border border-[#C5A15B]/50 flex items-center justify-center shadow-lg shadow-[#A30D2D]/25">
                  <Users className="w-6 h-6" />
                </span>
                <div className="max-w-2xl">
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#A30D2D] uppercase tracking-[0.22em]">
                    <Sparkles className="w-3.5 h-3.5 text-[#C5A15B]" />
                    Department Professors
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#242126] font-serif mt-1">
                    Mechanical Engineering Faculty
                  </h3>
                </div>
              </div>

              <div
                className="hidden sm:flex items-center gap-2"
                aria-hidden="true"
              >
                <span className="h-[3px] w-14 rounded-full bg-gradient-to-r from-[#A30D2D] to-[#C5A15B]" />
                <span className="h-2.5 w-2.5 rotate-45 border border-[#C5A15B] bg-[#A30D2D]" />
                <span className="h-[3px] w-5 rounded-full bg-[#C5A15B]/60" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-7 gap-y-16 pt-16">
              {dept.faculty.map((f, fIdx) => (
                <div
                  key={fIdx}
                  className="group relative rounded-[26px] p-[1.5px] bg-gradient-to-b from-[#E6D1D5] via-[#DFC7CC] to-[#C5A15B]/45 hover:from-[#C5A15B] hover:via-[#A30D2D] hover:to-[#C5A15B] shadow-[0_14px_34px_-16px_rgba(163,13,45,0.18)] hover:shadow-[0_28px_56px_-18px_rgba(163,13,45,0.38)] hover:-translate-y-2.5 transition-all duration-500 flex flex-col"
                >
                  {/* Main Inner Card Surface */}
                  <div className="relative h-full rounded-[24.5px] bg-gradient-to-b from-[#FFFFFF] via-[#FDF7F8] to-[#F6E8EA] px-6 pt-20 pb-5 text-center flex flex-col justify-between overflow-visible">
                    {/* Subtle Ambient Inner Sheen & Corner Glow */}
                    <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[24.5px]">
                      <div className="absolute -top-12 inset-x-6 h-28 rounded-full bg-gradient-to-b from-[#C5A15B]/15 to-transparent blur-2xl opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
                      <div className="absolute -bottom-12 -right-12 w-32 h-32 rounded-full bg-[#A30D2D]/[0.06] blur-2xl" />
                      <GraduationCap
                        className="absolute -right-4 bottom-10 w-24 h-24 text-[#A30D2D]/[0.035] group-hover:text-[#C5A15B]/[0.12] group-hover:rotate-12 transition-all duration-700"
                        strokeWidth={1.1}
                      />
                    </div>

                    {/* Overlapping Circular Portrait / Avatar Medallion */}
                    <div className="absolute -top-16 left-1/2 -translate-x-1/2 flex flex-col items-center z-20">
                      {/* Outer Halo Ring */}
                      <div className="relative w-32 h-32 rounded-full p-1.5 bg-gradient-to-br from-white via-[#F9EFEF] to-[#EBD5D9] shadow-[0_14px_30px_-8px_rgba(163,13,45,0.28)] ring-1 ring-[#E5CFD3] group-hover:from-[#FFF9EC] group-hover:via-[#E6C984] group-hover:to-[#C5A15B] group-hover:ring-[#C5A15B] group-hover:shadow-[0_18px_36px_-8px_rgba(197,161,91,0.45)] transition-all duration-500">
                        {/* Inner Portrait Frame */}
                        <div className="relative w-full h-full rounded-full overflow-hidden bg-gradient-to-b from-[#F5E4E7] via-[#FAF0F1] to-[#EAD1D5] border-[3px] border-[#E5C2C7] group-hover:border-white flex items-center justify-center transition-colors duration-500">
                          {f.image ? (
                            <img
                              src={f.image}
                              alt={`${f.name}, ${f.role}`}
                              width={320}
                              height={320}
                              loading="lazy"
                              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                            />
                          ) : (
                            <div className="flex flex-col items-center justify-center text-[#9E5D68] group-hover:text-[#A30D2D] transition-colors duration-500">
                              <svg
                                viewBox="0 0 64 64"
                                className="w-14 h-14"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.3"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <circle cx="32" cy="22" r="9.5" />
                                <path d="M16 47c1.8-7.5 8.2-12 16-12s14.2 4.5 16 12" />
                              </svg>
                              <span className="mt-1 h-[3px] w-7 rounded-full bg-gradient-to-r from-[#A30D2D] to-[#C5A15B]" />
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Overlapping Royal Role Pill Badge */}
                      <span className="relative z-20 -mt-3.5 inline-flex items-center gap-1.5 max-w-[225px] truncate rounded-full bg-gradient-to-r from-white via-[#FFFDF9] to-white px-4 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#A30D2D] border border-[#E2CCD0] shadow-[0_6px_14px_-4px_rgba(163,13,45,0.2)] group-hover:border-[#C5A15B] group-hover:bg-gradient-to-r group-hover:from-[#A30D2D] group-hover:to-[#720D27] group-hover:text-[#F8D990] transition-all duration-500">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C5A15B] shrink-0" />
                        <span className="truncate">{f.role}</span>
                      </span>
                    </div>

                    {/* Center Name, Ornamental Divider, Specialization & Experience */}
                    <div className="relative z-10 mt-3 space-y-2.5">
                      <h4 className="font-serif text-[17px] font-black text-[#242126] group-hover:text-[#A30D2D] transition-colors duration-300 leading-snug">
                        {f.name}
                      </h4>

                      {/* Mini Gold Accent Divider */}
                      <div
                        className="flex items-center justify-center gap-1.5"
                        aria-hidden="true"
                      >
                        <span className="h-[2px] w-6 rounded-full bg-[#C5A15B]/50 group-hover:w-10 group-hover:bg-[#C5A15B] transition-all duration-500" />
                        <span className="h-1.5 w-1.5 rotate-45 bg-[#A30D2D]/70 group-hover:bg-[#A30D2D]" />
                        <span className="h-[2px] w-6 rounded-full bg-[#C5A15B]/50 group-hover:w-10 group-hover:bg-[#C5A15B] transition-all duration-500" />
                      </div>

                      <p className="text-[11.5px] font-medium text-[#68626B] leading-relaxed line-clamp-2 px-1">
                        {f.spec}
                      </p>

                      <div className="pt-0.5">
                        <span className="inline-flex items-center gap-1 rounded-full bg-white/85 border border-[#E6D4D7] px-3 py-0.5 text-[10px] font-bold text-[#77727A] group-hover:border-[#C5A15B]/50 transition-colors">
                          <Award className="w-3 h-3 text-[#C5A15B]" />
                          {f.exp}
                        </span>
                      </div>
                    </div>

                    {/* Bottom Footer Row */}
                    <div className="relative z-10 mt-5 pt-3.5 border-t border-[#E4D1D4]/90 flex items-center justify-between text-xs font-extrabold">
                      <Link
                        href="/faculty"
                        className="text-[#A30D2D] group-hover:text-[#242126] transition-colors tracking-wide"
                      >
                        View Profile
                      </Link>
                      <Link
                        href="/faculty"
                        aria-label={`View profile of ${f.name}`}
                        className="w-7 h-7 rounded-full bg-white/90 border border-[#E4D1D4] text-[#A30D2D] flex items-center justify-center shadow-xs group-hover:bg-gradient-to-r group-hover:from-[#A30D2D] group-hover:to-[#720D27] group-hover:border-[#C5A15B] group-hover:text-[#F8D990] group-hover:translate-x-1 transition-all duration-300"
                      >
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>

                    {/* Bottom Signature Gold Hover Bar */}
                    <span className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 h-[3.5px] w-12 group-hover:w-3/4 rounded-full bg-gradient-to-r from-[#C5A15B] via-[#E6C984] to-[#C5A15B] opacity-70 group-hover:opacity-100 transition-all duration-500" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Apply CTA Banner */}
          <div className="relative overflow-hidden isolate rounded-[32px] border border-[#C5A15B]/50 shadow-2xl shadow-[#A30D2D]/20 p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 bg-gradient-to-br from-[#3B0615] via-[#A30D2D] to-[#2A0610] text-white">
            <div className="absolute inset-0 -z-10" aria-hidden="true">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(197,161,91,0.35),transparent_55%)]" />
              <div
                className="absolute inset-0 opacity-40"
                style={blueprintGridPattern}
              />
              <Cog
                className="absolute -right-6 -bottom-8 w-56 h-56 text-white/[0.06]"
                strokeWidth={1}
              />
              <Sparkles className="absolute left-6 top-4 w-8 h-8 text-[#C5A15B]/40" />
            </div>

            <div className="flex items-start gap-4">
              <span className="hidden sm:flex w-14 h-14 shrink-0 rounded-2xl bg-gradient-to-br from-[#E7C987] to-[#B8903F] text-[#2A0610] items-center justify-center shadow-xl shadow-black/30">
                <GraduationCap className="w-7 h-7" />
              </span>
              <div>
                <h4 className="text-lg sm:text-2xl font-bold font-serif text-white">
                  Pioneer the Next Wave of Manufacturing &amp; EV Technology
                </h4>
                <p className="text-xs sm:text-sm text-white/80 mt-1.5">
                  Admissions open for B.Tech &amp; Polytechnic Diploma in
                  Mechanical Engineering.
                </p>
              </div>
            </div>
            <Link
              href="/admissions/apply"
              className="group/btn shrink-0 inline-flex items-center gap-2 bg-gradient-to-r from-[#E7C987] to-[#C5A15B] hover:from-[#F0D699] hover:to-[#D1AE68] text-[#2A0610] text-xs sm:text-sm font-extrabold py-3.5 px-7 rounded-xl transition-all shadow-xl shadow-black/30 hover:-translate-y-0.5"
            >
              Apply for Mechanical Engineering
              <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}