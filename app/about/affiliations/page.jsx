import Link from "next/link";
import {
  ShieldCheck,
  CheckCircle2,
  FileText,
  ArrowRight,
  Download,
  Sparkles,
  Home,
  ChevronRight,
  Landmark,
  GraduationCap,
  Building2,
  BadgeCheck,
  Stamp,
  Fingerprint,
  ScanLine,
  Scale,
} from "lucide-react";
import { collegeData } from "@/lib/data/collegeData";
import { getPageSeo } from "@/lib/seo/pageMetadata";

export const metadata = getPageSeo("/about/affiliations");

/* ───────── Data (unchanged text) ───────── */

const approvals = [
  {
    short: "AICTE",
    label: "AICTE Approval",
    title: "All India Council for Technical Education, New Delhi",
    desc: "Approved by statutory council under the Ministry of Education, Govt. of India, for offering Bachelor of Technology (B.Tech), Master of Technology (M.Tech), and Polytechnic Diploma courses in all engineering branches.",
    footLabel: "Permanent AICTE Institute ID:",
    footValue: "1-3130963",
    Icon: Landmark,
  },
  {
    short: "RGPV",
    label: "RGPV Affiliation",
    title: "Rajiv Gandhi Proudyogiki Vishwavidyalaya, Bhopal",
    desc: "The State Technological University of Madhya Pradesh. Degrees for all B.Tech branches (CSE, AI/ML, Cyber Security, Civil, Mechanical, ECE) and M.Tech programs are awarded strictly under RGPV curriculum and semester evaluation norms.",
    footLabel: "University Affiliation Code:",
    footValue: "0188 (GEC Jabalpur)",
    Icon: GraduationCap,
  },
  {
    short: "RDVV",
    label: "RDVV Affiliation",
    title: "Rani Durgawati Vishwavidyalaya, Jabalpur",
    desc: "A prestigious historic university in Jabalpur. Affiliation granted for Master of Business Administration (MBA Dual Specialization) and MBA in Hospital Administration, with curriculum certified to global corporate standards.",
    footLabel: "Department:",
    footValue: "Faculty of Management Studies",
    Icon: Building2,
  },
  {
    short: "DTE MP",
    label: "DTE MP Recognition",
    title: "Directorate of Technical Education, Govt. of M.P.",
    desc: "Authorized state counseling center and participating institution in online centralized counseling for all JEE Main, CMAT, and PPT qualified candidates across MP Domicile and All India pools.",
    footLabel: "Centralized Counseling Code:",
    footValue: "0188",
    Icon: Scale,
  },
];

/* ───────── Helpers ───────── */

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

/* ───────── UNIQUE 1: Accreditation Orbit (hero) ───────── */

