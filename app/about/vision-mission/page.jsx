import Link from "next/link";
import {
  Eye,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Compass,
  Camera,
  Home,
  ChevronRight,
  ArrowRight,
  Quote,
  Target,
  Gem,
  Award,
} from "lucide-react";
import { getCollegeData } from "@/services/contentService";
import { getPageSeo } from "@/lib/seo/pageMetadata";

export const metadata = getPageSeo("/about/vision-mission");

/* ───────── Decorative building blocks ───────── */

function Eyebrow({ children, light = false, icon: Icon }) {
  return (
    <div className="flex items-center gap-3">
      <span className={`h-px w-10 ${light ? "bg-[#E6C677]" : "bg-[#C5A15B]"}`} />
      <span
        className={`flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.22em] ${
          light ? "text-[#E6C677]" : "text-[#B08A3E]"
        }`}
      >
        {Icon && <Icon className="h-4 w-4" />}
        {children}
      </span>
      <span className={`h-px w-10 ${light ? "bg-[#E6C677]" : "bg-[#C5A15B]"}`} />
    </div>
  );
}

function VisionCompass() {
  const ticks = Array.from({ length: 60 });
  return (
    <div className="relative mx-auto h-[360px] w-[360px]">
      <div className="absolute inset-10 rounded-full bg-[#E6C677]/25 blur-3xl" />

      {/* Outer rotating dial */}
      <svg
        viewBox="0 0 360 360"
        className="spin-ring absolute inset-0 h-full w-full"
        style={{ animation: "spinSlow 80s linear infinite" }}
      >
        <circle cx="180" cy="180" r="172" fill="none" stroke="#E6C677" strokeOpacity="0.5" strokeWidth="1" strokeDasharray="3 7" />
        {ticks.map((_, i) => (
          <line
            key={i}
            x1="180"
            y1="10"
            x2="180"
            y2={i % 5 === 0 ? 26 : 18}
            stroke="#E6C677"
            strokeOpacity={i % 5 === 0 ? 0.95 : 0.45}
            strokeWidth={i % 5 === 0 ? 2 : 1}
            transform={`rotate(${i * 6} 180 180)`}
          />
        ))}
      </svg>

      {/* Counter-rotating inner ring */}
      <svg
        viewBox="0 0 360 360"
        className="spin-ring absolute inset-0 h-full w-full"
        style={{ animation: "spinRev 55s linear infinite" }}
      >
        <circle cx="180" cy="180" r="128" fill="none" stroke="#E6C677" strokeOpacity="0.35" strokeWidth="1" />
        <circle cx="180" cy="180" r="100" fill="none" stroke="#fff" strokeOpacity="0.15" strokeWidth="1" strokeDasharray="2 6" />
        {[0, 90, 180, 270].map((a) => (
          <path
            key={a}
            d="M180 40 L186 56 L180 72 L174 56 Z"
            fill="#E6C677"
            transform={`rotate(${a} 180 180)`}
          />
        ))}
      </svg>

      {/* Needle */}
      <svg
        viewBox="0 0 360 360"
        className="spin-ring absolute inset-0 h-full w-full"
        style={{ animation: "needle 9s ease-in-out infinite" }}
      >
        <path d="M180 62 L192 180 L180 198 L168 180 Z" fill="url(#needleGold)" />
        <path d="M180 298 L192 180 L180 198 L168 180 Z" fill="#fff" fillOpacity="0.25" />
        <defs>
          <linearGradient id="needleGold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F7E3A8" />
            <stop offset="100%" stopColor="#C5A15B" />
          </linearGradient>
        </defs>
      </svg>

      {/* Center emblem */}
      <div className="absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-3xl border border-[#E6C677]/60 bg-gradient-to-br from-[#F7E3A8] to-[#C5A15B] text-[#2A050F] shadow-2xl shadow-black/50">
        <Eye className="h-11 w-11" />
      </div>

      {/* Floating labels */}
      {[
        { Icon: Eye, label: "Vision", cls: "left-[-10px] top-14", r: "-4deg", d: "6s" },
        { Icon: Compass, label: "Mission", cls: "right-[-14px] top-40", r: "3deg", d: "7s" },
        { Icon: ShieldCheck, label: "Quality", cls: "bottom-6 left-6", r: "-2deg", d: "5.5s" },
      ].map(({ Icon, label, cls, r, d }) => (
        <div
          key={label}
          className={`float-card absolute ${cls} flex items-center gap-2.5 rounded-2xl border border-white/25 bg-white/15 px-4 py-2.5 shadow-2xl backdrop-blur-xl`}
          style={{ "--r": r, animation: `floaty ${d} ease-in-out infinite` }}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#E6C677]/25 text-[#E6C677]">
            <Icon className="h-4 w-4" />
          </span>
          <span className="text-xs font-bold tracking-wide text-white">{label}</span>
        </div>
      ))}
    </div>
  );
}

