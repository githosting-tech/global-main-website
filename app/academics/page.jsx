import Link from "next/link";
import {
  GraduationCap,
  BookOpen,
  Calendar,
  Award,
  ArrowRight,
  CheckCircle2,
  Laptop,
  Building2,
  Cog,
  Radio,
  Briefcase,
  Landmark,
  Layers,
  ClipboardCheck,
  BadgeCheck,
  FlaskConical,
  Cpu,
  UserCircle2,
  Home,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { getDepartments, getPrograms } from "@/services/contentService";
import { getPageSeo } from "@/lib/seo/pageMetadata";

export const metadata = getPageSeo("/academics");

/* ───────── Shared bits ───────── */

const hexClip = "polygon(50% 0%, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%)";

const deptIcons = {
  "computer-science": Laptop,
  "civil-engineering": Building2,
  "mechanical-engineering": Cog,
  "electronics-communication": Radio,
  mba: Briefcase,
  "applied-science": FlaskConical,
};

const linkMap = {
  "computer-science": "/departments/computer-science",
  "civil-engineering": "/departments/civil-engineering",
  "mechanical-engineering": "/departments/mechanical-engineering",
  "electronics-communication": "/departments/electronics-communication",
  mba: "/departments/mba",
  "applied-science": "/departments/applied-science",
};

function Eyebrow({ children, icon: Icon }) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-px w-10 bg-[#C5A15B]" />
      <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.22em] text-[#B08A3E]">
        {Icon && <Icon className="h-4 w-4" />}
        {children}
      </span>
      <span className="h-px w-10 bg-[#C5A15B]" />
    </div>
  );
}

function DotGrid({ className = "" }) {
  return (
    <div
      className={`pointer-events-none absolute ${className}`}
      style={{
        backgroundImage: "radial-gradient(circle, #C5A15B 1.5px, transparent 1.7px)",
        backgroundSize: "9px 9px",
        WebkitMaskImage: "linear-gradient(135deg, #000 0%, transparent 75%)",
        maskImage: "linear-gradient(135deg, #000 0%, transparent 75%)",
      }}
    />
  );
}

/* ───────── UNIQUE 1: Academic Orbit (hero) ───────── */

