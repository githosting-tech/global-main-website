import PageHeader from "@/components/common/PageHeader";
import Link from "next/link";
import {
  Flame,
  Sparkles,
  Trophy,
  Users,
  Calendar,
  ArrowRight,
  Award,
  ShieldCheck,
  Heart,
  Music,
  Crown,
  Ticket,
  Star,
} from "lucide-react";
import { getEvents } from "@/services/contentService";
import { getPageSeo } from "@/lib/seo/pageMetadata";

export const metadata = getPageSeo("/events/global-garba");

const hexClip = "polygon(50% 0%, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%)";

const contestIcons = [Crown, Award, Users, Heart];

const badgeHighlights = [
  { text: "10,000+ Footfall Record", Icon: Users },
  { text: "Live Celebrity Singers & Orchestra", Icon: Music },
  { text: "Over ₹2 Lakhs in Cash Prizes", Icon: Trophy },
  { text: "Strict Discipline & Family Security", Icon: ShieldCheck },
];

/* ---------- deterministic decorative data (no Math.random => no hydration mismatch) ---------- */
const embers = [
  { l: "6%", s: 5, d: 0, t: 11 },
  { l: "14%", s: 3, d: 2.2, t: 14 },
  { l: "23%", s: 6, d: 4.5, t: 12 },
  { l: "31%", s: 4, d: 1.1, t: 16 },
  { l: "40%", s: 3, d: 6.3, t: 13 },
  { l: "49%", s: 5, d: 3.4, t: 15 },
  { l: "57%", s: 4, d: 0.7, t: 12 },
  { l: "66%", s: 6, d: 5.2, t: 17 },
  { l: "74%", s: 3, d: 2.9, t: 11 },
  { l: "82%", s: 5, d: 7.1, t: 14 },
  { l: "90%", s: 4, d: 1.8, t: 13 },
  { l: "96%", s: 3, d: 4.1, t: 16 },
];

const barcode = [2, 1, 3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 4, 1, 2, 3, 1, 1, 2, 4, 1, 3, 2, 1, 2, 3, 1, 2, 4, 1, 2, 1, 3];

/* ---------- small building blocks ---------- */
function Eyebrow({ children, icon: Icon }) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#C5A15B]" />
      <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.22em] text-[#B08A3E]">
        {Icon && <Icon className="h-4 w-4" />}
        {children}
      </span>
      <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#C5A15B]" />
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

/* Rotating mandala — pure SVG, 16 petals + rings */
function Mandala({ className = "", style }) {
  return (
    <svg viewBox="0 0 200 200" className={className} style={style} fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="mg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F7E3A8" />
          <stop offset="100%" stopColor="#C5A15B" />
        </linearGradient>
      </defs>
      <circle cx="100" cy="100" r="96" stroke="url(#mg)" strokeWidth="0.6" strokeDasharray="2 4" />
      <circle cx="100" cy="100" r="78" stroke="url(#mg)" strokeWidth="0.5" />
      <circle cx="100" cy="100" r="40" stroke="url(#mg)" strokeWidth="0.5" />
      {Array.from({ length: 16 }).map((_, i) => (
        <g key={i} transform={`rotate(${i * 22.5} 100 100)`}>
          <path d="M100 8 C108 30 108 52 100 70 C92 52 92 30 100 8Z" stroke="url(#mg)" strokeWidth="0.7" />
          <circle cx="100" cy="82" r="2" fill="url(#mg)" />
          <path d="M100 120 C104 132 104 142 100 150 C96 142 96 132 100 120Z" stroke="url(#mg)" strokeWidth="0.5" />
        </g>
      ))}
      <circle cx="100" cy="100" r="6" fill="url(#mg)" />
    </svg>
  );
}

/* Floating embers / diya sparks */
function Embers() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {embers.map((e, i) => (
        <span
          key={i}
          className="ember absolute bottom-[-20px] rounded-full bg-[#F7E3A8]"
          style={{
            left: e.l,
            width: e.s,
            height: e.s,
            animationDelay: `${e.d}s`,
            animationDuration: `${e.t}s`,
            boxShadow: "0 0 12px 3px rgba(247,227,168,0.75)",
          }}
        />
      ))}
    </div>
  );
}

