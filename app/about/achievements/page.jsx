import Link from "next/link";
import {
  Award,
  Trophy,
  Star,
  Medal,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Home,
  ChevronRight,
  Crown,
  Users,
  TrendingUp,
  CalendarDays,
} from "lucide-react";
import { getPageSeo } from "@/lib/seo/pageMetadata";

export const metadata = getPageSeo("/about/achievements");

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

/* ───────── UNIQUE 1: Hall of Fame Trophy (hero) ───────── */

function HallOfFameTrophy({ years }) {
  const size = 420;
  const c = size / 2;
  const r = 165;
  const confetti = [
    { l: "8%", t: "18%", d: "0s" },
    { l: "88%", t: "14%", d: "0.8s" },
    { l: "14%", t: "78%", d: "1.4s" },
    { l: "90%", t: "72%", d: "0.4s" },
    { l: "50%", t: "2%", d: "1.1s" },
    { l: "52%", t: "96%", d: "1.8s" },
  ];

  return (
    <div className="relative mx-auto" style={{ width: size, height: size }}>
      <div className="absolute inset-10 rounded-full bg-[#E6C677]/25 blur-3xl" />

      {/* Sunburst rays */}
      <div
        className="spin-ring absolute inset-0 rounded-full"
        style={{
          background:
            "repeating-conic-gradient(from 0deg, rgba(230,198,119,.32) 0deg 5deg, transparent 5deg 15deg)",
          WebkitMaskImage: "radial-gradient(circle, #000 18%, transparent 68%)",
          maskImage: "radial-gradient(circle, #000 18%, transparent 68%)",
          animation: "spinSlow 90s linear infinite",
        }}
      />
      <div
        className="spin-ring absolute inset-4 rounded-full border border-dashed border-[#E6C677]/40"
        style={{ animation: "spinRev 60s linear infinite" }}
      />
      <div className="absolute inset-[70px] rounded-full border border-[#E6C677]/25" />

      {/* Orbiting year medals */}
      <div className="spin-ring absolute inset-0" style={{ animation: "spinSlow 50s linear infinite" }}>
        {years.map((y, i) => {
          const a = (i / years.length) * Math.PI * 2 - Math.PI / 2;
          return (
            <div
              key={`${y}-${i}`}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: c + Math.cos(a) * r, top: c + Math.sin(a) * r }}
            >
              <div className="spin-ring" style={{ animation: "spinRev 50s linear infinite" }}>
                <div className="flex h-14 w-14 flex-col items-center justify-center rounded-full bg-gradient-to-br from-[#F7E3A8] via-[#E6C677] to-[#B8892F] p-[3px] shadow-xl shadow-black/40">
                  <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-gradient-to-br from-[#2A050F] to-[#A30D2D] text-[#F7E3A8]">
                    <Medal className="h-3 w-3" />
                    <span className="font-serif text-[11px] font-black leading-none">{y}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Trophy */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <span className="pulse-ring absolute inset-0 rounded-full bg-[#E6C677]/40" />
        <div className="relative flex h-36 w-36 items-center justify-center rounded-full bg-gradient-to-br from-[#F7E3A8] via-[#C5A15B] to-[#8C6A22] p-[5px] shadow-[0_30px_70px_-10px_rgba(0,0,0,0.65)]">
          <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-[#5E0A1F] via-[#3A0714] to-[#2A050F] ring-1 ring-white/10">
            <Trophy className="h-16 w-16 text-[#F7E3A8] drop-shadow-[0_0_18px_rgba(230,198,119,0.8)]" />
            <span className="holo absolute inset-0" />
          </div>
        </div>
        <Crown className="absolute -top-6 left-1/2 h-8 w-8 -translate-x-1/2 text-[#F7E3A8] drop-shadow" />
      </div>

      {/* Twinkling stars */}
      {confetti.map((s, i) => (
        <Star
          key={i}
          className="twinkle absolute h-4 w-4 fill-[#E6C677] text-[#E6C677]"
          style={{ left: s.l, top: s.t, animationDelay: s.d }}
        />
      ))}
    </div>
  );
}

/* ───────── UNIQUE 2: Ribbon Medal ───────── */

function RibbonMedal({ year }) {
  return (
    <div className="relative h-[84px] w-16">
      <span className="pulse-ring absolute left-0 top-0 h-16 w-16 rounded-full bg-[#C5A15B]/60" />
      {/* ribbon tails */}
      <div
        className="absolute left-[6px] top-10 h-11 w-[22px] -rotate-[8deg] bg-gradient-to-b from-[#A30D2D] to-[#5E0A1F]"
        style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 78%, 0 100%)" }}
      />
      <div
        className="absolute right-[6px] top-10 h-11 w-[22px] rotate-[8deg] bg-gradient-to-b from-[#C5143A] to-[#720D27]"
        style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 78%, 0 100%)" }}
      />
      {/* medal */}
      <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#F7E3A8] via-[#C5A15B] to-[#8C6A22] p-[3px] shadow-[0_14px_28px_-6px_rgba(138,100,20,0.7)] ring-4 ring-[#FFFCF7]">
        <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-gradient-to-br from-[#A30D2D] to-[#2A050F] text-[#F7E3A8]">
          <Trophy className="h-4 w-4" />
          <span className="mt-0.5 font-serif text-[11px] font-black leading-none">{year}</span>
        </div>
      </div>
    </div>
  );
}

/* ───────── Cards ───────── */

function FeaturedAchievement({ item }) {
  return (
    <div className="relative">
      <div className="absolute -inset-3 rounded-[2.5rem] bg-gradient-to-br from-[#C5A15B]/30 via-transparent to-[#A30D2D]/20 blur-xl" />
      <div className="relative overflow-hidden rounded-[2rem] p-[3px] shadow-[0_40px_90px_-30px_rgba(163,13,45,0.6)]">
        <div className="conic-spin absolute -inset-[100%]" />
        <div className="relative overflow-hidden rounded-[calc(2rem-3px)] bg-gradient-to-br from-[#50071A] via-[#A30D2D] to-[#2A050F] p-8 text-white sm:p-14">
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
          <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#C5A15B]/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-[#E6C677]/15 blur-3xl" />
          <span className="pointer-events-none absolute -bottom-10 right-4 font-serif text-[11rem] font-black leading-none text-[#E6C677]/[0.08] sm:text-[15rem]">
            {item.year}
          </span>
          <Trophy className="pointer-events-none absolute -left-6 -top-6 h-48 w-48 rotate-12 text-[#E6C677]/10" />

          <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
            <div className="flex justify-center lg:col-span-3">
              <div className="relative flex h-40 w-40 items-center justify-center">
                <div className="halo absolute inset-0 rounded-full bg-[#E6C677]/35 blur-2xl" />
                <div
                  className="spin-ring absolute inset-0 rounded-full border border-dashed border-[#E6C677]/60"
                  style={{ animation: "spinSlow 40s linear infinite" }}
                />
                <div className="relative flex h-28 w-28 flex-col items-center justify-center rounded-full bg-gradient-to-br from-[#F7E3A8] via-[#E6C677] to-[#B8892F] text-[#2A050F] shadow-2xl shadow-black/40 ring-4 ring-white/10">
                  <Trophy className="h-10 w-10" />
                  <span className="mt-0.5 font-serif text-sm font-black">{item.year}</span>
                </div>
              </div>
            </div>

            <div className="space-y-5 text-center lg:col-span-9 lg:text-left">
              <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F7E3A8] to-[#C5A15B] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#2A050F] shadow-lg">
                <Crown className="h-4 w-4 text-[#720D27]" />
                Landmark Honor · {item.year}
              </span>
              <h3 className="font-serif text-2xl font-black leading-snug tracking-tight text-white sm:text-4xl">
                {item.title}
              </h3>
              <div className="flex items-center justify-center gap-3 lg:justify-start">
                <span className="h-px w-20 bg-gradient-to-r from-[#E6C677] to-transparent" />
                <Sparkles className="h-4 w-4 text-[#E6C677]" />
              </div>
              <p className="max-w-3xl text-sm leading-relaxed text-white/85 sm:text-base">{item.body}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TimelineCard({ item, idx }) {
  return (
    <div className="shine-card group relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#F7E3A8] via-[#C5A15B]/30 to-[#E6C677] p-[1.5px] shadow-[0_18px_45px_-20px_rgba(18,57,91,0.3)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_35px_65px_-20px_rgba(163,13,45,0.35)]">
      <div className="relative overflow-hidden rounded-[calc(1.5rem-1.5px)] bg-gradient-to-br from-white via-[#FFFCF7] to-[#F7F0E0] p-6 sm:p-8">
        <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[#C5A15B]/15 transition-transform duration-500 group-hover:scale-150" />
        <div className="pointer-events-none absolute -left-12 bottom-0 h-40 w-40 rounded-full bg-[#1D5B79]/10 blur-3xl" />
        <DotGrid className="right-4 top-4 h-12 w-20 opacity-60" />
        <span className="pointer-events-none absolute -bottom-6 right-3 font-serif text-[7rem] font-black leading-none text-[#A30D2D]/[0.06]">
          {item.year}
        </span>
        <div className="shine-bar pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/70 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-[#C5A15B] via-[#F7E3A8] to-[#C5A15B]" />

        <div className="relative space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#12395B] to-[#2B7A92] text-white shadow-md ring-2 ring-[#E6C677]/50">
                <Award className="h-4 w-4 transition-transform duration-500 group-hover:rotate-[360deg]" />
              </span>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#A30D2D]">
                Honor 0{idx + 2} · {item.year}
              </span>
            </div>
            <Sparkles className="h-4 w-4 text-[#C5A15B] transition-transform duration-500 group-hover:rotate-180" />
          </div>
          <div className="h-px w-full bg-gradient-to-r from-[#C5A15B]/60 via-[#C5A15B]/30 to-transparent" />
          <h3 className="font-serif text-lg font-bold leading-snug text-[#0F2C4C] transition-colors duration-300 group-hover:text-[#A30D2D] sm:text-xl">
            {item.title}
          </h3>
          <p className="text-sm leading-relaxed text-[#6B665F]">{item.body}</p>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#C5A15B]/40 bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#8C6A22]">
            <CheckCircle2 className="h-3 w-3" /> Recognized Milestone
          </div>
        </div>
      </div>
    </div>
  );
}

/* ───────── Page ───────── */

export default function AchievementsPage() {
  const achievementsList = [
    {
      year: "2026",
      title: "Record Landmark Placement CTC: ₹46.71 LPA",
      body: "Recognized as the premier technical institution in the Mahakoshal region for high-package tech recruitment offers including international cloud engineering roles.",
    },
    {
      year: "2025",
      title: "Best Cultural Engagement Award — Grand Global Garba",
      body: "Honored by regional socio-cultural authorities for organizing central India's largest, safest, and most disciplined college cultural gathering drawing over 10,000 participants.",
    },
    {
      year: "2024",
      title: "1 MP Armored Squadron NCC Championship Trophy",
      body: "The Senior Division NCC unit of Baderia Global lifted the overall best drill and firing squad championship trophy at the Combined Annual Training Camp.",
    },
    {
      year: "2023",
      title: "Top Institutional Placement Conversion in Mahakoshal",
      body: "Acknowledged by corporate staffing platforms for logging 1,200+ offer letters across 250+ top MNCs and Fortune 500 recruitment panels.",
    },
    {
      year: String(new Date().getFullYear()),
      title: `${new Date().getFullYear() - 2009}+ Years of Educational Excellence`,
      body: "Celebrating years of quality professional education, research publications, and graduating successful alumni across the globe.",
    },
  ];

  const years = achievementsList.map((a) => a.year);
  const [featured, ...rest] = achievementsList;

  const stats = [
    { value: `${achievementsList.length}`, label: "Landmark Honors", Icon: Trophy },
    { value: "₹46.71 LPA", label: "Highest CTC", Icon: TrendingUp },
    { value: "10,000+", label: "Alumni Worldwide", Icon: Users },
  ];

  return (
    <>
      <style>{`
        @keyframes floaty { 0%,100% { transform: translateY(0) rotate(var(--r,0deg)); } 50% { transform: translateY(-10px) rotate(var(--r,0deg)); } }
        @keyframes spinSlow { to { transform: rotate(360deg); } }
        @keyframes spinRev { to { transform: rotate(-360deg); } }
        @keyframes riseIn { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulseRing { 0% { transform: scale(1); opacity: .6; } 100% { transform: scale(1.7); opacity: 0; } }
        @keyframes shine { from { transform: translateX(-120%) skewX(-20deg); } to { transform: translateX(450%) skewX(-20deg); } }
        @keyframes mqLeft { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes twinkle { 0%,100% { transform: scale(.6) rotate(0deg); opacity: .3; } 50% { transform: scale(1.3) rotate(45deg); opacity: 1; } }
        @keyframes halo { 0%,100% { transform: scale(1); opacity: .55; } 50% { transform: scale(1.18); opacity: .95; } }
        @keyframes holo { 0% { background-position: 0% 50%; } 100% { background-position: 200% 50%; } }
        @keyframes flow { from { background-position: 0 0; } to { background-position: 0 40px; } }
        .rise { animation: riseIn .8s ease both; }
        .pulse-ring { animation: pulseRing 2.8s ease-out infinite; }
        .twinkle { animation: twinkle 3s ease-in-out infinite; }
        .halo { animation: halo 5s ease-in-out infinite; }
        .holo { background: linear-gradient(115deg, transparent 20%, rgba(255,255,255,.35) 38%, rgba(230,198,119,.3) 50%, rgba(255,255,255,.35) 62%, transparent 80%); background-size: 200% 100%; animation: holo 3.5s linear infinite; mix-blend-mode: overlay; }
        .conic-spin { animation: spinSlow 7s linear infinite; background: conic-gradient(from 0deg, #E6C677, transparent 25%, #A30D2D 50%, transparent 75%, #E6C677); }
        .flow-line { background-image: linear-gradient(to bottom, #C5A15B 50%, transparent 50%); background-size: 2px 14px; animation: flow 1.6s linear infinite; }
        .shine-card:hover .shine-bar { animation: shine 1.3s ease; }
        [data-marquee]:hover { animation-play-state: paused !important; }
        @media (prefers-reduced-motion: reduce) {
          .rise, .spin-ring, .pulse-ring, .twinkle, .halo, .holo, .conic-spin, .flow-line, [data-marquee], .shine-card:hover .shine-bar { animation: none !important; }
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
            <span className="font-semibold text-[#E6C677]">Awards &amp; Achievements</span>
          </nav>

          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="space-y-7 lg:col-span-7">
              <span className="rise inline-flex items-center gap-2 rounded-full border border-[#E6C677]/40 bg-[#E6C677]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#E6C677] backdrop-blur">
                <Sparkles className="h-3.5 w-3.5" />
                Institutional Laurels
              </span>

              <h1
                className="rise font-serif text-4xl font-extrabold leading-[1.1] text-white sm:text-5xl lg:text-6xl"
                style={{ animationDelay: "0.1s" }}
              >
                Awards &amp;{" "}
                <span className="bg-gradient-to-r from-[#F7E3A8] via-[#E6C677] to-[#C5A15B] bg-clip-text italic text-transparent">
                  Milestones
                </span>
              </h1>

              <p
                className="rise max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg"
                style={{ animationDelay: "0.2s" }}
              >
                A chronological journey celebrating academic laurels, state
                university ranks, corporate recruitment awards, and cultural
                benchmarks.
              </p>

              <div className="rise flex flex-wrap items-center gap-4 pt-1" style={{ animationDelay: "0.3s" }}>
                <a
                  href="#honors"
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F7E3A8] to-[#C5A15B] px-7 py-3.5 text-sm font-extrabold text-[#2A050F] shadow-xl shadow-black/30 transition-all hover:-translate-y-0.5 hover:shadow-2xl"
                >
                  Explore Our Honors
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href="#timeline"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur transition-all hover:bg-white/20"
                >
                  <CalendarDays className="h-4 w-4" />
                  Journey Timeline
                </a>
              </div>

              <div className="rise grid max-w-xl grid-cols-1 min-[380px]:grid-cols-3 gap-3 pt-3" style={{ animationDelay: "0.4s" }}>
                {stats.map(({ value, label, Icon }) => (
                  <div key={label} className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md">
                    <Icon className="mb-2 h-4 w-4 text-[#E6C677]" />
                    <div className="font-serif text-xl font-black text-white sm:text-2xl">{value}</div>
                    <div className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-white/65 sm:text-[11px]">
                      {label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative hidden lg:col-span-5 lg:block">
              <HallOfFameTrophy years={years} />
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
                  {[...achievementsList, ...achievementsList].map((a, i) => (
                    <div
                      key={`${copy}-${i}`}
                      className="flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-5 py-2.5 backdrop-blur-md"
                    >
                      <Trophy className="h-3.5 w-3.5 text-[#E6C677]" />
                      <span className="font-serif text-sm font-black text-[#E6C677]">{a.year}</span>
                      <span className="whitespace-nowrap text-sm font-semibold text-white/90">
                        {a.title}
                      </span>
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
              <Eyebrow icon={Medal}>Recognized Excellence</Eyebrow>
            </div>
            <h2 className="font-serif text-3xl font-semibold leading-tight text-[#12395B] sm:text-5xl">
              A Legacy Forged Through{" "}
              <span className="italic text-[#B08A3E]">Merit, Hard Work &amp; Innovation</span>
            </h2>
            <p className="text-sm leading-relaxed text-[#6B665F] sm:text-base">
              From our campus in Jabalpur to global tech headquarters in Silicon Valley, Bengaluru, and Hyderabad, Baderia Global students and faculty have continuously set new standards of achievement.
            </p>
            <div className="flex items-center justify-center gap-3">
              <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#C5A15B]" />
              <Sparkles className="h-4 w-4 text-[#C5A15B]" />
              <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#C5A15B]" />
            </div>
          </div>

          {/* Featured (latest) honor */}
          <div id="honors" className="scroll-mt-6">
            <FeaturedAchievement item={featured} />
          </div>

          {/* ───── UNIQUE 2: Ribbon-Medal Timeline ───── */}
          <div id="timeline" className="scroll-mt-6">
            <div className="relative">
              <div className="flow-line absolute bottom-0 left-8 top-0 w-[2px] -translate-x-1/2 lg:left-1/2" />

              <ol className="space-y-12">
                {rest.map((item, idx) => (
                  <li key={idx} className="relative lg:grid lg:grid-cols-2">
                    <div className="absolute left-8 top-6 z-20 -translate-x-1/2 lg:left-1/2">
                      <RibbonMedal year={item.year} />
                    </div>

                    <div
                      className={`pl-20 min-[420px]:pl-24 lg:pl-0 ${
                        idx % 2 === 0 ? "lg:pr-20" : "lg:col-start-2 lg:pl-20"
                      }`}
                    >
                      <TimelineCard item={item} idx={idx} />
                    </div>
                  </li>
                ))}
              </ol>

              {/* Timeline end cap */}
              <div className="relative mt-4 flex justify-center">
                <div className="absolute left-8 top-0 -translate-x-1/2 lg:left-1/2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#F7E3A8] to-[#B8892F] text-[#2A050F] shadow-lg ring-4 ring-[#FFFCF7]">
                    <Star className="h-4 w-4 fill-current" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}