function QualitySeal() {
  return (
    <div className="relative mx-auto h-44 w-44 shrink-0 sm:h-52 sm:w-52">
      <div className="absolute inset-3 rounded-full bg-[#E6C677]/30 blur-2xl" />
      <svg
        viewBox="0 0 200 200"
        className="spin-ring absolute inset-0 h-full w-full"
        style={{ animation: "spinSlow 28s linear infinite" }}
      >
        <defs>
          <path id="sealCircle" d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0" />
          <linearGradient id="sealRing" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F7E3A8" />
            <stop offset="100%" stopColor="#B8892F" />
          </linearGradient>
        </defs>
        <circle cx="100" cy="100" r="96" fill="none" stroke="url(#sealRing)" strokeWidth="2" />
        <circle cx="100" cy="100" r="58" fill="none" stroke="url(#sealRing)" strokeWidth="1" strokeDasharray="2 4" />
        <text fill="#8C6A22" fontSize="12.5" fontWeight="800" letterSpacing="4.2" fontFamily="serif">
          <textPath href="#sealCircle">QUALITY ✦ EXCELLENCE ✦ INTEGRITY ✦ TRUST ✦</textPath>
        </text>
      </svg>
      <div className="absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-br from-[#A30D2D] via-[#5E0A1F] to-[#2A050F] shadow-[0_18px_40px_-10px_rgba(94,10,31,0.7)] ring-4 ring-[#E6C677]/70">
        <ShieldCheck className="h-10 w-10 text-[#F7E3A8]" />
      </div>
    </div>
  );
}

const hexClip = "polygon(50% 0%, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%)";

/* ───────── Page ───────── */

