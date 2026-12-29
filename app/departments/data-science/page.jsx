import Link from "next/link";
import {
  Database,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Award,
  ShieldCheck,
  Home,
  ChevronRight,
  Clock,
  Users,
  Landmark,
  FileText,
  GraduationCap,
  Briefcase,
  BarChart3,
  LineChart,
  Layers,
  Server,
} from "lucide-react";
import { getPrograms } from "@/services/contentService";
import { getPageSeo } from "@/lib/seo/pageMetadata";

export const metadata = getPageSeo("/departments/data-science");

/* Decorative patterns (pure CSS) */
const dataGridPattern = {
  backgroundImage:
    "linear-gradient(rgba(231,201,135,0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(231,201,135,0.14) 1px, transparent 1px)",
  backgroundSize: "48px 48px",
  maskImage: "radial-gradient(ellipse at center, black 35%, transparent 80%)",
  WebkitMaskImage:
    "radial-gradient(ellipse at center, black 35%, transparent 80%)",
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

export default async function DataScienceDeptPage() {
  const programsData = await getPrograms();
  const prog = programsData.find((p) => p.id === "data-science") || { highlights: [], careers: [] };

  return (
    <>
      {/* Custom Data-Stream & Analytics Hero Animations */}
      <style>{`
        @keyframes barPulse {
          0%, 100% { transform: scaleY(0.85); opacity: 0.85; }
          50% { transform: scaleY(1.08); opacity: 1; }
        }
        @keyframes dataDrift {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(-10px) translateX(4px); }
        }
        @keyframes ringGlow {
          0%, 100% { box-shadow: 0 0 0 0 rgba(231, 201, 135, 0.35); }
          50% { box-shadow: 0 0 0 14px rgba(231, 201, 135, 0); }
        }
        .bar-pulse { transform-origin: bottom; animation: barPulse 3.6s ease-in-out infinite; }
        .data-drift { animation: dataDrift 6.5s ease-in-out infinite; }
        .ring-glow { animation: ringGlow 3.2s ease-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .bar-pulse, .data-drift, .ring-glow { animation: none; }
        }
      `}</style>

      {/* ================= DISTINCTIVE DATA-INTELLIGENCE ROYAL HERO ================= */}
      <header className="relative isolate overflow-hidden bg-[#1D070E] text-white border-b-2 border-[#C5A15B]/75">
        {/* Multi-layered Crimson & Champagne Gold Backdrop */}
        <div className="absolute inset-0 -z-10" aria-hidden="true">
          <div className="absolute inset-0 bg-gradient-to-tr from-[#24050E] via-[#7A0922] to-[#3B0615]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(197,161,91,0.28),transparent_55%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(163,13,45,0.55),transparent_60%)]" />
          <div className="absolute inset-0 opacity-75" style={dataGridPattern} />

          {/* Diagonal Heritage Silk Shimmer */}
          <div
            className="absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                "repeating-linear-gradient(-45deg, #F8D990 0px, #F8D990 1px, transparent 1px, transparent 18px)",
            }}
          />

          {/* Ambient Radial Glows */}
          <div className="absolute -top-28 right-1/4 w-[460px] h-[460px] rounded-full bg-[#C5A15B]/20 blur-3xl" />
          <div className="absolute -bottom-32 -left-20 w-[440px] h-[440px] rounded-full bg-[#A30D2D]/30 blur-3xl" />

          {/* Oversized Translucent Data Watermark */}
          <Database
            className="hidden xl:block absolute -right-12 -bottom-12 w-80 h-80 text-[#F8D990]/[0.05] -rotate-12"
            strokeWidth={0.9}
          />
        </div>

        {/* Top Shimmer Gold Accent Bar */}
        <div className="h-[3px] w-full bg-gradient-to-r from-[#4A0616] via-[#F8D990] to-[#4A0616]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 lg:pt-16 lg:pb-24">
          {/* Top Breadcrumb & Specialization Tag Row */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <nav
              aria-label="Breadcrumb"
              className="inline-flex flex-wrap items-center gap-1.5 text-xs font-medium text-white/80 bg-black/25 backdrop-blur-md border border-[#C5A15B]/35 rounded-full px-4 py-2"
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
                CSE (Data Science)
              </span>
            </nav>

            <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#1B0A10] bg-gradient-to-r from-[#F8D990] via-[#E7C987] to-[#C5A15B] px-4 py-1.5 rounded-full shadow-lg shadow-[#C5A15B]/30">
              <Sparkles className="w-3.5 h-3.5" />
              Specialized B.Tech
            </span>
          </div>

          {/* Main Asymmetric Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Editorial Title Column (Span 7) */}
            <div className="lg:col-span-7 space-y-6">
              <h1 className="font-serif font-black leading-[1.08] tracking-tight text-3xl sm:text-5xl lg:text-[52px]">
                <span className="text-white block">CSE (Data Science</span>
                <span className="bg-gradient-to-r from-[#F8D990] via-[#E7C987] to-[#FFF2CC] bg-clip-text text-transparent">
                  & Big Data Analytics)
                </span>
              </h1>

              {/* Signature Gold & Diamond Rail */}
              <div className="flex items-center gap-3 pt-1" aria-hidden="true">
                <span className="h-[3px] w-20 rounded-full bg-gradient-to-r from-[#F8D990] to-[#C5A15B]" />
                <span className="h-2.5 w-2.5 rotate-45 border border-[#F8D990] bg-[#A30D2D]" />
                <span className="h-[2px] w-10 rounded-full bg-[#C5A15B]/60" />
              </div>

              <p className="max-w-2xl text-sm sm:text-base lg:text-[17px] leading-[1.85] text-white/85 pl-4 border-l-2 border-[#C5A15B]/80">
                Harnessing statistical learning, distributed computing
                architectures, and data engineering to extract intelligence from
                complex big-data realms.
              </p>

              {/* 3 Core Analytics Stack Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="flex items-center gap-3 rounded-2xl bg-white/[0.07] backdrop-blur-md border border-white/15 px-3.5 py-3">
                  <span className="w-9 h-9 shrink-0 rounded-xl bg-gradient-to-br from-[#F8D990] to-[#C5A15B] text-[#1B0A10] flex items-center justify-center shadow">
                    <Server className="w-4 h-4" />
                  </span>
                  <div className="text-xs">
                    <strong className="text-white block leading-tight">
                      Big Data Clusters
                    </strong>
                    <span className="text-[10px] text-white/70">
                      Apache Spark & Hadoop
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-2xl bg-white/[0.07] backdrop-blur-md border border-white/15 px-3.5 py-3">
                  <span className="w-9 h-9 shrink-0 rounded-xl bg-white/10 border border-[#C5A15B]/45 text-[#F8D990] flex items-center justify-center">
                    <Database className="w-4 h-4" />
                  </span>
                  <div className="text-xs">
                    <strong className="text-white block leading-tight">
                      Data Warehousing
                    </strong>
                    <span className="text-[10px] text-white/70">
                      Snowflake & PostgreSQL
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-2xl bg-white/[0.07] backdrop-blur-md border border-white/15 px-3.5 py-3">
                  <span className="w-9 h-9 shrink-0 rounded-xl bg-white/10 border border-[#C5A15B]/45 text-[#F8D990] flex items-center justify-center">
                    <LineChart className="w-4 h-4" />
                  </span>
                  <div className="text-xs">
                    <strong className="text-white block leading-tight">
                      Visual Intelligence
                    </strong>
                    <span className="text-[10px] text-white/70">
                      Python, R & Power BI
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Glassmorphic Data Architecture & Analytics Console (Span 5) */}
            <div className="lg:col-span-5 hidden lg:block" aria-hidden="true">
              <div className="relative rounded-[30px] p-[1.5px] bg-gradient-to-br from-[#F8D990]/80 via-[#C5A15B]/40 to-white/20 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.65)]">
                <div className="relative overflow-hidden rounded-[28.5px] bg-gradient-to-b from-[#330612]/90 via-[#24040D]/95 to-[#180308]/95 backdrop-blur-xl p-6 space-y-5">
                  {/* Console Header */}
                  <div className="flex items-center justify-between border-b border-white/15 pb-3.5">
                    <div className="flex items-center gap-2.5">
                      <span className="ring-glow w-9 h-9 rounded-xl bg-gradient-to-br from-[#F8D990] to-[#C5A15B] text-[#1B0A10] flex items-center justify-center font-bold shadow">
                        <BarChart3 className="w-4 h-4" />
                      </span>
                      <div>
                        <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#F8D990] block">
                          Analytics Architecture
                        </span>
                        <span className="text-xs font-bold text-white">
                          Distributed Data Pipeline
                        </span>
                      </div>
                    </div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#C5A15B]/20 text-[#F8D990] border border-[#C5A15B]/40">
                      B.Tech CSE
                    </span>
                  </div>

                  {/* Animated Statistical Bar Visualization */}
                  <div className="rounded-2xl bg-black/35 border border-white/10 p-4 space-y-3">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-white/70 font-medium">
                        Predictive Modeling & ETL Throughput
                      </span>
                      <span className="text-[#F8D990] font-extrabold">
                        Spark • Python • SQL
                      </span>
                    </div>

                    <div className="h-24 flex items-end justify-between gap-2.5 pt-2 px-1">
                      {[
                        { h: "48%", delay: "0s", gold: false },
                        { h: "72%", delay: "0.4s", gold: true },
                        { h: "58%", delay: "0.8s", gold: false },
                        { h: "90%", delay: "1.2s", gold: true },
                        { h: "68%", delay: "1.6s", gold: false },
                        { h: "100%", delay: "2.0s", gold: true },
                        { h: "80%", delay: "2.4s", gold: false },
                      ].map((bar, idx) => (
                        <div
                          key={idx}
                          style={{ height: bar.h, animationDelay: bar.delay }}
                          className={`bar-pulse flex-1 rounded-t-lg ${
                            bar.gold
                              ? "bg-gradient-to-t from-[#C5A15B] to-[#F8D990] shadow-md shadow-[#C5A15B]/30"
                              : "bg-gradient-to-t from-[#720D27] to-[#C92A4B]"
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* 3-Layer Data Stack Pills */}
                  <div className="space-y-2 text-xs">
                    <div className="data-drift flex items-center justify-between rounded-xl bg-white/[0.06] border border-white/10 px-3.5 py-2.5">
                      <span className="flex items-center gap-2 text-white/90 font-semibold">
                        <Layers className="w-3.5 h-3.5 text-[#F8D990]" />
                        Ingestion & Streaming Layer
                      </span>
                      <span className="text-[10px] font-bold text-[#E7C987]">
                        Kafka • Hadoop
                      </span>
                    </div>

                    <div
                      className="data-drift flex items-center justify-between rounded-xl bg-white/[0.06] border border-white/10 px-3.5 py-2.5"
                      style={{ animationDelay: "1.8s" }}
                    >
                      <span className="flex items-center gap-2 text-white/90 font-semibold">
                        <Database className="w-3.5 h-3.5 text-[#F8D990]" />
                        Statistical & ML Engine
                      </span>
                      <span className="text-[10px] font-bold text-[#E7C987]">
                        PySpark • TensorFlow
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Gold Gradient Accent Line */}
        <div className="h-[4px] w-full bg-gradient-to-r from-[#59071A] via-[#F8D990] to-[#59071A]" />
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
          <Database
            className="absolute top-40 right-8 w-60 h-60 text-[#A30D2D]/[0.04] -rotate-12 hidden lg:block"
            strokeWidth={1}
          />
          <BarChart3
            className="absolute bottom-32 left-4 w-56 h-56 text-[#C5A15B]/[0.07] rotate-6 hidden lg:block"
            strokeWidth={1}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Editorial Column (Span 8) */}
            <div className="lg:col-span-8 space-y-7">
              <div className="space-y-5 relative pl-6 border-l-2 border-[#C5A15B]/60">
                <span className="absolute -left-[5px] top-1 w-2 h-2 rounded-full bg-[#A30D2D] ring-4 ring-[#A30D2D]/15" />

                <span className="inline-flex items-center gap-2 text-xs font-bold text-[#A30D2D] uppercase tracking-[0.2em]">
                  <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#A30D2D] to-[#7A0A22] text-white flex items-center justify-center shadow-lg shadow-[#A30D2D]/25">
                    <GraduationCap className="w-[18px] h-[18px]" />
                  </span>
                  Big Data & Predictive Analytics
                </span>

                <h2 className="text-2xl sm:text-4xl font-extrabold text-[#242126] font-serif leading-tight tracking-tight">
                  Transforming Massive Data Ecosystems into Strategic
                  Intelligence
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
                  With companies across finance, e-commerce, healthcare, and
                  logistics drowning in unstructured information, skilled Data
                  Scientists who understand distributed processing (Apache
                  Spark, Hadoop), database warehousing (Snowflake, PostgreSQL),
                  and predictive modelling are amongst the highest paid tech
                  professionals worldwide.
                </p>
              </div>

              {/* Highlights */}
              <div className="relative overflow-hidden p-7 rounded-3xl bg-gradient-to-br from-[#FAF8F8] via-white to-[#F9EDEF] border border-[#C5A15B]/40 shadow-lg shadow-[#A30D2D]/5 space-y-4">
                <span className="absolute left-0 top-0 h-full w-1.5 bg-gradient-to-b from-[#A30D2D] via-[#C5A15B] to-[#A30D2D]" />
                <Award
                  className="pointer-events-none absolute -right-6 -top-6 w-36 h-36 text-[#A30D2D]/[0.05]"
                  strokeWidth={1}
                />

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

              {/* Careers */}
              <div className="space-y-4">
                <h3 className="flex items-center gap-3 text-base font-bold text-[#242126] font-serif">
                  <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#C5A15B] to-[#A8843E] text-white flex items-center justify-center shadow-md shadow-[#C5A15B]/30">
                    <Briefcase className="w-5 h-5" />
                  </span>
                  Career Pathways & Roles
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
                  <div
                    className="absolute inset-0 opacity-20"
                    style={smallGrid}
                  />
                  <Database
                    className="absolute -right-3 -bottom-4 w-20 h-20 text-[#C5A15B]/25"
                    strokeWidth={1.2}
                  />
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
                        <strong className="text-sm text-[#242126]">
                          {prog.duration}
                        </strong>
                      </div>
                    </div>
                    <div className="pt-3 flex items-start gap-3">
                      <span className="mt-0.5 w-8 h-8 shrink-0 rounded-lg bg-[#A30D2D] text-white flex items-center justify-center shadow-md shadow-[#A30D2D]/30">
                        <Users className="w-4 h-4" />
                      </span>
                      <div>
                        <span className="text-gray-500 block">
                          Approved Intake
                        </span>
                        <strong className="text-sm text-[#A30D2D]">
                          {prog.intake}
                        </strong>
                      </div>
                    </div>
                    <div className="pt-3 flex items-start gap-3">
                      <span className="mt-0.5 w-8 h-8 shrink-0 rounded-lg bg-[#F9EDEF] text-[#A30D2D] flex items-center justify-center">
                        <Landmark className="w-4 h-4" />
                      </span>
                      <div>
                        <span className="text-gray-500 block">Affiliation</span>
                        <strong className="text-xs text-[#242126]">
                          {prog.affiliation}
                        </strong>
                      </div>
                    </div>
                    <div className="pt-3 flex items-start gap-3">
                      <span className="mt-0.5 w-8 h-8 shrink-0 rounded-lg bg-[#F9EDEF] text-[#A30D2D] flex items-center justify-center">
                        <FileText className="w-4 h-4" />
                      </span>
                      <div>
                        <span className="text-gray-500 block">Eligibility</span>
                        <p className="text-[11px] text-gray-700 leading-snug mt-1">
                          {prog.eligibility}
                        </p>
                      </div>
                    </div>
                  </div>

                  <Link
                    href="/admissions/apply"
                    className="group/btn w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#A30D2D] to-[#7A0A22] hover:from-[#8C0B26] hover:to-[#650819] text-white text-xs font-bold py-3.5 px-4 rounded-xl text-center transition-all shadow-lg shadow-[#A30D2D]/25 hover:shadow-xl hover:-translate-y-0.5"
                  >
                    Apply for Data Science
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