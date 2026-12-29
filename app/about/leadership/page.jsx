import Link from "next/link";
import {
  UserCheck,
  Award,
  Quote,
  Mail,
  Phone,
  ArrowRight,
  Sparkles,
  GraduationCap,
  Home,
  ChevronRight,
  Users,
  FlaskConical,
  Landmark,
  Flame,
  ShieldCheck,
} from "lucide-react";
import { getCollegeData } from "@/services/contentService";
import { getPageSeo } from "@/lib/seo/pageMetadata";

export const metadata = getPageSeo("/about/leadership");

/* ───────── Helpers ───────── */

const honorifics = ["mr.", "mrs.", "ms.", "dr.", "prof.", "late", "shri", "er."];
function getInitials(name = "") {
  const parts = name
    .split(" ")
    .filter((p) => p && !honorifics.includes(p.toLowerCase()));
  return (
    parts
      .slice(0, 2)
      .map((p) => p[0])
      .join("")
      .toUpperCase() || "BG"
  );
}

function Eyebrow({ children, icon: Icon, light = false }) {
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



function Portrait({ initials, photo, altText, size = "lg", tone = "maroon" }) {
  const dim = size === "lg" ? "h-56 w-56" : "h-40 w-40";
  const inner = size === "lg" ? "h-44 w-44 text-6xl" : "h-32 w-32 text-4xl";
  const crescent = size === "lg" ? "h-44 w-44" : "h-32 w-32";

  return (
    <div className={`relative mx-auto flex ${dim} items-center justify-center`}>
      <div className="absolute inset-6 rounded-full bg-[#E6C677]/50 blur-2xl" />

      <div
        className={`absolute left-0 top-0 ${crescent} rounded-full bg-gradient-to-br from-[#12395B] via-[#1D5B79] to-[#2B7A92] shadow-lg`}
      />

      <div
        className="spin-ring absolute inset-0 rounded-full border border-dashed border-[#C5A15B]/80"
        style={{ animation: "spinSlow 30s linear infinite" }}
      />

      <div
        className="spin-ring absolute inset-0"
        style={{ animation: "spinSlow 30s linear infinite" }}
      >
        <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C5A15B] shadow-[0_0_14px_#E6C677]" />
      </div>

      <div
        className={`relative z-10 flex ${inner.split(" ").slice(0, 2).join(" ")} items-center justify-center rounded-full bg-gradient-to-br from-[#FFF1B8] via-[#C5A15B] to-[#8C6A22] p-[5px] shadow-[0_22px_40px_-8px_rgba(0,0,0,0.45)]`}
      >
        <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-white p-1.5">
          {photo ? (
            <img
              src={photo}
              alt={altText || initials}
              width={size === "lg" ? 176 : 128}
              height={size === "lg" ? 176 : 128}
              loading="lazy"
              className="h-full w-full rounded-full object-cover object-top"
            />
          ) : (
            <div
              className={`flex h-full w-full items-center justify-center rounded-full font-serif font-black text-[#F7E3A8] shadow-inner ${
                inner.split(" ").slice(2).join(" ")
              } ${
                tone === "maroon"
                  ? "bg-gradient-to-br from-[#2A050F] via-[#5E0A1F] to-[#A30D2D]"
                  : "bg-gradient-to-br from-[#A30D2D] via-[#5E0A1F] to-[#2A050F]"
              }`}
            >
              {initials}
            </div>
          )}
        </div>
      </div>

      <div className="absolute bottom-3 right-3 z-20 flex h-12 w-12 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-[#F7E3A8] via-[#E6C677] to-[#B8892F] text-[#2A050F] shadow-[0_8px_20px_-4px_rgba(138,100,20,0.6)] transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110">
        <Award className="h-5 w-5" />
      </div>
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

/* Unique: Leadership Constellation (hero visual, uses real data) */
function LeadershipConstellation({ leaders }) {
  const pos = [
    { cls: "left-1/2 top-0 -translate-x-1/2", r: "0deg", d: "6s" },
    { cls: "left-0 bottom-6", r: "-3deg", d: "7s" },
    { cls: "right-0 bottom-6", r: "3deg", d: "5.5s" },
  ];
  return (
    <div className="relative mx-auto h-[400px] w-[400px]">
      <div className="absolute inset-12 rounded-full bg-[#E6C677]/20 blur-3xl" />
      <div
        className="spin-ring absolute inset-6 rounded-full border border-dashed border-[#E6C677]/40"
        style={{ animation: "spinSlow 60s linear infinite" }}
      />
      <div className="absolute inset-16 rounded-full border border-[#E6C677]/20" />

      {/* connecting lines */}
      <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="lineGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F7E3A8" />
            <stop offset="100%" stopColor="#C5A15B" />
          </linearGradient>
        </defs>
        {[
          "M200 70 L90 300",
          "M200 70 L310 300",
          "M90 300 L310 300",
        ].map((d) => (
          <path
            key={d}
            d={d}
            stroke="url(#lineGold)"
            strokeWidth="1.5"
            strokeDasharray="4 8"
            fill="none"
            opacity="0.7"
            style={{ animation: "dash 3s linear infinite" }}
          />
        ))}
      </svg>

      {/* center emblem */}
      <div className="absolute left-1/2 top-[52%] flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-3xl border border-[#E6C677]/60 bg-gradient-to-br from-[#F7E3A8] to-[#C5A15B] text-[#2A050F] shadow-2xl shadow-black/50">
        <Landmark className="h-9 w-9" />
      </div>

      {leaders.map((l, i) => (
        <div
          key={l.name}
          className={`float-card absolute ${pos[i].cls} flex w-44 flex-col items-center gap-2 rounded-2xl border border-white/25 bg-white/15 p-3.5 text-center shadow-2xl backdrop-blur-xl`}
          style={{ "--r": pos[i].r, animation: `floaty ${pos[i].d} ease-in-out infinite` }}
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#F7E3A8] to-[#B8892F] p-[2px] shadow-lg">
            <div className="flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-[#2A050F] to-[#A30D2D] font-serif text-sm font-black text-[#F7E3A8]">
              {getInitials(l.name)}
            </div>
          </div>
          <div className="w-full truncate text-xs font-bold text-white">{l.name}</div>
          <div className="w-full truncate text-[10px] text-[#E6C677]">{l.title}</div>
        </div>
      ))}
    </div>
  );
}

/* ───────── Page ───────── */

export default async function LeadershipPage() {
  const collegeData = await getCollegeData();
  const { chairman, director, founderDirector } = collegeData.leadership;
  const leaders = [chairman, director, founderDirector];

  const stats = [
    { value: "3", label: "Visionary Leaders", Icon: Users },
    { value: "40+", label: "Departmental Labs", Icon: FlaskConical },
    { value: "2", label: "University Affiliations", Icon: GraduationCap },
  ];

  return (
    <>
      <style>{`
        @keyframes floaty { 0%,100% { transform: translateY(0) rotate(var(--r,0deg)); } 50% { transform: translateY(-12px) rotate(var(--r,0deg)); } }
        @keyframes spinSlow { to { transform: rotate(360deg); } }
        @keyframes riseIn { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes dash { to { stroke-dashoffset: -48; } }
        @keyframes shine { from { transform: translateX(-120%) skewX(-20deg); } to { transform: translateX(450%) skewX(-20deg); } }
        @keyframes halo { 0%,100% { transform: scale(1); opacity: .55; } 50% { transform: scale(1.18); opacity: .9; } }
        @keyframes flicker { 0%,100% { transform: scaleY(1) rotate(-2deg); } 50% { transform: scaleY(1.12) rotate(2deg); } }
        .rise { animation: riseIn .8s ease both; }
        .halo { animation: halo 5s ease-in-out infinite; }
        .flame { animation: flicker 2.2s ease-in-out infinite; transform-origin: bottom center; }
        .shine-card:hover .shine-bar { animation: shine 1.3s ease; }
        @media (prefers-reduced-motion: reduce) {
          .rise, .spin-ring, .float-card, .halo, .flame, .shine-card:hover .shine-bar, path { animation: none !important; }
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
            <Link href="/" className="inline-flex items-center gap-1.5 transition hover:text-white">
              <Home className="h-3.5 w-3.5" /> Home
            </Link>
            <ChevronRight className="h-3 w-3 text-white/40" />
            <Link href="/about" className="transition hover:text-white">
              About Us
            </Link>
            <ChevronRight className="h-3 w-3 text-white/40" />
            <span className="font-semibold text-[#E6C677]">Leadership &amp; Messages</span>
          </nav>

          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="space-y-7 lg:col-span-7">
              <span className="rise inline-flex items-center gap-2 rounded-full border border-[#E6C677]/40 bg-[#E6C677]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#E6C677] backdrop-blur">
                <Sparkles className="h-3.5 w-3.5" />
                Visionary Stewardship
              </span>

              <h1
                className="rise font-serif text-4xl font-extrabold leading-[1.1] text-white sm:text-5xl lg:text-6xl"
                style={{ animationDelay: "0.1s" }}
              >
                Leadership &amp;{" "}
                <span className="bg-gradient-to-r from-[#F7E3A8] via-[#E6C677] to-[#C5A15B] bg-clip-text italic text-transparent">
                  Institutional Governance
                </span>
              </h1>

              <p
                className="rise max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg"
                style={{ animationDelay: "0.2s" }}
              >
                Insights from the executive leadership steering Baderia Global
                toward academic distinction and corporate placement supremacy.
              </p>

              <div className="rise flex flex-wrap items-center gap-4 pt-1" style={{ animationDelay: "0.3s" }}>
                <a
                  href="#chairman"
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F7E3A8] to-[#C5A15B] px-7 py-3.5 text-sm font-extrabold text-[#2A050F] shadow-xl shadow-black/30 transition-all hover:-translate-y-0.5 hover:shadow-2xl"
                >
                  Read the Messages
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href="#founder"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur transition-all hover:bg-white/20"
                >
                  In Reverent Memory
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
              <LeadershipConstellation leaders={leaders} />
            </div>
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-transparent via-[#E6C677] to-transparent" />
      </section>

      {/* ═════════════ MESSAGES ═════════════ */}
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
          {/* ───── Chairman ───── */}
          <div id="chairman" className="scroll-mt-6">
            <div className="shine-card group relative rounded-[2rem] bg-gradient-to-br from-[#F7E3A8] via-[#C5A15B]/40 to-[#E6C677] p-[2px] shadow-[0_30px_70px_-25px_rgba(18,57,91,0.4)]">
              <div className="relative overflow-hidden rounded-[calc(2rem-2px)] bg-gradient-to-br from-white via-[#FFFCF7] to-[#F7F0E0] p-8 sm:p-12">
                <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-[#1D5B79]/10 blur-3xl" />
                <div className="pointer-events-none absolute -right-16 top-10 h-72 w-72 rounded-full bg-[#C5A15B]/20 blur-3xl" />
                <DotGrid className="right-6 top-6 h-20 w-28 opacity-70" />
                <Quote className="pointer-events-none absolute -right-4 bottom-4 h-56 w-56 -rotate-12 text-[#C5A15B]/10" />
                <div className="shine-bar pointer-events-none absolute inset-y-0 left-0 w-1/4 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/70 to-transparent" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1.5 bg-gradient-to-r from-[#C5A15B] via-[#F7E3A8] to-[#C5A15B]" />

                <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                  <div className="flex flex-col items-center space-y-5 text-center lg:col-span-4">
                    <Portrait
  initials="SB"
  photo="/images/about/SB.jpg"
  altText={`${chairman.name}, ${chairman.title}`}
/>
                    <div>
                      <h2 className="font-serif text-2xl font-bold text-[#0F2C4C]">
                        {chairman.name}
                      </h2>
                      <span className="mt-1 block text-xs font-bold uppercase tracking-wider text-[#A30D2D]">
                        {chairman.title}
                      </span>
                      <span className="mt-1.5 block text-[11px] text-gray-500">
                        {chairman.qualification}
                      </span>
                    </div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-[#A30D2D]/25 bg-gradient-to-r from-[#F9EDEF] to-white px-4 py-1.5 text-xs font-bold text-[#A30D2D] shadow-sm">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#B08A3E]" />
                      Global Nature Care Sangathan
                    </div>
                  </div>

                  <div className="relative space-y-5 border-t border-[#C5A15B]/30 pt-8 lg:col-span-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
                    <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#A30D2D]">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#A30D2D] to-[#5E0A1F] text-[#F7E3A8] shadow-md">
                        <Quote className="h-3.5 w-3.5" />
                      </span>
                      Message from the Chairman
                    </div>

                    <h3 className="font-serif text-2xl font-black leading-snug text-[#12395B] sm:text-3xl">
                      &ldquo;Nurturing Minds to Engineer Solutions for Tomorrow&apos;s World&rdquo;
                    </h3>
                    <div className="flex items-center gap-3">
                      <span className="h-px w-20 bg-gradient-to-r from-[#C5A15B] to-transparent" />
                      <Sparkles className="h-4 w-4 text-[#C5A15B]" />
                    </div>

                    <p className="text-sm leading-relaxed text-[#6B665F] first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-6xl first-letter:font-black first-letter:leading-[0.85] first-letter:text-[#A30D2D] sm:text-[15px]">
                      {chairman.message}
                    </p>

                    <p className="text-sm leading-relaxed text-[#6B665F] sm:text-[15px]">
                      In today&apos;s rapidly evolving technological epoch, education cannot remain confined to outdated textbook curricula. We have continually invested in cutting-edge laboratory infrastructure, advanced GPU computing workstations, high-speed campus fiber-optics, and active corporate partnerships with leading IT and manufacturing conglomerates. Our goal is to ensure every Baderia Global graduate steps into the professional realm with technical competence, creative fortitude, and ethical conviction.
                    </p>

                    <p className="rounded-2xl border border-[#C5A15B]/30 bg-white/80 p-5 font-serif text-sm italic leading-relaxed text-[#12395B] shadow-sm sm:text-[15px]">
                      I warmly welcome aspiring engineering and management scholars to experience the world of boundless opportunities at Baderia Global Engineering College.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ───── Director ───── */}
          <div id="director" className="scroll-mt-6">
            <div className="shine-card group relative rounded-[2rem] bg-gradient-to-br from-[#E6C677] via-[#C5A15B]/40 to-[#F7E3A8] p-[2px] shadow-[0_30px_70px_-25px_rgba(163,13,45,0.35)]">
              <div className="relative overflow-hidden rounded-[calc(2rem-2px)] bg-gradient-to-bl from-white via-[#FFFCF7] to-[#F7F0E0] p-8 sm:p-12">
                <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#A30D2D]/10 blur-3xl" />
                <div className="pointer-events-none absolute -left-16 bottom-0 h-72 w-72 rounded-full bg-[#C5A15B]/20 blur-3xl" />
                <DotGrid className="left-6 top-6 h-20 w-28 opacity-70" />
                <GraduationCap className="pointer-events-none absolute -left-6 bottom-2 h-60 w-60 text-[#12395B]/[0.05]" />
                <div className="shine-bar pointer-events-none absolute inset-y-0 left-0 w-1/4 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/70 to-transparent" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1.5 bg-gradient-to-r from-[#C5A15B] via-[#F7E3A8] to-[#C5A15B]" />

                <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                  <div className="relative order-2 space-y-5 lg:order-1 lg:col-span-8 lg:pr-12">
                    <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#A30D2D]">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#A30D2D] to-[#5E0A1F] text-[#F7E3A8] shadow-md">
                        <GraduationCap className="h-3.5 w-3.5" />
                      </span>
                      Address from the Principal &amp; Director
                    </div>

                    <h3 className="font-serif text-2xl font-black leading-snug text-[#12395B] sm:text-3xl">
                      &ldquo;A Benchmark of Rigorous Learning &amp; Premier Career Placements&rdquo;
                    </h3>
                    <div className="flex items-center gap-3">
                      <span className="h-px w-20 bg-gradient-to-r from-[#C5A15B] to-transparent" />
                      <Sparkles className="h-4 w-4 text-[#C5A15B]" />
                    </div>

                    <p className="text-sm leading-relaxed text-[#6B665F] first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-6xl first-letter:font-black first-letter:leading-[0.85] first-letter:text-[#A30D2D] sm:text-[15px]">
                      {director.message}
                    </p>

                    <p className="text-sm leading-relaxed text-[#6B665F] sm:text-[15px]">
                      Affiliated with Rajiv Gandhi Proudyogiki Vishwavidyalaya (RGPV) and Rani Durgawati Vishwavidyalaya (RDVV), our academic pedagogy blends foundational theoretical rigor with intense practical experimentation across our 40+ departmental laboratories. Beyond academic excellence, our 1 MP Armored Squadron NCC unit, active sports teams, and celebrated cultural traditions like Grand Global Garba ensure that student life is vibrant, disciplined, and truly holistic.
                    </p>

                    <div className="inline-flex items-center gap-3 rounded-full border border-[#C5A15B]/40 bg-white py-1.5 pl-1.5 pr-5 text-xs text-gray-500 shadow-sm">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#12395B] to-[#2B7A92] text-white ring-2 ring-[#E6C677]/50">
                        <Mail className="h-3.5 w-3.5" />
                      </span>
                      <span>
                        <span>Direct Desk: </span>
                        <a
                          href={`mailto:${collegeData.contact.emails.director}`}
                          className="font-bold text-[#A30D2D] hover:underline"
                        >
                          {collegeData.contact.emails.director}
                        </a>
                      </span>
                    </div>
                  </div>

                  <div className="order-1 flex flex-col items-center space-y-5 border-b border-[#C5A15B]/30 pb-8 text-center lg:order-2 lg:col-span-4 lg:border-b-0 lg:border-l lg:pb-0 lg:pl-12">
                    <Portrait
  initials="RK"
  photo="/images/director-sir.webp"
  altText={`${director.name}, ${director.title}`}
  tone="reverse"
/>
                    <div>
                      <h2 className="font-serif text-2xl font-bold text-[#0F2C4C]">
                        {director.name}
                      </h2>
                      <span className="mt-1 block text-xs font-bold uppercase tracking-wider text-[#A30D2D]">
                        {director.title}
                      </span>
                      <span className="mt-1.5 block text-[11px] text-gray-500">
                        {director.qualification}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ───── Founder Memorial (unique glowing tribute) ───── */}
          <div id="founder" className="scroll-mt-6">
            <div className="relative overflow-hidden rounded-[2rem] border border-[#E6C677]/40 bg-gradient-to-br from-[#2A050F] via-[#5E0A1F] to-[#A30D2D] p-8 shadow-[0_40px_90px_-30px_rgba(163,13,45,0.7)] sm:p-14">
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.06]"
                style={{
                  backgroundImage:
                    "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
                  backgroundSize: "40px 40px",
                }}
              />
              <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#C5A15B]/25 blur-3xl" />
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E6C677] to-transparent" />
              <Quote className="pointer-events-none absolute -bottom-6 right-6 h-64 w-64 rotate-12 text-[#E6C677]/[0.07]" />

              <div className="relative grid items-center gap-10 lg:grid-cols-12">
                {/* Memorial emblem with halo + flame */}
                <div className="flex justify-center lg:col-span-3">
                  <div className="relative flex h-48 w-48 items-center justify-center">
                    <div className="halo absolute inset-0 rounded-full bg-[#E6C677]/30 blur-2xl" />
                    <div
                      className="spin-ring absolute inset-2 rounded-full border border-dashed border-[#E6C677]/50"
                      style={{ animation: "spinSlow 50s linear infinite" }}
                    />
                    <div className="absolute inset-8 rounded-full border border-[#E6C677]/30" />

                    <div className="relative h-24 w-24 overflow-hidden rounded-full border-4 border-[#E6C677] shadow-2xl shadow-black/40 ring-4 ring-white/10">
  <img
    src="/images/about/dubeyji.jpg"
    alt={`${founderDirector.name}, ${founderDirector.title}`}
    width={96}
    height={96}
    loading="lazy"
    className="h-full w-full rounded-full object-cover object-top"
  />
</div>
                  </div>
                </div>

                <div className="space-y-4 text-center lg:col-span-9 lg:text-left">
                  <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F7E3A8] to-[#C5A15B] px-4 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#2A050F] shadow-lg">
                    <Sparkles className="h-3 w-3" />
                    In Reverent Memory
                  </span>
                  <h2 className="font-serif text-3xl font-black text-white sm:text-4xl">
                    {founderDirector.name}
                  </h2>
                  <p className="text-sm font-semibold text-[#DFC285]">
                    {founderDirector.title}
                  </p>
                  <div className="flex items-center justify-center gap-3 lg:justify-start">
                    <span className="h-px w-20 bg-gradient-to-r from-[#E6C677] to-transparent" />
                    <Sparkles className="h-4 w-4 text-[#E6C677]" />
                  </div>
                  <p className="max-w-3xl font-serif text-sm italic leading-relaxed text-white/90 sm:text-base">
                    &ldquo;{founderDirector.message}&rdquo;
                  </p>
                </div>
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-[#E6C677] to-transparent" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}