function AcademicOrbit({ depts }) {
  const size = 420;
  const c = size / 2;
  const r = 160;
  const items = depts.slice(0, 6);

  return (
    <div className="relative mx-auto" style={{ width: size, height: size }}>
      <div className="absolute inset-10 rounded-full bg-[#E6C677]/25 blur-3xl" />
      <div
        className="spin-ring absolute inset-2 rounded-full border border-dashed border-[#E6C677]/40"
        style={{ animation: "spinSlow 70s linear infinite" }}
      />
      <div
        className="spin-ring absolute inset-[64px] rounded-full border border-[#E6C677]/25"
        style={{ animation: "spinRev 50s linear infinite" }}
      />

      {/* orbiting department badges */}
      <div className="spin-ring absolute inset-0" style={{ animation: "spinSlow 55s linear infinite" }}>
        {items.map((d, i) => {
          const a = (i / items.length) * Math.PI * 2 - Math.PI / 2;
          const Icon = deptIcons[d.id] || GraduationCap;
          return (
            <div
              key={d.id}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: c + Math.cos(a) * r, top: c + Math.sin(a) * r }}
            >
              <div className="spin-ring" style={{ animation: "spinRev 55s linear infinite" }}>
                <div className="flex w-24 flex-col items-center gap-1 rounded-2xl border border-white/25 bg-white/15 p-2.5 text-center shadow-2xl backdrop-blur-xl">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#F7E3A8] to-[#B8892F] text-[#2A050F] shadow-lg">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="w-full truncate text-[10px] font-extrabold tracking-wide text-white">
                    {d.shortName}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* center cap */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <span className="pulse-ring absolute inset-0 rounded-full bg-[#E6C677]/40" />
        <div className="relative flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-br from-[#F7E3A8] via-[#C5A15B] to-[#8C6A22] p-[5px] shadow-[0_30px_70px_-10px_rgba(0,0,0,0.65)]">
          <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-[#5E0A1F] via-[#3A0714] to-[#2A050F] ring-1 ring-white/10">
            <GraduationCap className="h-14 w-14 text-[#F7E3A8] drop-shadow-[0_0_16px_rgba(230,198,119,0.8)]" />
            <span className="holo absolute inset-0" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ───────── UNIQUE 2: Lab Immersion Gauge ───────── */

function LabGauge() {
  return (
    <div className="relative mx-auto h-44 w-44">
      <div className="absolute inset-4 rounded-full bg-[#E6C677]/30 blur-2xl" />
      <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full -rotate-90">
        <defs>
          <linearGradient id="gaugeGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F7E3A8" />
            <stop offset="100%" stopColor="#B8892F" />
          </linearGradient>
          <linearGradient id="gaugeMaroon" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#A30D2D" />
            <stop offset="100%" stopColor="#2A050F" />
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r="52" fill="none" stroke="#C5A15B" strokeOpacity="0.2" strokeWidth="10" />
        <circle
          className="gauge-arc"
          cx="60"
          cy="60"
          r="52"
          fill="none"
          stroke="url(#gaugeMaroon)"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray="326.7"
          strokeDashoffset="163"
        />
        <circle cx="60" cy="60" r="40" fill="none" stroke="url(#gaugeGold)" strokeWidth="1.5" strokeDasharray="2 5" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <FlaskConical className="mb-1 h-5 w-5 text-[#B08A3E]" />
        <span className="font-serif text-3xl font-black text-[#A30D2D]">50%+</span>
        <span className="text-[9px] font-bold uppercase tracking-wider text-[#77727A]">Practical Lab</span>
      </div>
    </div>
  );
}

/* ───────── Page ───────── */

export default async function AcademicsPage() {
  const [departmentsData, programsData] = await Promise.all([
    getDepartments(),
    getPrograms(),
  ]);
  const stats = [
    { value: `${departmentsData.length}`, label: "Core Departments", Icon: Building2 },
    { value: "50%+", label: "Practical Lab Immersion", Icon: FlaskConical },
    { value: "4", label: "Degree Streams", Icon: GraduationCap },
  ];

  const structure = [
    { Icon: Building2, label: "Total Academic Departments", value: "6 Core Departments" },
    { Icon: GraduationCap, label: "Degrees Offered", value: "B.Tech, M.Tech, MBA, Polytechnic" },
    { Icon: ClipboardCheck, label: "Evaluation System", value: "Semester CBCS Grading (RGPV/RDVV)" },
    { Icon: Cpu, label: "Specializations", value: "AI/ML, Data Science, Cyber Security", hot: true },
  ];

  const exam = [
    {
      Icon: Layers,
      Tail: CheckCircle2,
      title: "Choice Based Credit System (CBCS)",
      text: "Curricula adhere to the Choice Based Credit System (CBCS) approved by UGC and AICTE, enabling student mobility, inter-departmental electives, and modular credit accumulation.",
    },
    {
      Icon: ClipboardCheck,
      Tail: Calendar,
      title: "Continuous Internal Evaluation (CIE)",
      text: "Mid-semester assessments, laboratory viva-voce, coding assignments, and seminar presentations ensure continuous progress monitoring beyond terminal end-semester exams.",
    },
    {
      Icon: BadgeCheck,
      Tail: Award,
      title: "RGPV & RDVV University Degree",
      text: "End-semester examinations and degree certifications are officially governed by Rajiv Gandhi Proudyogiki Vishwavidyalaya (RGPV) and Rani Durgawati Vishwavidyalaya (RDVV).",
    },
  ];

  return (
    <>
      <style>{`
        @keyframes floaty { 0%,100% { transform: translateY(0) rotate(var(--r,0deg)); } 50% { transform: translateY(-10px) rotate(var(--r,0deg)); } }
        @keyframes spinSlow { to { transform: rotate(360deg); } }
        @keyframes spinRev { to { transform: rotate(-360deg); } }
        @keyframes riseIn { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulseRing { 0% { transform: scale(1); opacity: .6; } 100% { transform: scale(1.6); opacity: 0; } }
        @keyframes shine { from { transform: translateX(-120%) skewX(-20deg); } to { transform: translateX(450%) skewX(-20deg); } }
        @keyframes mqLeft { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes holo { 0% { background-position: 0% 50%; } 100% { background-position: 200% 50%; } }
        @keyframes gaugeDraw { from { stroke-dashoffset: 326.7; } to { stroke-dashoffset: 163; } }
        @keyframes flowX { from { background-position: 0 0; } to { background-position: 28px 0; } }
        .rise { animation: riseIn .8s ease both; }
        .pulse-ring { animation: pulseRing 2.8s ease-out infinite; }
        .gauge-arc { animation: gaugeDraw 2.2s ease-out both; }
        .holo { background: linear-gradient(115deg, transparent 20%, rgba(255,255,255,.35) 38%, rgba(230,198,119,.3) 50%, rgba(255,255,255,.35) 62%, transparent 80%); background-size: 200% 100%; animation: holo 3.5s linear infinite; mix-blend-mode: overlay; }
        .flow-x { background-image: linear-gradient(to right, #C5A15B 50%, transparent 50%); background-size: 14px 2px; background-repeat: repeat-x; animation: flowX 1.2s linear infinite; }
        .shine-card:hover .shine-bar { animation: shine 1.3s ease; }
        [data-marquee]:hover { animation-play-state: paused !important; }
        @media (prefers-reduced-motion: reduce) {
          .rise, .spin-ring, .pulse-ring, .gauge-arc, .holo, .flow-x, [data-marquee], .shine-card:hover .shine-bar { animation: none !important; }
        }
      `}</style>

      {/* ═════════════ UNIFIED PREMIUM HERO ═════════════ */}
      <header className="relative overflow-hidden bg-gradient-to-br from-[#2A050F] via-[#5E0A1F] to-[#A30D2D]">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="pointer-events-none absolute -top-40 right-[-6rem] h-[520px] w-[520px] rounded-full bg-[#C5A15B]/30 blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-48 -left-24 h-[420px] w-[420px] rounded-full bg-[#E6C677]/15 blur-[110px]" />
        <GraduationCap
          className="pointer-events-none absolute -bottom-10 left-[30%] hidden h-72 w-72 -rotate-12 text-[#E6C677]/[0.06] xl:block"
          strokeWidth={1}
        />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E6C677] to-transparent" />

        <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-10 sm:px-6 lg:px-8 lg:pt-14">
          <nav
            aria-label="Breadcrumb"
            className="rise mb-8 flex items-center gap-2 text-xs text-white/70"
          >
            <Link href="/" className="inline-flex items-center gap-1.5 transition hover:text-white">
              <Home className="h-3.5 w-3.5" /> Home
            </Link>
            <ChevronRight className="h-3 w-3 text-white/40" />
            <Link href="/academics" className="transition hover:text-white">
              Academics
            </Link>
            <ChevronRight className="h-3 w-3 text-white/40" />
            <span className="font-semibold text-[#E6C677]">Overview &amp; Structure</span>
          </nav>

          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="space-y-7 lg:col-span-7">
              <span className="rise inline-flex items-center gap-2 rounded-full border border-[#E6C677]/40 bg-[#E6C677]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#E6C677] backdrop-blur">
                <Sparkles className="h-3.5 w-3.5" />
                Academic Rigor
              </span>

              <h1
                className="rise font-serif text-4xl font-extrabold leading-[1.1] text-white sm:text-5xl lg:text-6xl"
                style={{ animationDelay: "0.1s" }}
              >
                Academics &amp;{" "}
                <span className="bg-gradient-to-r from-[#F7E3A8] via-[#E6C677] to-[#C5A15B] bg-clip-text italic text-transparent">
                  Educational Ecosystem
                </span>
              </h1>

              <p
                className="rise max-w-2xl border-l-2 border-[#C5A15B]/80 pl-4 text-base leading-relaxed text-white/85 sm:text-lg"
                style={{ animationDelay: "0.2s" }}
              >
                Empowering intellectual capability through contemporary university syllabi, continuous laboratory experimentation, and industry mentorship.
              </p>

              <div className="rise flex flex-wrap items-center gap-4 pt-1" style={{ animationDelay: "0.3s" }}>
                <a
                  href="#departments"
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F7E3A8] to-[#C5A15B] px-7 py-3.5 text-sm font-extrabold text-[#2A050F] shadow-xl shadow-black/30 transition-all hover:-translate-y-0.5 hover:shadow-2xl"
                >
                  Explore Departments
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <Link
                  href="/academics/courses"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur transition-all hover:bg-white/20"
                >
                  <BookOpen className="h-4 w-4" />
                  Course Catalog
                </Link>
              </div>

              {/* University Affiliations (your original content) */}
              <div className="rise max-w-2xl" style={{ animationDelay: "0.4s" }}>
                <div className="mb-2 flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#E6C677]">
                  <Award className="h-3.5 w-3.5" />
                  University Affiliations
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-3 backdrop-blur-md">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#F7E3A8] to-[#B8892F] text-[#2A050F] shadow">
                      <Landmark className="h-4 w-4" />
                    </span>
                    <div>
                      <strong className="block text-xs text-white">RGPV, Bhopal &amp; RDVV, Jabalpur</strong>
                      <span className="text-[11px] text-white/70">AICTE Approved &amp; CBCS Curriculum</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-3 backdrop-blur-md">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#C5A15B]/40 bg-white/10 text-[#F8D990]">
                      <FlaskConical className="h-4 w-4" />
                    </span>
                    <div>
                      <strong className="block text-xs text-white">50%+ Practical Lab Immersion</strong>
                      <span className="text-[11px] text-white/70">NVIDIA GPU Clusters &amp; Central Workshops</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rise grid max-w-xl grid-cols-1 min-[380px]:grid-cols-3 gap-3" style={{ animationDelay: "0.5s" }}>
                {stats.map(({ value, label, Icon }) => (
                  <div key={label} className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md">
                    <Icon className="mb-2 h-4 w-4 text-[#E6C677]" />
                    <div className="font-serif text-2xl font-black text-white sm:text-3xl">{value}</div>
                    <div className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-white/65">
                      {label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative hidden lg:col-span-5 lg:block">
              <AcademicOrbit depts={departmentsData} />
            </div>
          </div>

          {/* Department ticker */}
          <div
            className="mt-12 overflow-hidden border-t border-white/10 pt-6"
            style={{
              WebkitMaskImage: "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
              maskImage: "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
            }}
          >
            <div data-marquee className="flex w-max" style={{ animation: "mqLeft 40s linear infinite" }}>
              {[0, 1].map((copy) => (
                <div key={copy} className="flex shrink-0 gap-3 pr-3" aria-hidden={copy === 1}>
                  {[...departmentsData, ...departmentsData].map((d, i) => {
                    const Icon = deptIcons[d.id] || GraduationCap;
                    return (
                      <div
                        key={`${copy}-${i}`}
                        className="flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-5 py-2.5 backdrop-blur-md"
                      >
                        <Icon className="h-4 w-4 text-[#E6C677]" />
                        <span className="whitespace-nowrap text-sm font-semibold text-white/90">{d.name}</span>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-[#720D27] via-[#F8D990] to-[#720D27]" />
      </header>

      {/* ═════════════ MAIN CONTENT ═════════════ */}
      <section className="relative overflow-hidden border-b border-[#C5A15B]/20 bg-[#FFFCF7] py-20">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage: "radial-gradient(circle, #C5A15B33 1px, transparent 1.2px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-[#C5A15B]/10 blur-3xl" />
        <div className="pointer-events-none absolute left-[-8rem] top-1/3 h-[420px] w-[420px] rounded-full bg-[#A30D2D]/5 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-[-8rem] h-[420px] w-[420px] rounded-full bg-[#12395B]/5 blur-3xl" />
        <GraduationCap
          className="pointer-events-none absolute right-10 top-24 hidden h-64 w-64 -rotate-12 text-[#A30D2D]/[0.04] lg:block"
          strokeWidth={1}
        />
        <BookOpen
          className="pointer-events-none absolute bottom-24 left-6 hidden h-56 w-56 rotate-12 text-[#C5A15B]/[0.07] lg:block"
          strokeWidth={1}
        />

        <div className="relative mx-auto max-w-7xl space-y-28 px-4 sm:px-6 lg:px-8">
          {/* ───── Editorial intro + Academic Passport ───── */}
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="relative space-y-6 lg:col-span-7">
              <Eyebrow icon={GraduationCap}>Educational Philosophy</Eyebrow>
              <h2 className="font-serif text-3xl font-semibold leading-tight text-[#12395B] sm:text-5xl">
                Synthesizing Scientific Fundamentals with{" "}
                <span className="italic text-[#B08A3E]">Emerging Technologies</span>
              </h2>
              <div className="flex items-center gap-3">
                <span className="h-px w-20 bg-gradient-to-r from-[#C5A15B] to-transparent" />
                <Sparkles className="h-4 w-4 text-[#C5A15B]" />
              </div>
              <p className="text-sm leading-[1.9] text-[#6B665F] first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-6xl first-letter:font-black first-letter:leading-[0.85] first-letter:text-[#A30D2D] sm:text-[15px]">
                Academic life at Baderia Global is designed to cultivate independent analytical intellect and hands-on technological proficiency. Operating under the authoritative guidelines of <strong className="text-[#242126]">Rajiv Gandhi Proudyogiki Vishwavidyalaya (RGPV), Bhopal</strong> for engineering and polytechnic disciplines, and <strong className="text-[#242126]">Rani Durgawati Vishwavidyalaya (RDVV), Jabalpur</strong> for business administration, our educational framework adheres to the highest national accreditation standards.
              </p>
              <div className="flex flex-col items-center gap-6 rounded-3xl border border-[#C5A15B]/40 bg-white/80 p-6 shadow-sm backdrop-blur sm:flex-row">
                <LabGauge />
                <p className="text-sm leading-[1.9] text-[#6B665F] sm:text-[15px]">
                  From specialized labs equipped with NVIDIA GPU clusters to central mechanical workshops spanning 10,000+ sq. ft., every student spends over 50% of instructional hours in practical laboratory setups, hackathons, and industrial capstone projects.
                </p>
              </div>
            </div>

            {/* Academic Structure — passport */}
            <div className="group relative lg:col-span-5">
              <div className="absolute -inset-2 rounded-[2.2rem] bg-gradient-to-br from-[#C5A15B]/40 via-transparent to-[#A30D2D]/30 blur-md opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="shine-card relative rounded-[2rem] bg-gradient-to-br from-[#F7E3A8] via-[#C5A15B]/40 to-[#E6C677] p-[2px] shadow-[0_30px_70px_-25px_rgba(94,10,31,0.5)]">
                <div className="relative overflow-hidden rounded-[calc(2rem-2px)] bg-gradient-to-b from-white to-[#F7F0E0]">
                  <div className="relative overflow-hidden bg-gradient-to-r from-[#2A050F] via-[#5E0A1F] to-[#A30D2D] px-6 py-5">
                    <div
                      className="pointer-events-none absolute inset-0 opacity-[0.08]"
                      style={{
                        backgroundImage:
                          "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
                        backgroundSize: "26px 26px",
                      }}
                    />
                    <Award className="pointer-events-none absolute -bottom-5 -right-3 h-24 w-24 text-[#E6C677]/20" strokeWidth={1.2} />
                    <span className="relative flex items-center gap-2.5 text-[11px] font-extrabold uppercase tracking-[0.25em] text-[#E6C677]">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-white/10">
                        <Award className="h-4 w-4" />
                      </span>
                      Academic Structure
                    </span>
                    <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#E6C677] to-transparent" />
                  </div>

                  <div className="relative space-y-1 p-6">
                    <DotGrid className="right-4 top-4 h-14 w-20 opacity-60" />
                    <div className="shine-bar pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/70 to-transparent" />
                    {structure.map(({ Icon, label, value, hot }, i) => (
                      <div
                        key={label}
                        className={`relative flex items-start gap-4 py-4 ${
                          i !== structure.length - 1 ? "border-b border-dashed border-[#C5A15B]/40" : ""
                        }`}
                      >
                        <span
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl shadow-md ring-2 ${
                            hot
                              ? "bg-gradient-to-br from-[#A30D2D] to-[#2A050F] text-[#F7E3A8] ring-[#E6C677]/60"
                              : "bg-gradient-to-br from-[#12395B] to-[#2B7A92] text-white ring-[#E6C677]/50"
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <div className="text-xs">
                          <span className="block text-gray-500">{label}</span>
                          <strong className={`font-serif text-base ${hot ? "text-[#A30D2D]" : "text-[#0F2C4C]"}`}>
                            {value}
                          </strong>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1.5 bg-gradient-to-r from-[#C5A15B] via-[#F7E3A8] to-[#C5A15B]" />
                </div>
              </div>
            </div>
          </div>

          {/* ───── Departments (hexagon-badge cards) ───── */}
          <div id="departments" className="scroll-mt-6 space-y-14">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div className="space-y-4">
                <Eyebrow icon={Layers}>Center of Excellences</Eyebrow>
                <h3 className="font-serif text-3xl font-semibold leading-tight text-[#12395B] sm:text-5xl">
                  Explore Academic{" "}
                  <span className="italic text-[#B08A3E]">Departments</span>
                </h3>
              </div>
              <Link
                href="/academics/courses"
                className="group inline-flex w-fit items-center gap-2 self-start rounded-full border border-[#C5A15B] bg-white px-6 py-3 text-xs font-bold text-[#A30D2D] shadow-sm transition-all duration-300 hover:bg-[#A30D2D] hover:text-white hover:shadow-lg sm:self-auto"
              >
                <BookOpen className="h-3.5 w-3.5" />
                View Full Course Catalog
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-x-7 gap-y-14 pt-6 md:grid-cols-2 lg:grid-cols-3">
              {departmentsData.map((dept, idx) => {
                const DeptIcon = deptIcons[dept.id] || GraduationCap;
                return (
                  <div
                    key={dept.id}
                    className="shine-card group relative rounded-3xl bg-gradient-to-br from-[#F7E3A8] via-[#C5A15B]/30 to-[#E6C677] p-[1.5px] shadow-[0_18px_45px_-22px_rgba(18,57,91,0.3)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_35px_65px_-20px_rgba(163,13,45,0.4)]"
                  >
                    <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[calc(1.5rem-1.5px)] bg-gradient-to-b from-white via-[#FFFCF7] to-[#F7F0E0] px-7 pb-7 pt-14">
                      <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#C5A15B]/15 transition-transform duration-500 group-hover:scale-150" />
                      <DeptIcon
                        className="pointer-events-none absolute -bottom-8 -right-8 h-40 w-40 text-[#A30D2D]/[0.05] transition-all duration-700 group-hover:-rotate-6 group-hover:scale-110 group-hover:text-[#A30D2D]/[0.09]"
                        strokeWidth={1.2}
                      />
                      <span className="pointer-events-none absolute right-4 top-3 font-serif text-5xl font-black text-[#C5A15B]/15">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="pointer-events-none absolute left-0 top-0 h-1 w-0 bg-gradient-to-r from-[#A30D2D] via-[#C5A15B] to-[#A30D2D] transition-all duration-700 group-hover:w-full" />
                      <div className="shine-bar pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/70 to-transparent" />

                      {/* Hexagon badge */}
                      <div className="absolute -top-10 left-7">
                        <div
                          className="relative flex h-20 w-[72px] items-center justify-center bg-gradient-to-br from-[#F7E3A8] via-[#C5A15B] to-[#8C6A22] shadow-xl transition-transform duration-700 group-hover:rotate-[360deg]"
                          style={{ clipPath: hexClip }}
                        >
                          <div
                            className="flex h-[72px] w-16 items-center justify-center bg-gradient-to-br from-[#A30D2D] to-[#2A050F] text-[#F7E3A8]"
                            style={{ clipPath: hexClip }}
                          >
                            <DeptIcon className="h-6 w-6" />
                          </div>
                        </div>
                      </div>

                      <div className="relative space-y-4">
                        <span className="inline-block rounded-full border border-[#A30D2D]/20 bg-[#F9EDEF] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#A30D2D]">
                          {dept.shortName}
                        </span>

                        <h4 className="font-serif text-xl font-bold leading-snug text-[#12395B] transition-colors group-hover:text-[#A30D2D]">
                          {dept.name}
                        </h4>

                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C5A15B]/40 bg-white py-1 pl-1.5 pr-3 text-xs font-semibold text-gray-600 shadow-sm">
                          <UserCircle2 className="h-4 w-4 text-[#C5A15B]" />
                          HOD: {dept.hod.name.split(" ")[0]} {dept.hod.name.split(" ")[1]}
                        </span>

                        <div className="h-px w-full bg-gradient-to-r from-[#C5A15B]/60 via-[#C5A15B]/30 to-transparent" />

                        <p className="line-clamp-2 text-xs leading-relaxed text-[#77727A]">
                          {dept.tagline}
                        </p>
                      </div>

                      <div className="relative mt-6 border-t border-dashed border-[#C5A15B]/40 pt-5">
                        <Link
                          href={linkMap[dept.id] || "/academics"}
                          className="inline-flex items-center gap-2 text-xs font-bold text-[#A30D2D]"
                        >
                          <FlaskConical className="h-3.5 w-3.5 text-[#C5A15B]" />
                          <span className="underline-offset-4 group-hover:underline">
                            Department Profile &amp; Labs
                          </span>
                          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#A30D2D] to-[#5E0A1F] text-white shadow-md transition-transform duration-300 group-hover:translate-x-1.5">
                            <ArrowRight className="h-3 w-3" />
                          </span>
                        </Link>
                      </div>
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-[#C5A15B] via-[#F7E3A8] to-[#C5A15B]" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ───── UNIQUE 3: Credit Pipeline (examination) ───── */}
          <div className="relative overflow-hidden rounded-[2rem] border border-[#C5A15B]/40 bg-gradient-to-br from-white via-[#FFFCF7] to-[#F7F0E0] p-8 shadow-[0_30px_70px_-30px_rgba(18,57,91,0.35)] sm:p-12">
            <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-[#C5A15B]/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 right-10 h-64 w-64 rounded-full bg-[#A30D2D]/10 blur-3xl" />
            <Landmark className="pointer-events-none absolute -bottom-10 -right-6 h-72 w-72 text-[#12395B]/[0.04]" strokeWidth={1} />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#C5A15B] to-transparent" />

            <div className="relative mb-14 flex flex-col items-center gap-5 text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2A050F] to-[#A30D2D] text-[#E6C677] shadow-xl ring-4 ring-[#E6C677]/40">
                <Landmark className="h-7 w-7" />
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#12395B] sm:text-4xl">
                Examination, Evaluation &amp;{" "}
                <span className="italic text-[#B08A3E]">Credit System</span>
              </h3>
              <div className="flex items-center gap-3">
                <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#C5A15B]" />
                <Sparkles className="h-4 w-4 text-[#C5A15B]" />
                <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#C5A15B]" />
              </div>
            </div>

            <div className="relative">
              {/* flowing connector */}
              <div className="flow-x absolute left-[16%] right-[16%] top-8 z-0 hidden h-[2px] md:block" />

              <div className="relative grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-3">
                {exam.map(({ Icon, Tail, title, text }, idx) => (
                  <div key={title} className="group relative pt-8">
                    {/* Node */}
                    <div className="absolute left-1/2 top-0 z-20 -translate-x-1/2">
                      <span className="pulse-ring absolute inset-0 rounded-full bg-[#C5A15B]/60" />
                      <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#F7E3A8] via-[#C5A15B] to-[#8C6A22] p-[3px] shadow-xl ring-4 ring-[#FFFCF7]">
                        <span className="flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-[#A30D2D] to-[#2A050F] font-serif text-sm font-black text-[#F7E3A8]">
                          0{idx + 1}
                        </span>
                      </span>
                    </div>

                    <div className="shine-card relative h-full overflow-hidden rounded-3xl bg-gradient-to-br from-[#F7E3A8] via-[#C5A15B]/30 to-[#E6C677] p-[1.5px] shadow-[0_18px_45px_-22px_rgba(18,57,91,0.3)] transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-[0_35px_65px_-20px_rgba(163,13,45,0.4)]">
                      <div className="relative h-full overflow-hidden rounded-[calc(1.5rem-1.5px)] bg-gradient-to-b from-white to-[#F7F0E0] px-6 pb-8 pt-12 text-center">
                        <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#C5A15B]/15 transition-transform duration-500 group-hover:scale-150" />
                        <div className="shine-bar pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/70 to-transparent" />
                        <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#12395B] to-[#2B7A92] text-white shadow-lg ring-2 ring-[#E6C677]/50 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="block font-serif text-lg font-bold text-[#A30D2D]">{title}</span>
                        <div className="mx-auto my-4 h-px w-14 bg-gradient-to-r from-transparent via-[#C5A15B] to-transparent" />
                        <p className="text-xs leading-relaxed text-[#6B665F] sm:text-[13px]">{text}</p>
                        <Tail className="mx-auto mt-5 h-5 w-5 text-[#C5A15B]" />
                        <div className="pointer-events-none absolute inset-x-6 bottom-0 h-1 rounded-t-full bg-gradient-to-r from-transparent via-[#C5A15B] to-transparent" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}