/* Hanging torana ornament divider */
function Torana() {
  return (
    <div className="flex flex-col items-center">
      <div className="flex items-start justify-center gap-3">
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} className="swing flex flex-col items-center" style={{ animationDelay: `${i * 0.25}s`, transformOrigin: "top center" }}>
            <span className="h-4 w-px bg-gradient-to-b from-[#C5A15B] to-[#C5A15B]/30" />
            <span
              className="flex h-6 w-5 items-center justify-center bg-gradient-to-br from-[#F7E3A8] via-[#C5A15B] to-[#8C6A22] shadow-md"
              style={{ clipPath: "polygon(50% 0%, 100% 40%, 80% 100%, 20% 100%, 0% 40%)" }}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#A30D2D]" />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* Premium scrolling marquee built from the same badge data */
function Marquee() {
  const row = [...badgeHighlights, ...badgeHighlights, ...badgeHighlights];
  return (
    <div className="relative overflow-hidden border-y border-[#E6C677]/30 bg-gradient-to-r from-[#2A050F] via-[#5E0A1F] to-[#2A050F] py-3.5">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#2A050F] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#2A050F] to-transparent" />
      <div className="marquee flex w-max items-center gap-10">
        {[...row, ...row].map(({ text, Icon }, i) => (
          <div key={i} className="flex items-center gap-3 whitespace-nowrap">
            <Icon className="h-4 w-4 text-[#E6C677]" />
            <span className="text-[11px] font-extrabold uppercase tracking-[0.3em] text-[#F7E3A8]">{text}</span>
            <Star className="h-3 w-3 fill-[#E6C677] text-[#E6C677]" />
          </div>
        ))}
      </div>
    </div>
  );
}

function GarbaStagePass({ garba }) {
  return (
    <div className="tilt-wrap relative mx-auto max-w-md pt-2" style={{ perspective: "1200px" }}>
      {/* Mandala behind pass */}
      <Mandala
        className="spin-ring pointer-events-none absolute left-1/2 top-1/2 h-[135%] w-[135%] -translate-x-1/2 -translate-y-1/2 opacity-50"
        style={{ animation: "spinSlow 80s linear infinite" }}
      />
      <Mandala
        className="spin-ring pointer-events-none absolute left-1/2 top-1/2 h-[105%] w-[105%] -translate-x-1/2 -translate-y-1/2 opacity-30"
        style={{ animation: "spinRev 55s linear infinite" }}
      />
      <div className="absolute -inset-8 rounded-full bg-gradient-to-tr from-[#E6C677]/25 via-[#A30D2D]/30 to-[#F7E3A8]/25 blur-3xl" />

      <Star
        className="twinkle pointer-events-none absolute -right-5 -top-3 z-20 h-7 w-7 fill-[#F7E3A8] text-[#F7E3A8] drop-shadow-[0_0_14px_rgba(247,227,168,0.9)]"
        style={{ animationDelay: "0.4s" }}
      />
      <Sparkles
        className="twinkle pointer-events-none absolute -bottom-4 -left-4 z-20 h-7 w-7 text-[#E6C677] drop-shadow-[0_0_14px_rgba(230,198,119,0.9)]"
        style={{ animationDelay: "1.6s" }}
      />

      {/* Rotating conic gold frame */}
      <div className="ticket-float tilt-card conic-border shine-card relative rounded-[2rem] p-[2.5px] shadow-[0_40px_90px_-15px_rgba(0,0,0,0.8)]">
        <div className="relative overflow-hidden rounded-[calc(2rem-2.5px)] bg-gradient-to-b from-[#3A0714] via-[#24040C] to-[#170207] p-6">
          <span className="holo pointer-events-none absolute inset-0" />
          <div className="shine-bar pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/35 to-transparent" />
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage: "repeating-linear-gradient(45deg, #F7E3A8 0 1px, transparent 1px 14px)",
            }}
          />

          {/* Ticket notches */}
          <span className="pointer-events-none absolute -left-3 top-[92px] h-6 w-6 rounded-full border-r border-[#E6C677]/50 bg-[#2A050F]" />
          <span className="pointer-events-none absolute -right-3 top-[92px] h-6 w-6 rounded-full border-l border-[#E6C677]/50 bg-[#2A050F]" />

          {/* Pass Header */}
          <div className="relative flex items-center justify-between gap-3 border-b border-dashed border-[#E6C677]/45 pb-4">
            <div className="flex items-center gap-3.5">
              <div className="relative flex h-12 w-12 shrink-0 items-center justify-center">
                <span className="pulse-ring absolute inset-0 rounded-2xl bg-[#E6C677]/40" />
                <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F7E3A8] via-[#C5A15B] to-[#8C6A22] text-[#2A050F] shadow-xl">
                  <Ticket className="h-5 w-5" />
                </div>
              </div>
              <div>
                <span className="block text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#E6C677]">
                  Navratri Royal Pass
                </span>
                <span className="font-serif text-lg font-bold leading-tight text-white">
                  {garba?.title || "Grand Global Garba"}
                </span>
              </div>
            </div>
            <span className="shrink-0 rounded-full border border-[#E6C677]/40 bg-[#E6C677]/15 px-3 py-1 text-[10px] font-extrabold tracking-wider text-[#F7E3A8]">
              Jabalpur
            </span>
          </div>

          {/* 3-Column Stats */}
          <div className="relative mt-5 grid grid-cols-3 gap-2.5">
            {[
              { Icon: Users, big: "10K+", small: "Dancers" },
              { Icon: Trophy, big: "₹2L+", small: "Prize Pool" },
              { Icon: Flame, big: "Live", small: "Dhol & Stars" },
            ].map(({ Icon, big, small }) => (
              <div
                key={small}
                className="group/stat relative overflow-hidden rounded-2xl border border-white/15 bg-white/[0.07] p-3 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#E6C677]/70 hover:bg-white/[0.13] hover:shadow-[0_10px_30px_-10px_rgba(230,198,119,0.5)]"
              >
                <div className="mx-auto mb-1.5 flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#F7E3A8]/25 to-[#C5A15B]/10 text-[#E6C677] ring-1 ring-[#E6C677]/30 transition-transform duration-300 group-hover/stat:scale-110 group-hover/stat:rotate-6">
                  <Icon className="h-4 w-4" />
                </div>
                <div className="gold-text font-serif text-lg font-black">{big}</div>
                <div className="mt-0.5 text-[9px] font-semibold uppercase tracking-wider text-white/70">{small}</div>
              </div>
            ))}
          </div>

          {/* Barcode strip */}
          <div className="relative mt-5 flex h-9 items-end justify-center gap-[2px] opacity-80">
            {barcode.map((w, i) => (
              <span
                key={i}
                className="bg-[#E6C677]"
                style={{ width: w, height: i % 5 === 0 ? "100%" : "78%" }}
              />
            ))}
          </div>

          {/* Pass Footer */}
          <div className="relative mt-4 flex items-center justify-between border-t border-white/10 pt-3.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#E6C677]/85">
            <span className="flex items-center gap-1.5">
              <Crown className="h-3.5 w-3.5 text-[#F7E3A8]" />
              Open-Air Arena
            </span>
            <span className="mx-3 h-px flex-1 bg-gradient-to-r from-transparent via-[#E6C677]/40 to-transparent" />
            <span>UTSAV EDITION</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default async function GlobalGarbaPage() {
  const eventsData = await getEvents();
  const garba = eventsData.find((e) => e.id === "global-garba") || { highlights: [] };

  const contests = [
    {
      title: "Mr. Global & Ms. Global",
      desc: "The supreme cultural honors of the festival, awarded to the most charismatic and graceful dancers of the event.",
    },
    {
      title: "Best Traditional Ethnic Costume",
      desc: "Recognizing outstanding authenticity, traditional mirror-work chaniya cholis, kediyus, and traditional pagdis.",
    },
    {
      title: "Best Synchronized Garba Circle",
      desc: "Awarded to student and faculty group circles performing flawless rhythmic circular formations.",
    },
    {
      title: "Best Child & Senior Performer",
      desc: "Special guest category honors celebrating community members and families who grace the festival.",
    },
  ];

  return (
    <>
      <style>{`
        @property --ang { syntax: '<angle>'; initial-value: 0deg; inherits: false; }
        @keyframes riseIn { from { opacity: 0; transform: translateY(22px); filter: blur(6px); } to { opacity: 1; transform: translateY(0); filter: blur(0); } }
        @keyframes pulseRing { 0% { transform: scale(1); opacity: .6; } 100% { transform: scale(1.6); opacity: 0; } }
        @keyframes shine { from { transform: translateX(-120%) skewX(-20deg); } to { transform: translateX(450%) skewX(-20deg); } }
        @keyframes holo { 0% { background-position: 0% 50%; } 100% { background-position: 200% 50%; } }
        @keyframes twinkle { 0%, 100% { opacity: 0.35; transform: scale(1) rotate(0deg); } 50% { opacity: 0.95; transform: scale(1.25) rotate(14deg); } }
        @keyframes ticketFloat { 0%, 100% { transform: translateY(0px) rotate(1.2deg); } 50% { transform: translateY(-10px) rotate(-0.8deg); } }
        @keyframes spinSlow { to { transform: translate(-50%, -50%) rotate(360deg); } }
        @keyframes spinRev { to { transform: translate(-50%, -50%) rotate(-360deg); } }
        @keyframes spinAng { to { --ang: 360deg; } }
        @keyframes emberUp { 0% { transform: translateY(0) translateX(0) scale(1); opacity: 0; } 10% { opacity: 1; } 50% { transform: translateY(-45vh) translateX(18px) scale(.85); } 100% { transform: translateY(-95vh) translateX(-14px) scale(.3); opacity: 0; } }
        @keyframes marquee { to { transform: translateX(-50%); } }
        @keyframes swing { 0%, 100% { transform: rotate(-7deg); } 50% { transform: rotate(7deg); } }
        @keyframes gradShift { 0% { background-position: 0% 50%; } 100% { background-position: 200% 50%; } }
        @keyframes lineGrow { from { transform: scaleY(0); } to { transform: scaleY(1); } }

        .rise { animation: riseIn .9s cubic-bezier(.2,.8,.2,1) both; }
        .pulse-ring { animation: pulseRing 2.8s ease-out infinite; }
        .holo { background: linear-gradient(115deg, transparent 20%, rgba(255,255,255,.35) 38%, rgba(230,198,119,.3) 50%, rgba(255,255,255,.35) 62%, transparent 80%); background-size: 200% 100%; animation: holo 3.5s linear infinite; mix-blend-mode: overlay; }
        .shine-card:hover .shine-bar { animation: shine 1.3s ease; }
        .twinkle { animation: twinkle 4s ease-in-out infinite; }
        .ticket-float { animation: ticketFloat 6s ease-in-out infinite; }
        .ember { animation: emberUp linear infinite; }
        .marquee { animation: marquee 38s linear infinite; }
        .swing { animation: swing 3.2s ease-in-out infinite; }
        .conic-border { background: conic-gradient(from var(--ang), #F7E3A8, #A30D2D, #C5A15B, #F7E3A8, #8C6A22, #F7E3A8); animation: spinAng 7s linear infinite; }
        .gold-text { background: linear-gradient(90deg, #F7E3A8, #fff, #E6C677, #C5A15B, #F7E3A8); background-size: 200% auto; -webkit-background-clip: text; background-clip: text; color: transparent; animation: gradShift 5s linear infinite; }
        .tilt-card { transition: transform .5s cubic-bezier(.2,.8,.2,1); transform-style: preserve-3d; }
        .tilt-wrap:hover .tilt-card { animation-play-state: paused; transform: rotateY(-8deg) rotateX(5deg) scale(1.02); }
        .contest-card { position: relative; transition: transform .45s cubic-bezier(.2,.8,.2,1), box-shadow .45s, border-color .45s; }
        .contest-card:hover { transform: translateY(-4px) perspective(700px) rotateX(3deg); }
        .contest-card::before { content: ""; position: absolute; left: 0; top: 14%; bottom: 14%; width: 3px; border-radius: 3px; background: linear-gradient(#F7E3A8, #A30D2D); transform: scaleY(0); transition: transform .45s; }
        .contest-card:hover::before { transform: scaleY(1); }
        .hl-line { transform-origin: top; animation: lineGrow 1.4s ease both; }

        @media (prefers-reduced-motion: reduce) {
          .rise, .pulse-ring, .holo, .shine-card:hover .shine-bar, .twinkle, .ticket-float, .spin-ring, .ember, .marquee, .swing, .conic-border, .gold-text, .hl-line { animation: none !important; }
        }
      `}</style>

      <PageHeader
        badge="Cultural Trademark"
        title="Grand Global Garba Utsav"
        subtitle="Central India's most celebrated Navratri spectacle, uniting over 10,000 students, faculty, and citizens in an electrifying symphony of tradition."
        breadcrumbs={[
          { label: "Campus Life", href: "/campus" },
          { label: "Events", href: "/events" },
          { label: "Grand Global Garba" },
        ]}
      />

      <Marquee />

      <section className="relative overflow-hidden border-b border-[#C5A15B]/20 bg-[#FFFCF7] pb-24 pt-10">
        {/* Ambient backgrounds */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage: "radial-gradient(circle, #C5A15B33 1px, transparent 1.2px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-[#C5A15B]/15 blur-3xl" />
        <div className="pointer-events-none absolute left-[-8rem] top-1/3 h-[420px] w-[420px] rounded-full bg-[#A30D2D]/8 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-[-8rem] h-[420px] w-[420px] rounded-full bg-[#12395B]/8 blur-3xl" />
        <Mandala
          className="spin-ring pointer-events-none absolute -right-40 top-40 hidden h-[560px] w-[560px] opacity-[0.12] lg:block"
          style={{ animation: "spinSlow 140s linear infinite", transformOrigin: "center" }}
        />
        <Flame
          className="pointer-events-none absolute right-10 top-24 hidden h-64 w-64 -rotate-12 text-[#A30D2D]/[0.04] lg:block"
          strokeWidth={1}
        />
        <Sparkles
          className="pointer-events-none absolute bottom-24 left-6 hidden h-56 w-56 rotate-12 text-[#C5A15B]/[0.07] lg:block"
          strokeWidth={1}
        />

        <div className="relative mx-auto mb-8 flex justify-center">
          <Torana />
        </div>

        <div className="relative mx-auto max-w-7xl space-y-24 px-4 sm:px-6 lg:px-8">
          {/* ================= HERO ================= */}
          <div className="group relative">
            <div className="absolute -inset-3 rounded-[2.6rem] bg-gradient-to-r from-[#A30D2D]/30 via-[#E6C677]/30 to-[#A30D2D]/30 blur-2xl" />
            <div className="conic-border shine-card relative rounded-[2rem] p-[2.5px] shadow-[0_40px_90px_-20px_rgba(94,10,31,0.7)]">
              <div className="relative overflow-hidden rounded-[calc(2rem-2.5px)] bg-gradient-to-br from-[#1C0309] via-[#5E0A1F] to-[#A30D2D] p-8 text-white sm:p-12 lg:p-14">
                <div
                  className="pointer-events-none absolute inset-0 opacity-[0.06]"
                  style={{
                    backgroundImage:
                      "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
                    backgroundSize: "48px 48px",
                  }}
                />
                <div
                  className="pointer-events-none absolute inset-0 opacity-[0.12]"
                  style={{
                    backgroundImage: "radial-gradient(#F7E3A8 1.2px, transparent 1.2px)",
                    backgroundSize: "34px 34px",
                  }}
                />
                <div className="pointer-events-none absolute -top-36 left-1/3 h-80 w-80 rounded-full bg-[#E6C677]/25 blur-[120px]" />
                <div className="pointer-events-none absolute -top-36 right-[-5rem] h-[440px] w-[440px] rounded-full bg-[#C5A15B]/30 blur-[115px]" />
                <div className="pointer-events-none absolute -bottom-40 -left-20 h-[380px] w-[380px] rounded-full bg-[#E6C677]/20 blur-[105px]" />
                <Embers />
                <Flame
                  className="pointer-events-none absolute -bottom-10 left-[32%] hidden h-72 w-72 -rotate-12 text-[#E6C677]/[0.06] xl:block"
                  strokeWidth={1}
                />
                <span className="holo pointer-events-none absolute inset-0" />
                <div className="shine-bar pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/35 to-transparent" />
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E6C677] to-transparent" />

                {/* corner ornaments */}
                {["left-4 top-4", "right-4 top-4 rotate-90", "bottom-4 right-4 rotate-180", "bottom-4 left-4 -rotate-90"].map((pos) => (
                  <svg key={pos} viewBox="0 0 40 40" className={`pointer-events-none absolute h-10 w-10 ${pos}`} fill="none">
                    <path d="M2 38 V2 H38" stroke="#E6C677" strokeWidth="1.2" />
                    <path d="M8 38 V8 H38" stroke="#E6C677" strokeOpacity=".5" strokeWidth=".8" />
                    <circle cx="2" cy="2" r="2.5" fill="#F7E3A8" />
                  </svg>
                ))}

                <div className="relative z-10 grid items-center gap-12 lg:grid-cols-12">
                  {/* Left */}
                  <div className="space-y-6 lg:col-span-7">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="rise inline-flex items-center gap-2 rounded-full border border-[#E6C677]/45 bg-[#E6C677]/15 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#F7E3A8] backdrop-blur">
                        <Sparkles className="h-3.5 w-3.5 text-[#E6C677]" />
                        Mahakoshal's Cultural Landmark
                      </span>
                      <span className="rise inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-white/90 backdrop-blur">
                        <Flame className="h-3 w-3 text-[#F7E3A8]" />
                        Navratri Flagship
                      </span>
                    </div>

                    <h2
                      className="rise font-serif text-4xl font-black leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.6rem]"
                      style={{ animationDelay: "0.1s" }}
                    >
                      A Decade of Festive Euphoria,{" "}
                      <span className="gold-text italic drop-shadow-[0_0_25px_rgba(230,198,119,0.45)]">
                        Color & Devotion
                      </span>
                    </h2>

                    <div className="rise flex items-center gap-3" style={{ animationDelay: "0.15s" }}>
                      <span className="h-px w-24 bg-gradient-to-r from-[#E6C677] to-transparent" />
                      <Star className="h-3.5 w-3.5 fill-[#E6C677] text-[#E6C677]" />
                      <span className="h-px w-10 bg-gradient-to-r from-[#E6C677]/60 to-transparent" />
                    </div>

                    <p
                      className="rise border-l-2 border-[#C5A15B]/85 bg-gradient-to-r from-white/[0.06] to-transparent py-2 pl-4 text-sm font-normal leading-relaxed text-white/90 sm:text-base"
                      style={{ animationDelay: "0.2s" }}
                    >
                      What began as a modest campus gathering has evolved over the years into one of Madhya Pradesh's most anticipated cultural galas. Every autumn during the sacred festival of Navratri, the vast campus grounds of Baderia Global are transformed into an illuminated open-air arena welcoming over 10,000 enthusiastic participants.
                    </p>

                    <div
                      className="rise grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2"
                      style={{ animationDelay: "0.3s" }}
                    >
                      {badgeHighlights.map(({ text, Icon }) => (
                        <div
                          key={text}
                          className="group/b relative flex items-center gap-3 overflow-hidden rounded-2xl border border-white/15 bg-white/10 px-3.5 py-3 text-xs font-bold text-[#F7E3A8] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#E6C677]/60 hover:bg-white/[0.16] hover:shadow-[0_12px_30px_-12px_rgba(230,198,119,0.55)]"
                        >
                          <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#E6C677]/15 to-transparent transition-transform duration-700 group-hover/b:translate-x-full" />
                          <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#F7E3A8] to-[#B8892F] text-[#2A050F] shadow transition-transform duration-300 group-hover/b:rotate-[360deg]">
                            <Icon className="h-4 w-4" />
                          </span>
                          <span className="relative">{text}</span>
                        </div>
                      ))}
                    </div>

                    <div
                      className="rise flex flex-wrap items-center gap-4 pt-3"
                      style={{ animationDelay: "0.35s" }}
                    >
                      <a
                        href="#garba-tradition"
                        className="group/cta relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#F7E3A8] via-[#E6C677] to-[#C5A15B] px-7 py-3.5 text-xs font-extrabold uppercase tracking-wider text-[#2A050F] shadow-[0_15px_40px_-10px_rgba(230,198,119,0.7)] transition-all hover:-translate-y-1 hover:shadow-[0_20px_50px_-8px_rgba(230,198,119,0.9)] sm:text-sm"
                      >
                        <span className="absolute inset-y-0 left-0 w-1/3 -translate-x-[150%] skew-x-[-20deg] bg-white/50 blur-sm transition-transform duration-700 group-hover/cta:translate-x-[450%]" />
                        <span className="relative">Explore Garba Utsav</span>
                        <ArrowRight className="relative h-4 w-4 transition-transform group-hover/cta:translate-x-1.5" />
                      </a>
                      <Link
                        href="/gallery"
                        className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-xs font-semibold text-white backdrop-blur transition-all hover:-translate-y-1 hover:border-[#E6C677]/60 hover:bg-white/20 sm:text-sm"
                      >
                        <Music className="h-4 w-4 text-[#E6C677]" />
                        <span>Photo Gallery</span>
                      </Link>
                    </div>
                  </div>

                  {/* Right */}
                  <div className="lg:col-span-5">
                    <GarbaStagePass garba={garba} />
                  </div>
                </div>

                <div className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-[#720D27] via-[#F8D990] to-[#720D27]" />
              </div>
            </div>
          </div>

          {/* ================= TRADITION + AWARDS ================= */}
          <div id="garba-tradition" className="grid scroll-mt-6 grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="space-y-7 lg:col-span-8">
              <Eyebrow icon={Calendar}>The Garba Tradition</Eyebrow>

              <h3 className="font-serif text-3xl font-semibold leading-tight text-[#12395B] sm:text-5xl">
                Preserving Heritage while{" "}
                <span className="gold-text-dark italic text-[#B08A3E]" style={{ textShadow: "0 2px 30px rgba(197,161,91,.35)" }}>
                  Energizing Youth Spirit
                </span>
              </h3>

              <div className="flex items-center gap-3">
                <span className="h-px w-24 bg-gradient-to-r from-[#C5A15B] to-transparent" />
                <Sparkles className="twinkle h-4 w-4 text-[#C5A15B]" />
                <span className="h-px w-10 bg-gradient-to-r from-[#C5A15B]/50 to-transparent" />
              </div>

              <p className="text-sm leading-[1.95] text-[#6B665F] first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-7xl first-letter:font-black first-letter:leading-[0.8] first-letter:text-[#A30D2D] first-letter:drop-shadow-[0_4px_12px_rgba(163,13,45,0.25)] sm:text-[15px]">
                Students and faculty prepare for weeks leading up to the grand festival, rehearsing authentic Gujarati steps, Dodhiya, and Dandiya Raas. The arena is outfitted with concert-grade sound arrays, intelligent beam lighting, and dedicated security checkposts ensuring complete safety for female participants and visiting families.
              </p>

              <p className="rounded-2xl border-l-4 border-[#C5A15B] bg-gradient-to-r from-[#F7E3A8]/20 to-transparent py-3 pl-5 pr-3 text-sm leading-[1.95] text-[#6B665F] sm:text-[15px]">
                Renowned Bollywood playback artists, regional folk singers, and Gujarati garba troupes take to the stage, accompanied by traditional live dhol ensembles that keep the arena dancing late into the night.
              </p>

              {/* Highlights */}
              <div className="conic-border shine-card relative rounded-3xl p-[1.5px] shadow-[0_25px_60px_-25px_rgba(18,57,91,0.4)]">
                <div className="relative overflow-hidden rounded-[calc(1.5rem-1.5px)] bg-gradient-to-b from-white via-[#FFFCF7] to-[#F7F0E0] p-6 sm:p-8">
                  <DotGrid className="right-4 top-4 h-14 w-20 opacity-60" />
                  <Mandala
                    className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 opacity-[0.12]"
                    style={{}}
                  />
                  <div className="shine-bar pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/70 to-transparent" />

                  <div className="relative mb-6 flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#A30D2D] to-[#2A050F] text-[#F7E3A8] shadow-lg ring-2 ring-[#E6C677]/60">
                      <Flame className="h-5 w-5" />
                    </span>
                    <h4 className="font-serif text-xl font-bold text-[#12395B]">Festival Highlights</h4>
                  </div>

                  <div className="relative space-y-3 pl-5">
                    {/* timeline spine */}
                    <span className="hl-line absolute bottom-3 left-[9px] top-3 w-px bg-gradient-to-b from-[#C5A15B] via-[#A30D2D]/50 to-transparent" />
                    {garba?.highlights.map((hl, idx) => (
                      <div
                        key={idx}
                        className="group/hl relative flex items-start gap-3 rounded-2xl border border-[#C5A15B]/25 bg-white/90 px-4 py-3 text-xs text-[#242126] shadow-sm transition-all duration-300 hover:translate-x-1.5 hover:border-[#C5A15B] hover:bg-white hover:shadow-[0_12px_28px_-14px_rgba(163,13,45,0.4)]"
                      >
                        <span className="absolute -left-[22px] top-1/2 h-3 w-3 -translate-y-1/2 rounded-full border-2 border-white bg-gradient-to-br from-[#A30D2D] to-[#E6C677] shadow transition-transform duration-300 group-hover/hl:scale-150" />
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#F9EDEF] to-[#F7E3A8]/60 text-[#A30D2D] transition-transform duration-500 group-hover/hl:rotate-180">
                          <Sparkles className="h-3 w-3" />
                        </span>
                        <span className="flex-1 leading-relaxed">{hl}</span>
                        <span className="font-serif text-lg font-black leading-none text-[#C5A15B]/30">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-[#C5A15B] via-[#F7E3A8] to-[#C5A15B]" />
                </div>
              </div>
            </div>

            {/* Right Card: Awards */}
            <div className="group relative lg:sticky lg:top-6 lg:col-span-4">
              <div className="absolute -inset-3 rounded-[2.4rem] bg-gradient-to-br from-[#C5A15B]/50 via-transparent to-[#A30D2D]/40 opacity-70 blur-lg transition-opacity duration-500 group-hover:opacity-100" />
              <div className="conic-border shine-card relative rounded-[2rem] p-[2.5px] shadow-[0_35px_80px_-25px_rgba(94,10,31,0.6)]">
                <div className="relative overflow-hidden rounded-[calc(2rem-2.5px)] bg-gradient-to-b from-white to-[#F7F0E0]">
                  {/* Header banner */}
                  <div className="relative overflow-hidden bg-gradient-to-r from-[#1C0309] via-[#5E0A1F] to-[#A30D2D] px-6 py-6">
                    <div
                      className="pointer-events-none absolute inset-0 opacity-[0.08]"
                      style={{
                        backgroundImage:
                          "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
                        backgroundSize: "26px 26px",
                      }}
                    />
                    <Embers />
                    <Trophy
                      className="pointer-events-none absolute -bottom-5 -right-3 h-28 w-28 text-[#E6C677]/20"
                      strokeWidth={1.2}
                    />
                    <span className="relative flex items-center gap-2.5 text-[11px] font-extrabold uppercase tracking-[0.25em] text-[#E6C677]">
                      <span className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/10">
                        <span className="pulse-ring absolute inset-0 rounded-xl bg-[#E6C677]/30" />
                        <Trophy className="relative h-4 w-4" />
                      </span>
                      Competition Categories
                    </span>
                    <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#E6C677] to-transparent" />
                  </div>

                  <div className="relative space-y-4 p-6">
                    <DotGrid className="right-4 top-4 h-14 w-20 opacity-60" />
                    <div className="shine-bar pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/70 to-transparent" />

                    <h4 className="relative font-serif text-xl font-bold text-[#0F2C4C]">
                      Prizes & Contest Titles
                    </h4>

                    <div className="relative space-y-3">
                      {contests.map((c, cIdx) => {
                        const ContestIcon = contestIcons[cIdx] || Trophy;
                        return (
                          <div
                            key={cIdx}
                            className="contest-card group/item overflow-hidden rounded-2xl border border-[#C5A15B]/35 bg-white/95 p-4 shadow-sm hover:border-[#C5A15B] hover:shadow-[0_18px_35px_-18px_rgba(163,13,45,0.45)]"
                          >
                            <span className="pointer-events-none absolute -right-1 -top-3 font-serif text-6xl font-black text-[#C5A15B]/[0.12] transition-all duration-500 group-hover/item:text-[#A30D2D]/[0.14]">
                              {String(cIdx + 1).padStart(2, "0")}
                            </span>
                            <div className="relative flex items-center gap-3">
                              <div className="relative shrink-0">
                                <span className="pulse-ring pointer-events-none absolute inset-0 rounded-full bg-[#C5A15B]/30 opacity-0 group-hover/item:opacity-100" />
                                <div
                                  className="flex h-11 w-11 items-center justify-center bg-gradient-to-br from-[#F7E3A8] via-[#C5A15B] to-[#8C6A22] shadow-sm transition-transform duration-700 group-hover/item:rotate-[360deg]"
                                  style={{ clipPath: hexClip }}
                                >
                                  <div
                                    className="flex h-10 w-9 items-center justify-center bg-gradient-to-br from-[#A30D2D] to-[#2A050F] text-[#F7E3A8]"
                                    style={{ clipPath: hexClip }}
                                  >
                                    <ContestIcon className="h-4 w-4" />
                                  </div>
                                </div>
                              </div>
                              <span className="font-serif text-xs font-bold text-[#A30D2D] sm:text-sm">
                                {c.title}
                              </span>
                            </div>
                            <p className="relative mt-2.5 pl-[56px] text-[11px] leading-snug text-[#77727A]">
                              {c.desc}
                            </p>
                          </div>
                        );
                      })}
                    </div>

                    <Link
                      href="/gallery"
                      className="group/btn relative mt-3 flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#A30D2D] via-[#5E0A1F] to-[#2A050F] px-5 py-4 text-xs font-extrabold text-[#F7E3A8] shadow-lg ring-1 ring-[#E6C677]/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-12px_rgba(163,13,45,0.7)]"
                    >
                      <span className="absolute inset-y-0 left-0 w-1/3 -translate-x-[150%] skew-x-[-20deg] bg-white/25 blur-sm transition-transform duration-700 group-hover/btn:translate-x-[450%]" />
                      <span className="relative">View Garba Photos in Gallery</span>
                      <ArrowRight className="relative h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-1.5" />
                    </Link>
                  </div>

                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1.5 bg-gradient-to-r from-[#C5A15B] via-[#F7E3A8] to-[#C5A15B]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}