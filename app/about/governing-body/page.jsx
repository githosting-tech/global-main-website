import Link from "next/link";
import {
  Users,
  ShieldCheck,
  Award,
  Building2,
  CheckCircle2,
  Sparkles,
  Home,
  ChevronRight,
  ArrowRight,
  Scale,
  Gavel,
  Landmark,
  GraduationCap,
  Briefcase,
  Handshake,
  Crown,
  CalendarCheck,
} from "lucide-react";
import Image from "next/image";
import { getPageSeo } from "@/lib/seo/pageMetadata";

export const metadata = getPageSeo("/about/governing-body");

/* ───────── Helpers ───────── */

const honorifics = [
  "mr.",
  "mrs.",
  "ms.",
  "dr.",
  "prof.",
  "nominee",
  "late",
  "shri",
  "er.",
];

function getInitials(name = "") {
  const parts = name
    .split(" ")
    .filter(
      (p) => p && !honorifics.includes(p.toLowerCase()) && !p.startsWith("("),
    );
  const out = parts
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase();
  return out || name.slice(0, 2).toUpperCase();
}

function roleIcon(role = "") {
  const r = role.toLowerCase();
  if (r.includes("chairman")) return Crown;
  if (r.includes("secretary")) return Gavel;
  if (r.includes("council")) return Scale;
  if (r.includes("university")) return GraduationCap;
  if (r.includes("govt")) return Landmark;
  if (r.includes("corporate")) return Briefcase;
  if (r.includes("faculty")) return GraduationCap;
  return Users;
}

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
        backgroundImage:
          "radial-gradient(circle, #C5A15B 1.5px, transparent 1.7px)",
        backgroundSize: "9px 9px",
        WebkitMaskImage: "linear-gradient(135deg, #000 0%, transparent 75%)",
        maskImage: "linear-gradient(135deg, #000 0%, transparent 75%)",
      }}
    />
  );
}

/* ───────── UNIQUE 1: The Council Round Table (hero) ───────── */