function AccreditationOrbit() {
  const size = 420;
  const c = size / 2;
  const r = 158;

  return (
    <div className="relative mx-auto" style={{ width: size, height: size }}>
      <div className="absolute inset-12 rounded-full bg-[#E6C677]/25 blur-3xl" />
      <div
        className="spin-ring absolute inset-2 rounded-full border border-dashed border-[#E6C677]/40"
        style={{ animation: "spinSlow 70s linear infinite" }}
      />
      <div className="absolute inset-[60px] rounded-full border border-[#E6C677]/25" />

      {/* Orbiting badges */}
      <div
        className="spin-ring absolute inset-0"
        style={{ animation: "spinSlow 45s linear infinite" }}
      >
        {approvals.map((a, i) => {
          const ang = (i / approvals.length) * Math.PI * 2 - Math.PI / 2;
          return (
            <div
              key={a.short}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: c + Math.cos(ang) * r, top: c + Math.sin(ang) * r }}
            >
              <div
                className="spin-ring"
                style={{ animation: "spinRev 45s linear infinite" }}
              >
                <div className="flex w-28 flex-col items-center gap-1.5 rounded-2xl border border-white/25 bg-white/15 p-3 text-center shadow-2xl backdrop-blur-xl">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#F7E3A8] to-[#B8892F] text-[#2A050F] shadow-lg">
                    <a.Icon className="h-5 w-5" />
                  </span>
                  <span className="text-xs font-extrabold tracking-wide text-white">
                    {a.short}
                  </span>
                  <span className="flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider text-[#E6C677]">
                    <BadgeCheck className="h-3 w-3" /> Verified
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Center shield */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <span className="pulse-ring absolute inset-0 rounded-[2rem] bg-[#E6C677]/40" />
        <div className="relative flex h-28 w-28 items-center justify-center rounded-[2rem] border border-[#E6C677]/60 bg-gradient-to-br from-[#F7E3A8] via-[#E6C677] to-[#B8892F] text-[#2A050F] shadow-2xl shadow-black/50">
          <ShieldCheck className="h-14 w-14" />
          <span className="holo absolute inset-0 rounded-[2rem]" />
        </div>
      </div>
    </div>
  );
}

/* ───────── UNIQUE 2: Verified Stamp ───────── */

function VerifiedStamp({ uid }) {
  return (
    <div className="relative h-24 w-24 shrink-0 -rotate-12 transition-transform duration-500 group-hover:rotate-0 group-hover:scale-110">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
        <defs>
          <path id={`stamp-${uid}`} d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
          <linearGradient id={`stampGold-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F7E3A8" />
            <stop offset="100%" stopColor="#B8892F" />
          </linearGradient>
        </defs>
        <circle cx="50" cy="50" r="47" fill="none" stroke={`url(#stampGold-${uid})`} strokeWidth="2" />
        <circle cx="50" cy="50" r="30" fill="none" stroke={`url(#stampGold-${uid})`} strokeWidth="1" strokeDasharray="2 3" />
        <text fill="#8C6A22" fontSize="8.4" fontWeight="800" letterSpacing="2.4" fontFamily="serif">
          <textPath href={`#stamp-${uid}`}>OFFICIALLY ✦ VERIFIED ✦ STATUTORY ✦</textPath>
        </text>
      </svg>
      <div className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-br from-[#A30D2D] to-[#2A050F] text-[#F7E3A8] shadow-lg ring-2 ring-[#E6C677]/70">
        <CheckCircle2 className="h-6 w-6" />
      </div>
    </div>
  );
}

/* ───────── UNIQUE 3: Certificate Card ───────── */

function CertificateCard({ a, idx }) {
  const Icon = a.Icon;
  return (
    <div className="shine-card group relative rounded-[2rem] bg-gradient-to-br from-[#F7E3A8] via-[#C5A15B]/40 to-[#E6C677] p-[2px] shadow-[0_30px_70px_-28px_rgba(18,57,91,0.4)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_45px_85px_-28px_rgba(163,13,45,0.45)]">
      <div className="relative h-full overflow-hidden rounded-[calc(2rem-2px)] bg-gradient-to-br from-white via-[#FFFCF7] to-[#F7F0E0]">
        {/* decorations */}
        <div className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-[#1D5B79]/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-12 top-10 h-56 w-56 rounded-full bg-[#C5A15B]/20 blur-3xl" />
        <DotGrid className="right-5 bottom-24 h-14 w-24 opacity-60" />
        <Icon className="pointer-events-none absolute -bottom-10 -right-8 h-56 w-56 text-[#12395B]/[0.045]" />
        <div className="pointer-events-none absolute inset-0 opacity-50"
          style={{
            backgroundImage:
              "repeating-linear-gradient(135deg, transparent 0 18px, rgba(197,161,91,0.08) 18px 19px)",
          }}
        />
        {/* scan line */}
        <div className="scan-line pointer-events-none absolute inset-x-0 top-0 h-16 -translate-y-full bg-gradient-to-b from-transparent via-[#E6C677]/30 to-transparent" />
        <div className="shine-bar pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/70 to-transparent" />

        {/* corner ornaments */}
        {[
          "left-3 top-3",
          "right-3 top-3 scale-x-[-1]",
          "left-3 bottom-3 scale-y-[-1]",
          "right-3 bottom-3 scale-[-1]",
        ].map((pos) => (
          <svg
            key={pos}
            viewBox="0 0 40 40"
            className={`pointer-events-none absolute h-8 w-8 text-[#C5A15B] opacity-70 ${pos}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M2 38 V14 Q2 2 14 2 H38" />
            <circle cx="2" cy="38" r="2" fill="currentColor" stroke="none" />
          </svg>
        ))}

        <div className="relative p-7 sm:p-9">
          {/* Top row: label pill + seal icon */}
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#B08A3E]">
                <Sparkles className="h-3 w-3" /> Certificate 0{idx + 1}
              </span>
              <div>
                <span className="inline-block rounded-full border border-[#A30D2D]/25 bg-gradient-to-r from-[#F9EDEF] to-white px-4 py-1.5 text-sm font-extrabold text-[#A30D2D] shadow-sm">
                  {a.label}
                </span>
              </div>
            </div>
            <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#12395B] via-[#1D5B79] to-[#2B7A92] text-white shadow-lg ring-2 ring-[#E6C677]/60">
              <ShieldCheck className="h-7 w-7 text-[#E6C677] transition-transform duration-500 group-hover:scale-110" />
            </div>
          </div>

          {/* Title + stamp */}
          <div className="mt-6 flex items-start justify-between gap-4">
            <div className="space-y-4">
              <h3 className="font-serif text-xl font-bold leading-snug text-[#0F2C4C] transition-colors duration-300 group-hover:text-[#A30D2D] sm:text-2xl">
                {a.title}
              </h3>
              <div className="flex items-center gap-3">
                <span className="h-px w-16 bg-gradient-to-r from-[#C5A15B] to-transparent" />
                <Sparkles className="h-4 w-4 text-[#C5A15B]" />
              </div>
            </div>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-[#6B665F]">{a.desc}</p>

          {/* Perforated tear line */}
          <div className="relative -mx-7 my-7 sm:-mx-9">
            <div className="absolute -left-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-[#FFFCF7] shadow-inner ring-1 ring-[#C5A15B]/40" />
            <div className="absolute -right-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-[#FFFCF7] shadow-inner ring-1 ring-[#C5A15B]/40" />
            <div
              className="mx-6 h-[2px]"
              style={{
                backgroundImage:
                  "linear-gradient(to right, #C5A15B 50%, transparent 50%)",
                backgroundSize: "12px 2px",
              }}
            />
          </div>

          {/* Serial plate + stamp */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="min-w-0 flex-1 rounded-2xl border border-[#C5A15B]/40 bg-gradient-to-r from-[#2A050F] via-[#5E0A1F] to-[#2A050F] p-4 shadow-[0_14px_30px_-12px_rgba(94,10,31,0.6)]">
              <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#E6C677]">
                <Fingerprint className="h-3.5 w-3.5" />
                <span className="normal-case tracking-normal text-white/70">
                  {a.footLabel}
                </span>
              </div>
              <div className="mt-1.5 break-words font-mono text-base font-bold tracking-wider text-[#F7E3A8] sm:text-lg">
                <strong>{a.footValue}</strong>
              </div>
            </div>
            <VerifiedStamp uid={idx} />
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1.5 bg-gradient-to-r from-[#C5A15B] via-[#F7E3A8] to-[#C5A15B]" />
      </div>
    </div>
  );
}

/* ───────── Page ───────── */

export default function AffiliationsPage() {
  const stats = [
    { value: `${approvals.length}`, label: "Statutory Bodies", Icon: Landmark },
    { value: "0188", label: "Counseling Code", Icon: Fingerprint },
    { value: "100%", label: "Statutory Compliance", Icon: ShieldCheck },
  ];

  const tickerItems = approvals.map((a) => a.label);

  return (
    <>
      <style>{`
        @keyframes floaty { 0%,100% { transform: translateY(0) rotate(var(--r,0deg)); } 50% { transform: translateY(-10px) rotate(var(--r,0deg)); } }
        @keyframes spinSlow { to { transform: rotate(360deg); } }
        @keyframes spinRev { to { transform: rotate(-360deg); } }
        @keyframes riseIn { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulseRing { 0% { transform: scale(1); opacity: .6; } 100% { transform: scale(1.6); opacity: 0; } }
        @keyframes shine { from { transform: translateX(-120%) skewX(-20deg); } to { transform: translateX(450%) skewX(-20deg); } }
        @keyframes scan { from { transform: translateY(-100%); } to { transform: translateY(900%); } }
        @keyframes holo { 0% { background-position: 0% 50%; } 100% { background-position: 200% 50%; } }
        @keyframes mqLeft { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes docBob { 0%,100% { transform: translateY(0) rotate(var(--r,0deg)); } 50% { transform: translateY(-8px) rotate(var(--r,0deg)); } }
        .rise { animation: riseIn .8s ease both; }
        .pulse-ring { animation: pulseRing 2.8s ease-out infinite; }
        .holo { background: linear-gradient(115deg, transparent 20%, rgba(255,255,255,.55) 35%, rgba(163,13,45,.18) 50%, rgba(255,255,255,.55) 65%, transparent 80%); background-size: 200% 100%; animation: holo 3.5s linear infinite; mix-blend-mode: overlay; }
        .shine-card:hover .shine-bar { animation: shine 1.3s ease; }
        .shine-card:hover .scan-line { animation: scan 2.2s ease-in-out infinite; }
        [data-marquee]:hover { animation-play-state: paused !important; }
        @media (prefers-reduced-motion: reduce) {
          .rise, .spin-ring, .float-card, .pulse-ring, .holo, .doc, [data-marquee], .shine-card:hover .shine-bar, .shine-card:hover .scan-line { animation: none !important; }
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

        <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-10 sm:px-6 lg:px-8 lg:pt-14">
          <nav className="rise mb-8 flex items-center gap-2 text-xs text-white/70">
            <Link href="/" className="inline-flex items-center gap-1.5 transition hover:text-white">
              <Home className="h-3.5 w-3.5" /> Home
            </Link>
            <ChevronRight className="h-3 w-3 text-white/40" />
            <Link href="/about" className="transition hover:text-white">
              About Us
            </Link>
            <ChevronRight className="h-3 w-3 text-white/40" />
            <span className="font-semibold text-[#E6C677]">Approvals &amp; Affiliations</span>
          </nav>

          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="space-y-7 lg:col-span-7">
              <span className="rise inline-flex items-center gap-2 rounded-full border border-[#E6C677]/40 bg-[#E6C677]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#E6C677] backdrop-blur">
                <Sparkles className="h-3.5 w-3.5" />
                Statutory Compliance
              </span>

              <h1
                className="rise font-serif text-4xl font-extrabold leading-[1.1] text-white sm:text-5xl lg:text-6xl"
                style={{ animationDelay: "0.1s" }}
              >
                Approvals, Affiliations &amp;{" "}
                <span className="bg-gradient-to-r from-[#F7E3A8] via-[#E6C677] to-[#C5A15B] bg-clip-text italic text-transparent">
                  Accreditations
                </span>
              </h1>

              <p
                className="rise max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg"
                style={{ animationDelay: "0.2s" }}
              >
                Full statutory authorization from AICTE New Delhi, Rajiv Gandhi
                Proudyogiki Vishwavidyalaya (RGPV) Bhopal, and Rani Durgawati
                Vishwavidyalaya (RDVV) Jabalpur.
              </p>

              <div className="rise flex flex-wrap items-center gap-4 pt-1" style={{ animationDelay: "0.3s" }}>
                <a
                  href="#approvals"
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F7E3A8] to-[#C5A15B] px-7 py-3.5 text-sm font-extrabold text-[#2A050F] shadow-xl shadow-black/30 transition-all hover:-translate-y-0.5 hover:shadow-2xl"
                >
                  View Approvals
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <Link
                  href="/downloads"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur transition-all hover:bg-white/20"
                >
                  <Download className="h-4 w-4" />
                  Downloads &amp; Letters
                </Link>
              </div>

              <div className="rise grid max-w-xl grid-cols-1 min-[380px]:grid-cols-3 gap-3 pt-3" style={{ animationDelay: "0.4s" }}>
                {stats.map(({ value, label, Icon }) => (
                  <div key={label} className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md">
                    <Icon className="mb-2 h-4 w-4 text-[#E6C677]" />
                    <div className="font-serif text-2xl font-black text-white sm:text-3xl">{value}</div>
                    <div className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-white/65 sm:text-[11px]">
                      {label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative hidden lg:col-span-5 lg:block">
              <AccreditationOrbit />
            </div>
          </div>

          {/* Ticker */}
          <div
            className="mt-12 overflow-hidden border-t border-white/10 pt-6"
            style={{
              WebkitMaskImage: "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
              maskImage: "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
            }}
          >
            <div data-marquee className="flex w-max" style={{ animation: "mqLeft 35s linear infinite" }}>
              {[0, 1].map((copy) => (
                <div key={copy} className="flex shrink-0 gap-3 pr-3" aria-hidden={copy === 1}>
                  {[...tickerItems, ...tickerItems, ...tickerItems].map((t, i) => (
                    <div
                      key={`${copy}-${i}`}
                      className="flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-5 py-2.5 backdrop-blur-md"
                    >
                      <BadgeCheck className="h-4 w-4 text-[#E6C677]" />
                      <span className="whitespace-nowrap text-sm font-semibold text-white/90">{t}</span>
                    </div>
                  ))}
                </div>
              ))}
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
            backgroundImage: "radial-gradient(circle, #C5A15B33 1px, transparent 1.2px)",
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
              <Eyebrow icon={ShieldCheck}>Official Regulatory Accreditations</Eyebrow>
            </div>
            <h2 className="font-serif text-3xl font-semibold leading-tight text-[#12395B] sm:text-5xl">
              Rigorous Adherence to{" "}
              <span className="italic text-[#B08A3E]">State and National Educational Standards</span>
            </h2>
            <p className="text-sm leading-relaxed text-[#6B665F] sm:text-base">
              Every academic degree conferred through Baderia Global Engineering College is backed by statutory approvals from regulatory councils and state technological universities, guaranteeing national and international acceptance for higher studies and government employments.
            </p>
            <div className="flex items-center justify-center gap-3">
              <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#C5A15B]" />
              <Sparkles className="h-4 w-4 text-[#C5A15B]" />
              <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#C5A15B]" />
            </div>
          </div>

          {/* Detailed Approvals Cards */}
          <div id="approvals" className="grid scroll-mt-6 grid-cols-1 gap-8 md:grid-cols-2">
            {approvals.map((a, idx) => (
              <CertificateCard key={a.short} a={a} idx={idx} />
            ))}
          </div>

          {/* Downloadable Official Documents Notice */}
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#2A050F] via-[#5E0A1F] to-[#A30D2D] p-8 shadow-[0_40px_90px_-30px_rgba(163,13,45,0.65)] sm:p-12">
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.06]"
              style={{
                backgroundImage:
                  "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
                backgroundSize: "36px 36px",
              }}
            />
            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#C5A15B]/30 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-[#E6C677]/15 blur-3xl" />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E6C677] to-transparent" />

            <div className="relative flex flex-col items-center justify-between gap-10 lg:flex-row">
              {/* Floating document stack */}
              <div className="relative h-36 w-40 shrink-0">
                <div className="absolute inset-0 rounded-3xl bg-[#E6C677]/25 blur-2xl" />
                {[
                  { r: "-10deg", cls: "left-0 top-6", d: "5s" },
                  { r: "8deg", cls: "left-8 top-2", d: "6s" },
                ].map((p, i) => (
                  <div
                    key={i}
                    className="doc absolute h-28 w-24 rounded-xl border border-white/25 bg-white/15 shadow-2xl backdrop-blur-md"
                    style={{
                      ...(p.cls.includes("left-0") ? { left: 0, top: 24 } : { left: 32, top: 8 }),
                      "--r": p.r,
                      animation: `docBob ${p.d} ease-in-out infinite`,
                    }}
                  >
                    <div className="mx-3 mt-4 space-y-2">
                      <div className="h-1.5 w-10 rounded bg-[#E6C677]/70" />
                      <div className="h-1 w-14 rounded bg-white/40" />
                      <div className="h-1 w-12 rounded bg-white/30" />
                      <div className="h-1 w-14 rounded bg-white/30" />
                    </div>
                  </div>
                ))}
                <div className="absolute bottom-0 right-0 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F7E3A8] to-[#B8892F] text-[#2A050F] shadow-2xl ring-4 ring-white/10">
                  <FileText className="h-7 w-7" />
                </div>
              </div>

              <div className="flex-1 space-y-2 text-center lg:text-left">
                <h3 className="font-serif text-xl font-bold text-white sm:text-2xl">
                  Looking for Official Extension of Approval (EoA) Letters?
                </h3>
                <p className="max-w-2xl text-sm leading-relaxed text-white/80">
                  Download certified PDF copies of recent AICTE approval orders and university affiliation certificates.
                </p>
              </div>

              <Link
                href="/downloads"
                className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-[#F7E3A8] to-[#C5A15B] px-8 py-4 text-sm font-extrabold text-[#2A050F] shadow-xl shadow-black/30 transition-all hover:-translate-y-0.5 hover:shadow-2xl"
              >
                <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                <span>Go to Downloads &amp; Letters</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-[#E6C677] to-transparent" />
          </div>
        </div>
      </section>
    </>
  );
}