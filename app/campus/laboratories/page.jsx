import Link from "next/link";
import {
  Cpu,
  CheckCircle2,
  ArrowRight,
  Laptop,
  Building2,
  Cog,
  Radio,
  Sparkles,
  Home,
  ChevronRight,
  FlaskConical,
} from "lucide-react";
import { getDepartments } from "@/services/contentService";
import { getPageSeo } from "@/lib/seo/pageMetadata";

export const metadata = getPageSeo("/campus/laboratories");

export default async function LaboratoriesPage() {
  const departmentsData = await getDepartments();
  const totalLabs = departmentsData.reduce(
    (sum, dept) => sum + dept.laboratories.length,
    0
  );

  const heroMetrics = [
    { value: "40+", label: "Specialized Labs", Icon: FlaskConical },
    { value: `${departmentsData.length}`, label: "Academic Wings", Icon: Building2 },
    { value: "100%", label: "Online UPS Backup", Icon: Cpu },
    { value: "RGPV", label: "AICTE Aligned", Icon: CheckCircle2 },
  ];

  const deptIcons = [Cpu, Laptop, Cog, Radio, Building2];

  return (
    <>
      <style>{`
        @keyframes shine { from { transform: translateX(-120%) skewX(-20deg); } to { transform: translateX(300%) skewX(-20deg); } }
        @keyframes riseIn { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulseGlow { 0%, 100% { opacity: 0.35; transform: scale(1); } 50% { opacity: 0.6; transform: scale(1.06); } }
        .shine-card:hover .shine-bar { animation: shine 1.2s ease; }
        .rise { animation: riseIn .75s ease both; }
        .pulse-glow { animation: pulseGlow 6s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .shine-card:hover .shine-bar, .rise, .pulse-glow { animation: none !important; }
        }
      `}</style>

      {/* ═════════════ UNIQUE COMPACT HERO ═════════════ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#2A050F] via-[#5E0A1F] to-[#A30D2D]">
        {/* Architectural dot-grid texture */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.09]"
          style={{
            backgroundImage:
              "radial-gradient(#E6C677 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        {/* Ambient glows */}
        <div className="pulse-glow pointer-events-none absolute -top-28 right-10 h-72 w-72 rounded-full bg-[#C5A15B]/30 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-28 -left-16 h-64 w-64 rounded-full bg-[#E6C677]/15 blur-[90px]" />
        {/* Top gold hairline */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E6C677] to-transparent" />

        <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-7 sm:px-6 lg:px-8 lg:pt-9">
          {/* Breadcrumbs */}
          <nav className="rise mb-5 flex items-center gap-2 text-xs text-white/70">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 transition hover:text-white"
            >
              <Home className="h-3.5 w-3.5" /> Home
            </Link>
            <ChevronRight className="h-3 w-3 text-white/40" />
            <Link href="/campus" className="transition hover:text-white">
              Campus Life
            </Link>
            <ChevronRight className="h-3 w-3 text-white/40" />
            <span className="font-semibold text-[#E6C677]">Laboratories</span>
          </nav>

          {/* Compact Split Banner */}
          <div className="grid items-center gap-8 lg:grid-cols-12">
            {/* LEFT: Title & Narrative */}
            <div className="space-y-4 lg:col-span-7">
              <span className="rise inline-flex items-center gap-2 rounded-full border border-[#E6C677]/40 bg-[#E6C677]/10 px-4 py-1 text-[11px] font-bold uppercase tracking-[0.22em] text-[#E6C677] backdrop-blur">
                <Sparkles className="h-3.5 w-3.5" />
                Experimental Rigor
              </span>

              <h1
                className="rise font-serif text-3xl font-extrabold leading-[1.12] text-white sm:text-4xl lg:text-5xl"
                style={{ animationDelay: "0.1s" }}
              >
                High-Tech Laboratories &{" "}
                <span className="bg-gradient-to-r from-[#F7E3A8] via-[#E6C677] to-[#C5A15B] bg-clip-text italic text-transparent">
                  Central Workshops
                </span>
              </h1>

              <p
                className="rise max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base"
                style={{ animationDelay: "0.2s" }}
              >
                Over 40 specialized engineering laboratories outfitted with
                contemporary instrumentation, GPU workstations, and industrial
                testing rigs.
              </p>

              <div
                className="rise flex flex-wrap items-center gap-3 pt-1"
                style={{ animationDelay: "0.3s" }}
              >
                <a
                  href="#labs-directory"
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F7E3A8] to-[#C5A15B] px-6 py-2.5 text-sm font-extrabold text-[#2A050F] shadow-xl shadow-black/30 transition-all hover:-translate-y-0.5 hover:shadow-2xl"
                >
                  Explore {totalLabs} Laboratories
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <Link
                  href="/campus"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-2.5 text-sm font-semibold text-white backdrop-blur transition-all hover:bg-white/20"
                >
                  Campus Overview
                </Link>
              </div>
            </div>

            {/* RIGHT: Compact 2x2 Glassmorphic Metric Matrix */}
            <div
              className="rise grid grid-cols-2 gap-3 lg:col-span-5"
              style={{ animationDelay: "0.25s" }}
            >
              {heroMetrics.map(({ value, label, Icon }) => (
                <div
                  key={label}
                  className="group relative overflow-hidden rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#E6C677]/50 hover:bg-white/15"
                >
                  <div className="flex items-center justify-between">
                    <Icon className="h-4 w-4 text-[#E6C677]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E6C677]/70" />
                  </div>
                  <div className="mt-2 font-serif text-xl font-black text-white sm:text-2xl">
                    {value}
                  </div>
                  <div className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-white/70">
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom gold edge */}
        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-transparent via-[#E6C677] to-transparent" />
      </section>

      {/* ═════════════ LABORATORIES DIRECTORY ═════════════ */}
      <section className="relative overflow-hidden border-b border-[#C5A15B]/20 bg-[#FFFCF7] py-20">
        <div className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-[#C5A15B]/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-[-8rem] h-[380px] w-[380px] rounded-full bg-[#A30D2D]/5 blur-3xl" />

        <div className="relative mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
          {/* Practical Pedagogy Intro */}
          <div className="mx-auto max-w-3xl space-y-4 text-center">
            <div className="flex items-center justify-center gap-3">
              <span className="h-px w-10 bg-[#C5A15B]" />
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#B08A3E]">
                Practical Pedagogy
              </span>
              <span className="h-px w-10 bg-[#C5A15B]" />
            </div>
            <h2 className="font-serif text-3xl font-semibold leading-tight text-[#12395B] sm:text-5xl">
              Bridging Theory with{" "}
              <span className="italic text-[#B08A3E]">
                Industrial Application
              </span>
            </h2>
            <p className="text-sm leading-relaxed text-[#6B665F] sm:text-base">
              At Baderia Global, engineering is mastered through touch,
              measurement, coding, and fabrication. We maintain over 40
              departmental laboratories strictly aligned with AICTE and RGPV
              standards. Every workstation is powered by dedicated online UPS
              systems, ensuring zero disruption during complex experimental
              cycles.
            </p>
          </div>

          {/* Department-wise Laboratories List */}
          <div id="labs-directory" className="scroll-mt-6 space-y-14">
            {departmentsData.map((dept, dIdx) => {
              const DeptIcon = deptIcons[dIdx % deptIcons.length];
              return (
                <div
                  key={dept.id}
                  className="space-y-6 border-t border-dashed border-[#C5A15B]/40 pt-10 first:border-t-0 first:pt-0"
                >
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                    <div className="space-y-1.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F9EDEF] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#A30D2D]">
                        <DeptIcon className="h-3 w-3" />
                        {dept.shortName} Wing
                      </span>
                      <h3 className="font-serif text-2xl font-bold text-[#12395B] sm:text-3xl">
                        {dept.name} —{" "}
                        <span className="italic text-[#B08A3E]">
                          Laboratories
                        </span>
                      </h3>
                    </div>
                    <span className="inline-flex w-fit items-center rounded-full border border-[#C5A15B]/40 bg-white px-4 py-1.5 text-xs font-bold text-[#8C6A22] shadow-sm">
                      {dept.laboratories.length} Specialized Labs
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {dept.laboratories.map((lab, lIdx) => (
                      <div
                        key={lIdx}
                        className="shine-card group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#C5A15B]/30 bg-white p-6 shadow-[0_12px_40px_-20px_rgba(0,0,0,0.2)] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#A30D2D]/40 hover:shadow-[0_28px_55px_-22px_rgba(163,13,45,0.38)]"
                      >
                        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#C5A15B] to-transparent opacity-60 transition-opacity group-hover:opacity-100" />
                        <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#C5A15B]/10 transition-transform duration-500 group-hover:scale-150" />
                        <div className="shine-bar pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/60 to-transparent" />

                        <div className="relative space-y-2.5">
                          <div className="flex items-start gap-3">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#FBF3E2] to-[#F2E3BE] text-[#A30D2D] ring-1 ring-[#C5A15B]/40 transition-all duration-300 group-hover:from-[#A30D2D] group-hover:to-[#5E0A1F] group-hover:text-white group-hover:ring-transparent">
                              <CheckCircle2 className="h-4 w-4" />
                            </div>
                            <h4 className="font-serif text-base font-bold leading-snug text-[#12395B] transition-colors group-hover:text-[#A30D2D]">
                              {lab.name}
                            </h4>
                          </div>
                          <p className="pl-12 text-xs leading-relaxed text-[#6B665F]">
                            {lab.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA Panel */}
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#2A050F] via-[#5E0A1F] to-[#A30D2D] p-8 shadow-[0_40px_80px_-30px_rgba(163,13,45,0.6)] sm:p-12">
            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#C5A15B]/30 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-[#E6C677]/15 blur-3xl" />
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.06]"
              style={{
                backgroundImage:
                  "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
                backgroundSize: "36px 36px",
              }}
            />
            <div className="relative flex flex-col items-center justify-between gap-8 md:flex-row">
              <div className="flex items-start gap-5">
                <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-[#E6C677] backdrop-blur sm:flex">
                  <Cpu className="h-7 w-7" />
                </div>
                <div className="space-y-2 text-center md:text-left">
                  <h4 className="font-serif text-xl font-bold text-white sm:text-2xl">
                    Explore Our Central Automated Library & Campus Facilities
                  </h4>
                  <p className="max-w-xl text-sm leading-relaxed text-white/75">
                    Discover our 50,000+ volume Central Library, 1 Gbps Wi-Fi
                    campus backbone, and student support infrastructure.
                  </p>
                </div>
              </div>
              <Link
                href="/campus"
                className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-[#F7E3A8] to-[#C5A15B] px-8 py-4 text-sm font-extrabold text-[#2A050F] shadow-xl shadow-black/30 transition-all hover:-translate-y-0.5 hover:shadow-2xl"
              >
                Explore All Facilities
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}