function CouncilRoundTable({ members }) {
  const size = 420;
  const center = size / 2;
  const radius = 160;

  return (
    <div className="relative mx-auto" style={{ width: size, height: size }}>
      <div className="absolute inset-10 rounded-full bg-[#E6C677]/20 blur-3xl" />

      {/* rotating outer rings */}
      <div
        className="spin-ring absolute inset-2 rounded-full border border-dashed border-[#E6C677]/40"
        style={{ animation: "spinSlow 70s linear infinite" }}
      />
      <div
        className="spin-ring absolute inset-[58px] rounded-full border border-[#E6C677]/25"
        style={{ animation: "spinRev 50s linear infinite" }}
      />

      {/* spokes */}
      <svg
        viewBox={`0 0 ${size} ${size}`}
        className="absolute inset-0 h-full w-full"
      >
        {members.map((_, i) => {
          const a = (i / members.length) * Math.PI * 2 - Math.PI / 2;
          return (
            <line
              key={i}
              x1={center}
              y1={center}
              x2={center + Math.cos(a) * radius}
              y2={center + Math.sin(a) * radius}
              stroke="#E6C677"
              strokeOpacity="0.45"
              strokeWidth="1.2"
              strokeDasharray="4 7"
              style={{ animation: "dash 3s linear infinite" }}
            />
          );
        })}
      </svg>

      {/* The table */}
      <div className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-[#F7E3A8] via-[#C5A15B] to-[#8C6A22] p-[5px] shadow-[0_25px_60px_-10px_rgba(0,0,0,0.6)]">
        <div className="flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-[#5E0A1F] via-[#3A0714] to-[#2A050F] ring-1 ring-white/10">
          <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-[#E6C677]/50">
            <span className="pulse-ring absolute inset-0 rounded-full bg-[#E6C677]/30" />
            <Scale className="relative h-10 w-10 text-[#F7E3A8]" />
          </div>
        </div>
      </div>

      {/* Seats */}
      {members.map((m, i) => {
        const a = (i / members.length) * Math.PI * 2 - Math.PI / 2;
        const x = center + Math.cos(a) * radius;
        const y = center + Math.sin(a) * radius;
        const Icon = roleIcon(m.role);
        const lead = i < 2;
        return (
          <div
            key={i}
            title={`${m.name} — ${m.role}`}
            className="group/seat absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: x, top: y }}
          >
            <div
              className={`float-card flex items-center justify-center rounded-full bg-gradient-to-br from-[#F7E3A8] via-[#E6C677] to-[#B8892F] p-[3px] shadow-xl shadow-black/40 transition-transform duration-300 group-hover/seat:scale-110 ${
                lead ? "h-[62px] w-[62px]" : "h-[52px] w-[52px]"
              }`}
              style={{
                "--r": "0deg",
                animation: `floaty ${5 + (i % 4)}s ease-in-out ${i * 0.3}s infinite`,
              }}
            >
              <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-gradient-to-br from-[#2A050F] to-[#A30D2D] text-[#F7E3A8]">
                <span
                  className={`font-serif font-black leading-none ${lead ? "text-sm" : "text-xs"}`}
                >
                  {getInitials(m.name)}
                </span>
                <Icon className="mt-0.5 h-2.5 w-2.5 opacity-80" />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ───────── Member cards ───────── */

function PresidingCard({ m, idx }) {
  const Icon = roleIcon(m.role);
  return (
    <div className="shine-card group relative rounded-[2rem] bg-gradient-to-br from-[#F7E3A8] via-[#C5A15B]/40 to-[#E6C677] p-[2px] shadow-[0_30px_70px_-25px_rgba(18,57,91,0.4)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_40px_80px_-25px_rgba(163,13,45,0.4)]">
      <div className="relative h-full overflow-hidden rounded-[calc(2rem-2px)] bg-gradient-to-br from-white via-[#FFFCF7] to-[#F7F0E0] p-7 sm:p-9">
        <div className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-[#1D5B79]/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-12 top-0 h-56 w-56 rounded-full bg-[#C5A15B]/20 blur-3xl" />
        <DotGrid className="right-5 top-5 h-16 w-24 opacity-70" />
        <Icon className="pointer-events-none absolute -bottom-8 -right-6 h-48 w-48 text-[#12395B]/[0.05]" />
        <div className="shine-bar pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/70 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1.5 bg-gradient-to-r from-[#C5A15B] via-[#F7E3A8] to-[#C5A15B]" />

        <div className="relative flex flex-col items-center gap-6 text-center sm:flex-row sm:text-left">
          <div className="relative flex h-36 w-36 shrink-0 items-center justify-center">
            <div className="absolute inset-4 rounded-full bg-[#E6C677]/50 blur-2xl" />
            <div className="absolute left-0 top-0 h-28 w-28 rounded-full bg-gradient-to-br from-[#12395B] via-[#1D5B79] to-[#2B7A92] shadow-lg" />
            <div
              className="spin-ring absolute inset-0 rounded-full border border-dashed border-[#C5A15B]/80"
              style={{ animation: "spinSlow 30s linear infinite" }}
            />
            <div
              className="spin-ring absolute inset-0"
              style={{ animation: "spinSlow 30s linear infinite" }}
            >
              <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C5A15B] shadow-[0_0_12px_#E6C677]" />
            </div>
            <div className="relative z-10 flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-[#FFF1B8] via-[#C5A15B] to-[#8C6A22] p-[4px] shadow-[0_18px_35px_-8px_rgba(0,0,0,0.45)]">
              <div className="flex h-full w-full items-center justify-center rounded-full bg-white p-1">
                <div className="relative h-full w-full overflow-hidden rounded-full bg-white shadow-inner">
                  {m.img ? (
                    <Image
                      src={m.img}
                      alt={m.name}
                      fill
                      sizes="112px"
                      className="rounded-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-[#2A050F] via-[#5E0A1F] to-[#A30D2D] font-serif text-3xl font-black text-[#F7E3A8]">
                      {getInitials(m.name)}
                    </div>
                  )}
                </div>
              </div>
            </div>
            <div className="absolute bottom-1 right-1 z-20 flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-[#F7E3A8] via-[#E6C677] to-[#B8892F] text-[#2A050F] shadow-lg transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110">
              <Icon className="h-4 w-4" />
            </div>
          </div>

          <div className="min-w-0 flex-1 space-y-3">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#B08A3E]">
              <Sparkles className="h-3 w-3" /> Seat 0{idx + 1}
            </span>
            <h3 className="font-serif text-2xl font-extrabold leading-tight text-[#0F2C4C] transition-colors group-hover:text-[#A30D2D] sm:text-3xl">
              {m.name}
            </h3>
            <span className="inline-block rounded-full bg-gradient-to-r from-[#F9DE8A] via-[#EDBF4A] to-[#D9A530] px-4 py-1 text-xs font-extrabold text-[#2A050F] shadow-[0_6px_14px_-5px_rgba(201,150,30,0.85)] ring-1 ring-white/70">
              {m.role}
            </span>
            <div className="h-px w-full bg-gradient-to-r from-[#C5A15B]/60 via-[#C5A15B]/30 to-transparent" />
            <p className="text-sm font-semibold text-[#12395B]">{m.category}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function SeatCard({ m, idx }) {
  const Icon = roleIcon(m.role);
  return (
    <div className="shine-card group relative rounded-3xl bg-gradient-to-br from-[#F7E3A8] via-[#C5A15B]/30 to-[#E6C677] p-[1.5px] shadow-[0_18px_45px_-22px_rgba(18,57,91,0.3)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_35px_65px_-20px_rgba(163,13,45,0.35)]">
      <div className="relative h-full overflow-hidden rounded-[calc(1.5rem-1.5px)] bg-gradient-to-br from-white via-[#FFFCF7] to-[#F7F0E0] p-6">
        <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#C5A15B]/15 transition-transform duration-500 group-hover:scale-150" />
        <span className="pointer-events-none absolute -bottom-4 right-3 font-serif text-7xl font-black leading-none text-[#A30D2D]/[0.05]">
          0{idx + 3}
        </span>
        <div className="pointer-events-none absolute inset-y-6 left-0 w-1 rounded-r-full bg-gradient-to-b from-transparent via-[#C5A15B] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <div className="shine-bar pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/70 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-[#C5A15B] via-[#F7E3A8] to-[#C5A15B]" />

        <div className="relative space-y-4">
          <div className="flex items-start justify-between">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#A30D2D] to-[#2A050F] font-serif text-lg font-black text-[#F7E3A8] shadow-lg ring-2 ring-[#E6C677]/60">
              {getInitials(m.name)}
            </div>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#12395B] to-[#2B7A92] text-white shadow ring-2 ring-[#E6C677]/50">
              <Icon className="h-4 w-4 transition-transform duration-500 group-hover:rotate-[360deg]" />
            </span>
          </div>

          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#B08A3E]">
              Seat 0{idx + 3}
            </span>
            <h4 className="mt-0.5 font-serif text-lg font-bold leading-snug text-[#0F2C4C] transition-colors group-hover:text-[#A30D2D]">
              {m.name}
            </h4>
          </div>

          <span className="inline-block rounded-full border border-[#A30D2D]/25 bg-[#F9EDEF] px-3 py-1 text-xs font-semibold text-[#A30D2D]">
            {m.role}
          </span>

          <div className="h-px w-full bg-gradient-to-r from-[#C5A15B]/60 via-[#C5A15B]/30 to-transparent" />
          <p className="text-xs leading-relaxed text-[#77727A]">{m.category}</p>
        </div>
      </div>
    </div>
  );
}

/* ───────── Page ───────── */

export default function GoverningBodyPage() {
  const members = [
    {
      name: "Mr. Saurabh Baderia",
      role: "Chairman / President",
      category: "Trust Nominee & Educationist",
      img: "/images/about/SB.jpg",
    },
    {
      name: "Dr. Rajiv Khatri",
      role: "Member Secretary & Director",
      category: "Institutional Head & Ex-Officio",
      img: "/images/director-sir.webp",
    },
    {
      name: "Nominee AICTE (Central)",
      role: "Council Member",
      category: "All India Council for Technical Education, New Delhi",
    },
    {
      name: "Nominee RGPV Bhopal",
      role: "University Representative",
      category: "State Technological University, Bhopal",
    },
    {
      name: "Nominee DTE MP",
      role: "State Govt. Representative",
      category: "Directorate of Technical Education, MP",
    },
    {
      name: "Industrialist Nominee",
      role: "Corporate Advisor",
      category: "Leading IT / Manufacturing Sector Nominee",
    },
    {
      name: "Dr. Arun Khare",
      role: "Faculty Representative",
      category: "Professor & HOD, Civil Engineering",
    },
    {
      name: "Prof. Saurabh Sharma",
      role: "Faculty Representative",
      category: "Associate Professor & HOD, CSE",
    },
  ];

  const stats = [
    { value: `${members.length}`, label: "Council Members", Icon: Users },
    { value: "4", label: "Meetings / Year", Icon: CalendarCheck },
    { value: "AICTE", label: "Constituted", Icon: ShieldCheck },
  ];

  const functions = [
    {
      title: "Academic Strategy",
      desc: "Appraising academic results, syllabus innovations, research publications, and initiating new undergraduate and postgraduate specializations.",
      Icon: GraduationCap,
    },
    {
      title: "Infrastructure Grants",
      desc: "Approving annual capital budgets for advanced computing hardware, laboratory apparatus, library digitization, and sports facilities.",
      Icon: Building2,
    },
    {
      title: "Corporate Placement Linkages",
      desc: "Fostering institutional relationships with top MNCs, government bodies, and international tech ecosystems for student recruitments.",
      Icon: Handshake,
    },
  ];

  return (
    <>
      <style>{`
        @keyframes floaty { 0%,100% { transform: translateY(0) rotate(var(--r,0deg)); } 50% { transform: translateY(-8px) rotate(var(--r,0deg)); } }
        @keyframes spinSlow { to { transform: rotate(360deg); } }
        @keyframes spinRev { to { transform: rotate(-360deg); } }
        @keyframes riseIn { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes dash { to { stroke-dashoffset: -44; } }
        @keyframes pulseRing { 0% { transform: scale(1); opacity: .6; } 100% { transform: scale(1.7); opacity: 0; } }
        @keyframes shine { from { transform: translateX(-120%) skewX(-20deg); } to { transform: translateX(450%) skewX(-20deg); } }
        @keyframes gavel { 0%,100% { transform: rotate(0deg); } 50% { transform: rotate(-18deg); } }
        .rise { animation: riseIn .8s ease both; }
        .pulse-ring { animation: pulseRing 2.8s ease-out infinite; }
        .gavel { animation: gavel 3s ease-in-out infinite; transform-origin: bottom right; }
        .shine-card:hover .shine-bar { animation: shine 1.3s ease; }
        @media (prefers-reduced-motion: reduce) {
          .rise, .spin-ring, .float-card, .pulse-ring, .gavel, line, .shine-card:hover .shine-bar { animation: none !important; }
        }
      `}</style>

      {/* ═════════════ UNIFIED PREMIUM HERO ═════════════ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#2A050F] via-[#5E0A1F] to-[#A30D2D]">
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
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E6C677] to-transparent" />

        <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-10 sm:px-6 lg:px-8 lg:pt-14">
          <nav className="rise mb-8 flex items-center gap-2 text-xs text-white/70">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 transition hover:text-white"
            >
              <Home className="h-3.5 w-3.5" /> Home
            </Link>
            <ChevronRight className="h-3 w-3 text-white/40" />
            <Link href="/about" className="transition hover:text-white">
              About Us
            </Link>
            <ChevronRight className="h-3 w-3 text-white/40" />
            <span className="font-semibold text-[#E6C677]">Governing Body</span>
          </nav>

          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="space-y-7 lg:col-span-7">
              <span className="rise inline-flex items-center gap-2 rounded-full border border-[#E6C677]/40 bg-[#E6C677]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#E6C677] backdrop-blur">
                <Sparkles className="h-3.5 w-3.5" />
                Institutional Trust
              </span>

              <h1
                className="rise font-serif text-4xl font-extrabold leading-[1.1] text-white sm:text-5xl lg:text-6xl"
                style={{ animationDelay: "0.1s" }}
              >
                Governing Council &amp;{" "}
                <span className="bg-gradient-to-r from-[#F7E3A8] via-[#E6C677] to-[#C5A15B] bg-clip-text italic text-transparent">
                  Management Board
                </span>
              </h1>

              <p
                className="rise max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg"
                style={{ animationDelay: "0.2s" }}
              >
                The statutory governing body established in strict compliance
                with AICTE guidelines, ensuring strategic governance and high
                educational standards.
              </p>

              <div
                className="rise flex flex-wrap items-center gap-4 pt-1"
                style={{ animationDelay: "0.3s" }}
              >
                <a
                  href="#council"
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F7E3A8] to-[#C5A15B] px-7 py-3.5 text-sm font-extrabold text-[#2A050F] shadow-xl shadow-black/30 transition-all hover:-translate-y-0.5 hover:shadow-2xl"
                >
                  Meet the Council
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href="#functions"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur transition-all hover:bg-white/20"
                >
                  Functions &amp; Responsibilities
                </a>
              </div>

              <div
                className="rise grid max-w-xl grid-cols-1 min-[380px]:grid-cols-3 gap-3 pt-3"
                style={{ animationDelay: "0.4s" }}
              >
                {stats.map(({ value, label, Icon }) => (
                  <div
                    key={label}
                    className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md"
                  >
                    <Icon className="mb-2 h-4 w-4 text-[#E6C677]" />
                    <div className="font-serif text-2xl font-black text-white sm:text-3xl">
                      {value}
                    </div>
                    <div className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-white/65 sm:text-[11px]">
                      {label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative hidden lg:col-span-5 lg:block">
              <CouncilRoundTable members={members} />
            </div>
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-transparent via-[#E6C677] to-transparent" />
      </section>

      {/* ═════════════ MAIN CONTENT ═════════════ */}
      <section className="relative overflow-hidden border-b border-[#C5A15B]/20 bg-[#FFFCF7] py-20">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "radial-gradient(circle, #C5A15B33 1px, transparent 1.2px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-[#C5A15B]/10 blur-3xl" />
        <div className="pointer-events-none absolute left-[-8rem] top-1/3 h-[420px] w-[420px] rounded-full bg-[#A30D2D]/5 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-[-8rem] h-[420px] w-[420px] rounded-full bg-[#12395B]/5 blur-3xl" />

        <div className="relative mx-auto max-w-7xl space-y-24 px-4 sm:px-6 lg:px-8">
          {/* Intro */}
          <div className="mx-auto max-w-3xl space-y-5 text-center">
            <div className="flex justify-center">
              <Eyebrow icon={Landmark}>Governance Framework</Eyebrow>
            </div>
            <h2 className="font-serif text-3xl font-semibold leading-tight text-[#12395B] sm:text-5xl">
              Global Nature Care Sangathan&apos;s{" "}
              <span className="italic text-[#B08A3E]">
                Group of Institutions (GNCSGI)
              </span>
            </h2>
            <p className="text-sm leading-relaxed text-[#6B665F] sm:text-base">
              The Governing Body of Baderia Global Institute of Engineering
              &amp; Management comprises eminent educationists, government and
              university nominees, distinguished researchers, and industry
              stalwarts. Meeting on a quarterly schedule, the Council reviews
              academic performance, infrastructure development, recruitment,
              financial allocations, and research initiatives.
            </p>
            <div className="flex items-center justify-center gap-3">
              <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#C5A15B]" />
              <Sparkles className="h-4 w-4 text-[#C5A15B]" />
              <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#C5A15B]" />
            </div>
          </div>

          {/* ───── Council Constitution ───── */}
          <div id="council" className="scroll-mt-6">
            <div className="relative rounded-[2rem] bg-gradient-to-br from-[#F7E3A8] via-[#C5A15B]/40 to-[#E6C677] p-[2px] shadow-[0_40px_90px_-30px_rgba(94,10,31,0.45)]">
              <div className="relative overflow-hidden rounded-[calc(2rem-2px)] bg-gradient-to-b from-[#FFFCF7] to-[#F7F0E0]">
                {/* Header bar */}
                <div className="relative flex flex-col items-start justify-between gap-3 overflow-hidden bg-gradient-to-r from-[#2A050F] via-[#5E0A1F] to-[#A30D2D] px-6 py-5 sm:flex-row sm:items-center sm:px-10">
                  <div
                    className="pointer-events-none absolute inset-0 opacity-[0.07]"
                    style={{
                      backgroundImage:
                        "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
                      backgroundSize: "28px 28px",
                    }}
                  />
                  <div className="pointer-events-none absolute -right-10 -top-16 h-40 w-40 rounded-full bg-[#C5A15B]/30 blur-3xl" />
                  <div className="relative flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-[#E6C677] backdrop-blur">
                      <Gavel className="gavel h-5 w-5" />
                    </span>
                    <span className="text-sm font-extrabold uppercase tracking-[0.18em] text-white">
                      Governing Council Constitution
                    </span>
                  </div>
                  <span className="relative inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F7E3A8] to-[#C5A15B] px-4 py-1.5 text-[11px] font-extrabold text-[#2A050F] shadow-lg">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    AICTE Constituted
                  </span>
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#E6C677] to-transparent" />
                </div>

                <div className="relative space-y-8 p-6 sm:p-10">
                  <div className="pointer-events-none absolute -left-20 top-1/3 h-72 w-72 rounded-full bg-[#1D5B79]/10 blur-3xl" />
                  <div className="pointer-events-none absolute -right-20 bottom-10 h-72 w-72 rounded-full bg-[#C5A15B]/20 blur-3xl" />

                  {/* Presiding officers */}
                  <div className="relative grid gap-7 lg:grid-cols-2">
                    {members.slice(0, 2).map((m, i) => (
                      <PresidingCard key={i} m={m} idx={i} />
                    ))}
                  </div>

                  {/* Divider */}
                  <div className="relative flex items-center justify-center gap-3">
                    <span className="h-px w-full max-w-[260px] bg-gradient-to-r from-transparent to-[#C5A15B]/70" />
                    <Users className="h-4 w-4 text-[#C5A15B]" />
                    <span className="h-px w-full max-w-[260px] bg-gradient-to-l from-transparent to-[#C5A15B]/70" />
                  </div>

                  {/* Remaining seats */}
                  <div className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {members.slice(2).map((m, i) => (
                      <SeatCard key={i} m={m} idx={i} />
                    ))}
                  </div>
                </div>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1.5 bg-gradient-to-r from-[#C5A15B] via-[#F7E3A8] to-[#C5A15B]" />
              </div>
            </div>
          </div>

          {/* ───── UNIQUE 2: Pillars of Governance ───── */}
          <div id="functions" className="scroll-mt-6 space-y-14">
            <div className="mx-auto max-w-2xl space-y-4 text-center">
              <div className="flex justify-center">
                <Eyebrow icon={Scale}>Functions &amp; Responsibilities</Eyebrow>
              </div>
              <h3 className="font-serif text-3xl font-semibold leading-tight text-[#12395B] sm:text-5xl">
                Pillars of{" "}
                <span className="italic text-[#B08A3E]">Governance</span>
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-x-8 gap-y-14 pt-4 md:grid-cols-3">
              {functions.map(({ title, desc, Icon }, idx) => (
                <div key={idx} className="group relative">
                  {/* Pillar capital */}
                  <div className="relative z-10 mx-auto w-[96%]">
                    <div className="h-3 rounded-t-xl bg-gradient-to-r from-[#8C6A22] via-[#F7E3A8] to-[#8C6A22] shadow-md" />
                    <div className="mx-auto h-2 w-[92%] bg-gradient-to-r from-[#B8892F] via-[#E6C677] to-[#B8892F]" />
                  </div>

                  <div className="shine-card relative -mt-px overflow-hidden rounded-b-3xl border-x border-[#C5A15B]/50 bg-gradient-to-b from-white via-[#FFFCF7] to-[#F7F0E0] px-7 pb-10 pt-14 text-center shadow-[0_25px_60px_-25px_rgba(18,57,91,0.35)] transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-[0_40px_75px_-25px_rgba(163,13,45,0.4)]">
                    {/* fluting */}
                    <div
                      className="pointer-events-none absolute inset-0 opacity-60"
                      style={{
                        backgroundImage:
                          "repeating-linear-gradient(90deg, transparent 0 22px, rgba(197,161,91,0.14) 22px 23px)",
                      }}
                    />
                    <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#C5A15B]/15 transition-transform duration-500 group-hover:scale-150" />
                    <span className="pointer-events-none absolute bottom-4 right-4 font-serif text-7xl font-black text-[#A30D2D]/[0.06]">
                      0{idx + 1}
                    </span>
                    <div className="shine-bar pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/70 to-transparent" />

                    {/* Medallion */}
                    <div className="absolute left-1/2 top-3 -translate-x-1/2">
                      <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#F7E3A8] via-[#C5A15B] to-[#8C6A22] p-[3px] shadow-xl">
                        <span className="pulse-ring absolute inset-0 rounded-full bg-[#C5A15B]/50" />
                        <div className="relative flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-[#A30D2D] to-[#2A050F] font-serif text-sm font-black text-[#F7E3A8]">
                          0{idx + 1}
                        </div>
                      </div>
                    </div>

                    <div className="relative">
                      <span className="mx-auto mb-4 mt-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#12395B] to-[#2B7A92] text-white shadow-lg ring-2 ring-[#E6C677]/50 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                        <Icon className="h-5 w-5" />
                      </span>
                      <h4 className="font-serif text-xl font-bold text-[#12395B] transition-colors group-hover:text-[#A30D2D]">
                        {title}
                      </h4>
                      <div className="mx-auto my-4 h-px w-14 bg-gradient-to-r from-transparent via-[#C5A15B] to-transparent" />
                      <p className="text-sm leading-relaxed text-[#6B665F]">
                        {desc}
                      </p>
                    </div>
                  </div>

                  {/* Pillar base */}
                  <div className="mx-auto w-[96%]">
                    <div className="h-2 bg-gradient-to-r from-[#B8892F] via-[#E6C677] to-[#B8892F]" />
                    <div className="h-3 rounded-b-xl bg-gradient-to-r from-[#8C6A22] via-[#F7E3A8] to-[#8C6A22] shadow-md" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