export default async function VisionMissionPage() {
  const collegeData = await getCollegeData();
  const stats = [
    { value: `${collegeData.mission.length}`, label: "Mission Pillars", Icon: Target },
    { value: `${collegeData.coreValues.length}`, label: "Core Values", Icon: Gem },
    { value: `${collegeData.qualityPolicy.standards.length}`, label: "Quality Standards", Icon: Award },
  ];

  const tickerItems = collegeData.coreValues.map((v) => v.title);

  return (
    <>
      <style>{`
        @keyframes floaty { 0%,100% { transform: translateY(0) rotate(var(--r,0deg)); } 50% { transform: translateY(-12px) rotate(var(--r,0deg)); } }
        @keyframes spinSlow { to { transform: rotate(360deg); } }
        @keyframes spinRev { to { transform: rotate(-360deg); } }
        @keyframes needle { 0%,100% { transform: rotate(-25deg); } 50% { transform: rotate(35deg); } }
        @keyframes riseIn { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulseRing { 0% { transform: scale(1); opacity: .7; } 100% { transform: scale(1.9); opacity: 0; } }
        @keyframes mqLeft { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes shine { from { transform: translateX(-120%) skewX(-20deg); } to { transform: translateX(450%) skewX(-20deg); } }
        @keyframes flow { from { background-position: 0 0; } to { background-position: 0 40px; } }
        .rise { animation: riseIn .8s ease both; }
        .conic-spin { animation: spinSlow 7s linear infinite; background: conic-gradient(from 0deg, #E6C677, transparent 25%, #A30D2D 50%, transparent 75%, #E6C677); }
        .pulse-ring { animation: pulseRing 2.6s ease-out infinite; }
        .shine-card:hover .shine-bar { animation: shine 1.3s ease; }
        .flow-line { background-image: linear-gradient(to bottom, #C5A15B 50%, transparent 50%); background-size: 2px 14px; animation: flow 1.6s linear infinite; }
        [data-marquee]:hover { animation-play-state: paused !important; }
        @media (prefers-reduced-motion: reduce) {
          .rise, .spin-ring, .float-card, .conic-spin, .pulse-ring, .flow-line, [data-marquee], .shine-card:hover .shine-bar { animation: none !important; }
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
            <span className="font-semibold text-[#E6C677]">Vision &amp; Mission</span>
          </nav>

          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="space-y-7 lg:col-span-7">
              <span className="rise inline-flex items-center gap-2 rounded-full border border-[#E6C677]/40 bg-[#E6C677]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#E6C677] backdrop-blur">
                <Sparkles className="h-3.5 w-3.5" />
                Institutional Ideology
              </span>

              <h1
                className="rise font-serif text-4xl font-extrabold leading-[1.1] text-white sm:text-5xl lg:text-6xl"
                style={{ animationDelay: "0.1s" }}
              >
                Vision, Mission &amp;{" "}
                <span className="bg-gradient-to-r from-[#F7E3A8] via-[#E6C677] to-[#C5A15B] bg-clip-text italic text-transparent">
                  Core Philosophy
                </span>
              </h1>

              <p
                className="rise max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg"
                style={{ animationDelay: "0.2s" }}
              >
                The enduring principles guiding academic distinction,
                multidisciplinary innovation, and social responsibility at
                Baderia Global.
              </p>

              <div className="rise flex flex-wrap items-center gap-4 pt-1" style={{ animationDelay: "0.3s" }}>
                <a
                  href="#vision"
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F7E3A8] to-[#C5A15B] px-7 py-3.5 text-sm font-extrabold text-[#2A050F] shadow-xl shadow-black/30 transition-all hover:-translate-y-0.5 hover:shadow-2xl"
                >
                  Discover Our Vision
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href="#mission"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur transition-all hover:bg-white/20"
                >
                  Mission Commitments
                </a>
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
              <VisionCompass />
            </div>
          </div>

          {/* Core values ticker */}
          <div
            className="mt-12 overflow-hidden border-t border-white/10 pt-6"
            style={{
              WebkitMaskImage: "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
              maskImage: "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
            }}
          >
            <div
              data-marquee
              className="flex w-max"
              style={{ animation: "mqLeft 40s linear infinite" }}
            >
              {[0, 1].map((copy) => (
                <div key={copy} className="flex shrink-0 gap-3 pr-3" aria-hidden={copy === 1}>
                  {[...tickerItems, ...tickerItems].map((t, i) => (
                    <div
                      key={`${copy}-${i}`}
                      className="flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-5 py-2.5 backdrop-blur-md"
                    >
                      <Sparkles className="h-3.5 w-3.5 text-[#E6C677]" />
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

        <div className="relative mx-auto max-w-7xl space-y-28 px-4 sm:px-6 lg:px-8">
          {/* ───── Vision Hero Box (rotating conic border) ───── */}
          <div id="vision" className="relative scroll-mt-6">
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
                <Quote className="pointer-events-none absolute -left-4 -top-4 h-44 w-44 rotate-12 text-[#E6C677]/10" />
                <Eye className="pointer-events-none absolute -bottom-10 -right-6 h-72 w-72 text-[#E6C677]/[0.07]" />

                <div className="relative z-10 max-w-4xl space-y-6">
                  <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F7E3A8] to-[#C5A15B] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#2A050F] shadow-lg">
                    <Eye className="h-4 w-4 text-[#720D27]" />
                    Institutional Vision
                  </div>
                  <h2 className="font-serif text-2xl font-black leading-snug tracking-tight text-white sm:text-4xl">
                    “{collegeData.vision}”
                  </h2>
                  <div className="flex items-center gap-3">
                    <span className="h-px w-16 bg-gradient-to-r from-[#E6C677] to-transparent" />
                    <Sparkles className="h-4 w-4 text-[#E6C677]" />
                  </div>
                  <p className="max-w-3xl text-sm font-normal leading-relaxed text-white/85 sm:text-base">
                    {collegeData.visionSubtext}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* ───── Mission Constellation Path ───── */}
          <div id="mission" className="scroll-mt-6 space-y-14">
            <div className="mx-auto max-w-2xl space-y-4 text-center">
              <div className="flex justify-center">
                <Eyebrow icon={Compass}>Strategic Roadmaps</Eyebrow>
              </div>
              <h3 className="font-serif text-3xl font-semibold leading-tight text-[#12395B] sm:text-5xl">
                Our 4 <span className="italic text-[#B08A3E]">Mission Commitments</span>
              </h3>
            </div>

            <div className="relative">
              {/* Center path */}
              <div className="flow-line absolute bottom-0 left-6 top-0 w-[2px] -translate-x-1/2 lg:left-1/2" />

              <ol className="space-y-10">
                {collegeData.mission.map((item, idx) => (
                  <li key={idx} className="relative lg:grid lg:grid-cols-2">
                    {/* Medallion */}
                    <div className="absolute left-6 top-8 z-20 -translate-x-1/2 lg:left-1/2">
                      <span className="pulse-ring absolute inset-0 rounded-full bg-[#C5A15B]/60" />
                      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#A30D2D] to-[#2A050F] font-serif text-sm font-black text-[#F7E3A8] shadow-[0_12px_28px_-6px_rgba(163,13,45,0.7)] ring-4 ring-[#FFFCF7] outline outline-2 outline-[#C5A15B]">
                        0{idx + 1}
                      </span>
                    </div>

                    <div
                      className={`pl-16 lg:pl-0 ${
                        idx % 2 === 0 ? "lg:pr-16" : "lg:col-start-2 lg:pl-16"
                      }`}
                    >
                      <div className="shine-card group relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#F7E3A8] via-[#C5A15B]/30 to-[#E6C677] p-[1.5px] shadow-[0_18px_45px_-20px_rgba(18,57,91,0.3)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_35px_65px_-20px_rgba(163,13,45,0.35)]">
                        <div className="relative overflow-hidden rounded-[calc(1.5rem-1.5px)] bg-gradient-to-br from-white via-[#FFFCF7] to-[#F7F0E0] p-6 sm:p-8">
                          <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[#C5A15B]/15 transition-transform duration-500 group-hover:scale-150" />
                          <span className="pointer-events-none absolute -bottom-6 right-3 font-serif text-[7rem] font-black leading-none text-[#A30D2D]/[0.05]">
                            0{idx + 1}
                          </span>
                          <div className="shine-bar pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/70 to-transparent" />
                          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-[#C5A15B] via-[#F7E3A8] to-[#C5A15B]" />

                          <div className="relative space-y-4">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#A30D2D] to-[#5E0A1F] text-xs font-bold text-white shadow-md">
                                  0{idx + 1}
                                </span>
                                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#A30D2D]">
                                  Mission Pillar {idx + 1}
                                </span>
                              </div>
                              <Sparkles className="h-4 w-4 text-[#C5A15B] transition-transform duration-500 group-hover:rotate-180" />
                            </div>
                            <div className="h-px w-full bg-gradient-to-r from-[#C5A15B]/60 via-[#C5A15B]/30 to-transparent" />
                            <p className="text-sm font-medium leading-relaxed text-[#242126] sm:text-[15px]">
                              {item}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* ───── Core Values (hexagon badges) ───── */}
          <div className="space-y-14">
            <div className="mx-auto max-w-2xl space-y-4 text-center">
              <div className="flex justify-center">
                <Eyebrow>Ethical Bedrock</Eyebrow>
              </div>
              <h3 className="font-serif text-3xl font-semibold leading-tight text-[#12395B] sm:text-5xl">
                Institutional <span className="italic text-[#B08A3E]">Core Values</span>
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-x-6 gap-y-14 pt-6 sm:grid-cols-2 lg:grid-cols-4">
              {collegeData.coreValues.map((val, idx) => (
                <div
                  key={idx}
                  className="shine-card group relative rounded-3xl bg-gradient-to-br from-[#F7E3A8] via-[#C5A15B]/30 to-[#E6C677] p-[1.5px] shadow-[0_18px_45px_-22px_rgba(18,57,91,0.3)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_35px_65px_-20px_rgba(163,13,45,0.4)]"
                >
                  <div className="relative h-full overflow-hidden rounded-[calc(1.5rem-1.5px)] bg-gradient-to-b from-white via-[#FFFCF7] to-[#F7F0E0] px-6 pb-7 pt-14 text-center">
                    <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#C5A15B]/15 transition-transform duration-500 group-hover:scale-150" />
                    <span className="pointer-events-none absolute bottom-1 right-3 font-serif text-6xl font-black text-[#C5A15B]/10">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div className="shine-bar pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/70 to-transparent" />

                    {/* Hexagon icon badge (overlapping) */}
                    <div className="absolute -top-10 left-1/2 -translate-x-1/2">
                      <div
                        className="relative flex h-20 w-[72px] items-center justify-center bg-gradient-to-br from-[#F7E3A8] via-[#C5A15B] to-[#8C6A22] shadow-xl transition-transform duration-500 group-hover:rotate-[360deg]"
                        style={{ clipPath: hexClip }}
                      >
                        <div
                          className="flex h-[72px] w-16 items-center justify-center bg-gradient-to-br from-[#A30D2D] to-[#2A050F] text-[#F7E3A8]"
                          style={{ clipPath: hexClip }}
                        >
                          <CheckCircle2 className="h-6 w-6" />
                        </div>
                      </div>
                    </div>

                    <h4 className="relative mt-2 font-serif text-lg font-bold text-[#12395B] transition-colors group-hover:text-[#A30D2D]">
                      {val.title}
                    </h4>
                    <div className="mx-auto my-3 h-px w-12 bg-gradient-to-r from-transparent via-[#C5A15B] to-transparent" />
                    <p className="relative text-xs leading-relaxed text-[#77727A] sm:text-[13px]">
                      {val.desc}
                    </p>
                    <div className="pointer-events-none absolute inset-x-6 bottom-0 h-1 rounded-t-full bg-gradient-to-r from-transparent via-[#C5A15B] to-transparent" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ───── Quality Policy (rotating seal) ───── */}
          <div className="relative overflow-hidden rounded-[2rem] border border-[#C5A15B]/40 bg-gradient-to-br from-white via-[#FFFCF7] to-[#F7F0E0] p-8 shadow-[0_30px_70px_-30px_rgba(18,57,91,0.35)] sm:p-12">
            <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-[#C5A15B]/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 right-10 h-64 w-64 rounded-full bg-[#A30D2D]/10 blur-3xl" />
            <ShieldCheck className="pointer-events-none absolute -bottom-12 -right-8 h-72 w-72 text-[#12395B]/[0.04]" />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#C5A15B] to-transparent" />

            <div className="relative flex flex-col items-center gap-10 lg:flex-row lg:gap-14">
              <QualitySeal />
              <div className="flex-1 space-y-5 text-center lg:text-left">
                <h4 className="flex items-center justify-center gap-2.5 font-serif text-2xl font-bold text-[#12395B] sm:text-3xl lg:justify-start">
                  <ShieldCheck className="h-6 w-6 text-[#A30D2D]" />
                  {collegeData.qualityPolicy.title}
                </h4>
                <div className="mx-auto h-px w-24 bg-gradient-to-r from-[#C5A15B] to-transparent lg:mx-0" />
                <p className="text-sm leading-relaxed text-[#6B665F] sm:text-base">
                  {collegeData.qualityPolicy.description}
                </p>
                <div className="flex flex-wrap justify-center gap-2.5 pt-1 lg:justify-start">
                  {collegeData.qualityPolicy.standards.map((std, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-2 rounded-full border border-[#C5A15B]/50 bg-white px-4 py-1.5 text-[11px] font-bold text-[#12395B] shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#A30D2D]/50 hover:text-[#A30D2D] hover:shadow-md"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#B08A3E]" />
                      {std}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ───── Campus & Ideology Photo Showcase (arch frames) ───── */}
          <div className="space-y-14">
            <div className="mx-auto max-w-2xl space-y-4 text-center">
              <div className="flex justify-center">
                <Eyebrow icon={Camera}>Campus Moments</Eyebrow>
              </div>
              <h3 className="font-serif text-3xl font-semibold leading-tight text-[#12395B] sm:text-5xl">
                Our Philosophy <span className="italic text-[#B08A3E]">in Action</span>
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-8 pb-8 md:grid-cols-3">
              {collegeData.visionGallery.map((photo, idx) => (
                <div
                  key={idx}
                  className={`group relative ${idx % 2 === 1 ? "md:mt-12" : ""}`}
                >
                  <div className="absolute -inset-2 rounded-t-[999px] rounded-b-[2rem] bg-gradient-to-b from-[#C5A15B]/30 to-transparent opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="relative rounded-t-[999px] rounded-b-[2rem] bg-gradient-to-b from-[#F7E3A8] via-[#C5A15B] to-[#8C6A22] p-[4px] shadow-[0_30px_60px_-25px_rgba(0,0,0,0.5)] transition-all duration-500 group-hover:-translate-y-2">
                    <div className="relative aspect-[3/4] overflow-hidden rounded-t-[999px] rounded-b-[calc(2rem-4px)] bg-gray-100">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        width={600}
                        height={800}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#2A050F]/90 via-[#2A050F]/20 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 flex flex-col items-center p-6 text-center">
                        <span className="mb-2 w-fit rounded-full bg-gradient-to-r from-[#F7E3A8] to-[#C5A15B] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#2A050F] shadow-md">
                          {photo.tag}
                        </span>
                        <p className="text-sm font-semibold leading-snug text-white">
                          {photo.caption}
                        </p>
                        <span className="mt-3 h-px w-12 bg-gradient-to-r from-transparent via-[#E6C677] to-transparent" />
                      </div>
                    </div>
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