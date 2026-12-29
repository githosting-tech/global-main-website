import Link from "next/link";
import {
  Users,
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Home,
  ChevronRight,
  Building2,
  Settings,
} from "lucide-react";
import {
  getCollegeData,
  getPlacementsData,
  getPlacementTeam,
} from "@/services/contentService";
import { getPageSeo } from "@/lib/seo/pageMetadata";

export const metadata = getPageSeo("/placements/team");

/* ───────── Small decorative pieces ───────── */

function LaurelBadge({ size = "md" }) {
  const leaf = (rot, x, y) => (
    <ellipse
      cx={x}
      cy={y}
      rx="2.2"
      ry="5"
      transform={`rotate(${rot} ${x} ${y})`}
      fill="#FFF3C4"
      opacity="0.95"
    />
  );
  const dim = size === "lg" ? "h-12 w-12" : "h-10 w-10";
  return (
    <div
      className={`relative flex ${dim} items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-[#F7E3A8] via-[#E6C677] to-[#B8892F] shadow-[0_8px_20px_-4px_rgba(138,100,20,0.6)]`}
    >
      <svg viewBox="0 0 56 56" className="absolute inset-0 h-full w-full">
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            {leaf(-30 - i * 8, 10 + i * 1.5, 38 - i * 6)}
            {leaf(30 + i * 8, 46 - i * 1.5, 38 - i * 6)}
          </g>
        ))}
      </svg>
      <Users className="relative h-5 w-5 text-[#FFF8E1] drop-shadow" />
    </div>
  );
}

function BuildingWatermark() {
  return (
    <svg
      viewBox="0 0 220 160"
      className="pointer-events-none absolute -bottom-2 -right-2 h-28 w-40 text-[#12395B] opacity-[0.07]"
      fill="currentColor"
    >
      <rect x="10" y="60" width="70" height="100" />
      <rect x="90" y="20" width="80" height="140" />
      <rect x="175" y="80" width="40" height="80" />
      {[0, 1, 2, 3, 4].map((r) =>
        [0, 1, 2].map((c) => (
          <rect
            key={`${r}-${c}`}
            x={98 + c * 24}
            y={30 + r * 24}
            width="14"
            height="14"
            fill="#fff"
          />
        ))
      )}
    </svg>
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

function CornerOrnament({ className = "" }) {
  return (
    <svg
      viewBox="0 0 60 60"
      className={`pointer-events-none absolute h-12 w-12 text-[#C5A15B] ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M2 58 V18 Q2 2 18 2 H58" />
      <path d="M10 58 V24 Q10 10 24 10 H58" opacity="0.5" />
      <circle cx="2" cy="58" r="2.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function ContactChip({ icon: Icon, children, href, size = "md" }) {
  const body = (
    <>
      <span
        className={`flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#12395B] to-[#2B7A92] text-white shadow-md ring-2 ring-[#E6C677]/50 transition-transform duration-300 group-hover/chip:scale-110 ${
          size === "sm" ? "h-6 w-6" : "h-8 w-8"
        }`}
      >
        <Icon className={size === "sm" ? "h-3 w-3" : "h-3.5 w-3.5"} />
      </span>
      <span className="break-all font-semibold">{children}</span>
    </>
  );
  const cls = `group/chip inline-flex items-center gap-2.5 rounded-full border border-[#C5A15B]/40 bg-white/80 py-1 pl-1 pr-4 text-xs text-[#12395B] shadow-sm backdrop-blur transition-all duration-300 hover:border-[#A30D2D]/50 hover:bg-white hover:text-[#A30D2D] hover:shadow-md`;
  return href ? (
    <a href={href} className={cls}>
      {body}
    </a>
  ) : (
    <div className={cls}>{body}</div>
  );
}

function getInitials(name) {
  return (
    name
      .split(" ")
      .slice(1, 3)
      .map((n) => n[0])
      .join("") || "TP"
  );
}

/* ───────── Featured (first) card ───────── */

function FeaturedTeamCard({ m }) {
  const initials = getInitials(m.name);

  return (
    <div className="shine-card group relative mx-auto mt-20 w-full max-w-4xl rounded-[2rem] bg-gradient-to-br from-[#F7E3A8] via-[#C5A15B]/50 to-[#E6C677] p-[2px] shadow-[0_30px_70px_-25px_rgba(18,57,91,0.4)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_40px_80px_-25px_rgba(163,13,45,0.35)]">
      {/* Inner card */}
      <div className="relative rounded-[calc(2rem-2px)] bg-gradient-to-b from-white via-[#FFFCF7] to-[#F7F0E0] px-6 pb-9 pt-28 text-center">
        {/* Clipped decorative layer */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[calc(2rem-2px)]">
          <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#1D5B79]/10 blur-3xl" />
          <div className="absolute -right-20 top-10 h-72 w-72 rounded-full bg-[#C5A15B]/20 blur-3xl" />
          <div className="absolute -bottom-24 left-1/2 h-60 w-[70%] -translate-x-1/2 rounded-full bg-[#A30D2D]/[0.06] blur-3xl" />
          <DotGrid className="right-6 top-6 h-20 w-28 opacity-70" />
          <DotGrid className="bottom-8 left-6 h-16 w-24 rotate-180 opacity-60" />
          <svg
            viewBox="0 0 220 160"
            className="absolute -bottom-3 -right-3 h-40 w-56 text-[#12395B] opacity-[0.06]"
            fill="currentColor"
          >
            <rect x="10" y="60" width="70" height="100" />
            <rect x="90" y="20" width="80" height="140" />
            <rect x="175" y="80" width="40" height="80" />
          </svg>
          <div className="shine-bar absolute inset-y-0 left-0 w-1/4 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/70 to-transparent" />
        </div>

        <CornerOrnament className="left-4 top-4 rotate-0 opacity-70" />
        <CornerOrnament className="right-4 top-4 scale-x-[-1] opacity-70" />

        {/* Overlapping avatar */}
        <div className="absolute -top-[84px] left-1/2 flex -translate-x-1/2 flex-col items-center">
          <div className="relative flex h-44 w-44 items-center justify-center">
            {/* soft glow */}
            <div className="absolute inset-4 rounded-full bg-[#E6C677]/50 blur-2xl" />
            {/* orbit ring */}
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
            {/* navy crescent */}
            <div className="absolute left-1 top-1 h-36 w-36 rounded-full bg-gradient-to-br from-[#12395B] via-[#1D5B79] to-[#2B7A92] opacity-90 shadow-lg" />
            {/* gold ring + photo */}
            <div className="relative z-10 flex h-36 w-36 items-center justify-center rounded-full bg-gradient-to-br from-[#FFF1B8] via-[#C5A15B] to-[#8C6A22] p-[5px] shadow-[0_22px_40px_-8px_rgba(0,0,0,0.4)]">
              <div className="flex h-full w-full items-center justify-center rounded-full bg-white p-1.5">
                {m.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={m.photo}
                    alt={`${m.name}, ${m.role}`}
                    width={144}
                    height={144}
                    loading="lazy"
                    className="h-full w-full rounded-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-[#2A050F] via-[#5E0A1F] to-[#A30D2D] font-serif text-3xl font-black text-[#F7E3A8]">
                    {initials}
                  </div>
                )}
              </div>
            </div>
            {/* laurel badge */}
            <div className="absolute bottom-3 right-3 z-20 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
              <LaurelBadge size="lg" />
            </div>
          </div>
        </div>

        {/* Role pill */}
        <div className="relative flex items-center justify-center gap-3">
          <span className="hidden h-px w-16 bg-gradient-to-r from-transparent to-[#C5A15B] sm:block" />
          <span className="inline-block rounded-full bg-gradient-to-r from-[#F9DE8A] via-[#EDBF4A] to-[#D9A530] px-6 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#2A050F] shadow-[0_8px_20px_-6px_rgba(201,150,30,0.8)] ring-1 ring-white/70">
            {m.role}
          </span>
          <span className="hidden h-px w-16 bg-gradient-to-l from-transparent to-[#C5A15B] sm:block" />
        </div>

        {/* Name & department */}
        <h3 className="relative mt-4 font-serif text-3xl font-extrabold tracking-tight text-[#0F2C4C] transition-colors duration-300 group-hover:text-[#A30D2D] sm:text-4xl">
          {m.name}
        </h3>
        <div className="relative mt-3 inline-flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#12395B] to-[#2B7A92] text-white shadow">
            <Settings className="h-3.5 w-3.5 transition-transform duration-700 group-hover:rotate-180" />
          </span>
          <span className="text-sm font-semibold text-[#12395B]">{m.dept}</span>
        </div>

        {/* Divider */}
        <div className="relative my-6 flex items-center justify-center gap-3">
          <span className="h-px w-full max-w-[200px] bg-gradient-to-r from-transparent to-[#C5A15B]/70" />
          <Sparkles className="h-4 w-4 text-[#C5A15B]" />
          <span className="h-px w-full max-w-[200px] bg-gradient-to-l from-transparent to-[#C5A15B]/70" />
        </div>

        {/* Contact */}
        <div className="relative flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <ContactChip icon={Phone}>{m.contact}</ContactChip>
          <ContactChip icon={Mail} href={`mailto:${m.email}`}>
            {m.email}
          </ContactChip>
        </div>

        {/* Gold bottom edge */}
        <div className="pointer-events-none absolute inset-x-6 bottom-0 h-1 rounded-t-full bg-gradient-to-r from-transparent via-[#C5A15B] to-transparent" />
      </div>
    </div>
  );
}

/* ───────── Regular team card ───────── */

function TeamCard({ m }) {
  const initials = getInitials(m.name);

  return (
    <div className="shine-card group relative h-full rounded-3xl bg-gradient-to-br from-[#F7E3A8] via-[#C5A15B]/30 to-[#E6C677] p-[1.5px] shadow-[0_18px_45px_-20px_rgba(18,57,91,0.3)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_35px_65px_-20px_rgba(163,13,45,0.35)]">
      <div className="relative h-full overflow-hidden rounded-[calc(1.5rem-1.5px)] bg-gradient-to-br from-white via-[#FFFCF7] to-[#F7F0E0]">
        {/* Background decorations */}
        <div className="pointer-events-none absolute -left-12 -top-12 h-44 w-44 rounded-full bg-[#1D5B79]/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-8 top-0 h-40 w-40 rounded-full bg-[#C5A15B]/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 left-1/3 h-40 w-40 rounded-full bg-[#A30D2D]/[0.05] blur-3xl" />
        <DotGrid className="right-4 top-4 h-14 w-20 opacity-70" />
        <BuildingWatermark />
        {/* hover accent bar on left */}
        <div className="pointer-events-none absolute inset-y-6 left-0 w-1 rounded-r-full bg-gradient-to-b from-transparent via-[#C5A15B] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <div className="shine-bar pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/70 to-transparent" />

        <div className="relative flex h-full flex-col items-center gap-5 p-5 sm:flex-row sm:p-6">
          {/* Avatar block */}
          <div className="relative flex h-40 w-40 shrink-0 items-center justify-center">
            <div className="absolute inset-3 rounded-full bg-[#E6C677]/40 blur-xl" />
            {/* navy crescent */}
            <div className="absolute left-0 top-0 h-36 w-36 rounded-full bg-gradient-to-br from-[#12395B] via-[#1D5B79] to-[#2B7A92] shadow-[0_12px_30px_rgba(18,57,91,0.35)]" />
            {/* orbit ring */}
            <div
              className="spin-ring absolute inset-0.5 rounded-full border border-dashed border-[#C5A15B]/70"
              style={{ animation: "spinSlow 30s linear infinite" }}
            />
            <div
              className="spin-ring absolute inset-0.5"
              style={{ animation: "spinSlow 30s linear infinite" }}
            >
              <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C5A15B] shadow-[0_0_10px_#E6C677]" />
            </div>

            {/* gold double ring */}
            <div className="relative z-10 flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-br from-[#FFF1B8] via-[#C5A15B] to-[#8C6A22] p-[4px] shadow-[0_18px_35px_-8px_rgba(0,0,0,0.45)] transition-transform duration-500 group-hover:scale-105">
              <div className="flex h-full w-full items-center justify-center rounded-full bg-white p-1">
                {m.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={m.photo}
                    alt={`${m.name}, ${m.role}`}
                    width={128}
                    height={128}
                    loading="lazy"
                    className="h-full w-full rounded-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-[#2A050F] via-[#5E0A1F] to-[#A30D2D] font-serif text-2xl font-black text-[#F7E3A8] shadow-inner">
                    {initials}
                  </div>
                )}
              </div>
            </div>

            {/* laurel badge */}
            <div className="absolute bottom-0 left-0 z-20 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
              <LaurelBadge />
            </div>
          </div>

          {/* Details */}
          <div className="flex w-full min-w-0 flex-1 flex-col text-center sm:text-left">
            <h3 className="font-serif text-xl font-extrabold leading-tight tracking-tight text-[#0F2C4C] transition-colors duration-300 group-hover:text-[#A30D2D] sm:text-2xl">
              {m.name}
            </h3>

            {/* role pill with lines */}
            <div className="mt-2.5 flex items-center justify-center gap-2 sm:justify-start">
              <span className="hidden h-px w-5 bg-gradient-to-r from-transparent to-[#C5A15B] sm:block" />
              <span className="inline-block rounded-full bg-gradient-to-r from-[#F9DE8A] via-[#EDBF4A] to-[#D9A530] px-3.5 py-1 text-[11px] font-extrabold text-[#2A050F] shadow-[0_6px_14px_-5px_rgba(201,150,30,0.85)] ring-1 ring-white/70">
                {m.role}
              </span>
              <span className="hidden h-px flex-1 bg-gradient-to-r from-[#C5A15B] to-transparent sm:block" />
            </div>

            {/* department */}
            <div className="mt-3 flex items-center justify-center gap-2 sm:justify-start">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#12395B] to-[#2B7A92] text-white shadow-sm">
                <Settings className="h-3.5 w-3.5 transition-transform duration-700 group-hover:rotate-180" />
              </span>
              <span className="text-xs font-semibold text-[#12395B]">
                {m.dept}
              </span>
            </div>

            {/* divider */}
            <div className="my-3.5 h-px w-full bg-gradient-to-r from-[#C5A15B]/60 via-[#C5A15B]/30 to-transparent" />

            {/* contacts */}
            <div className="flex flex-col items-center gap-2 sm:items-start">
              <ContactChip icon={Phone} size="sm">
                {m.contact}
              </ContactChip>
              <ContactChip icon={Mail} href={`mailto:${m.email}`} size="sm">
                {m.email}
              </ContactChip>
            </div>
          </div>
        </div>

        {/* gold bottom edge */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-[#C5A15B] via-[#F7E3A8] to-[#C5A15B]" />
      </div>
    </div>
  );
}

export default async function PlacementTeamPage() {
  const [placementsData, collegeData, teamMembers] = await Promise.all([
    getPlacementsData(),
    getCollegeData(),
    getPlacementTeam(),
  ]);

  const spotlight = teamMembers.slice(0, 3);

  const stats = [
    { value: `${teamMembers.length}`, label: "Placement Officers", Icon: Users },
    { value: "250+", label: "Corporate Partners", Icon: Building2 },
    { value: "100%", label: "Drive Support", Icon: ShieldCheck },
  ];

  return (
    <>
      <style>{`
        @keyframes floaty { 0%,100% { transform: translateY(0) rotate(var(--r,0deg)); } 50% { transform: translateY(-10px) rotate(var(--r,0deg)); } }
        @keyframes spinSlow { to { transform: rotate(360deg); } }
        @keyframes shine { from { transform: translateX(-120%) skewX(-20deg); } to { transform: translateX(450%) skewX(-20deg); } }
        @keyframes riseIn { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
        .shine-card:hover .shine-bar { animation: shine 1.3s ease; }
        .rise { animation: riseIn .8s ease both; }
        @media (prefers-reduced-motion: reduce) {
          .shine-card:hover .shine-bar, .float-card, .spin-ring, .rise { animation: none !important; }
        }
      `}</style>

      {/* ═════════════ COMPACT PREMIUM HERO ═════════════ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#2A050F] via-[#5E0A1F] to-[#A30D2D]">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="pointer-events-none absolute -top-36 right-[-6rem] h-[420px] w-[420px] rounded-full bg-[#C5A15B]/30 blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-40 -left-24 h-[360px] w-[360px] rounded-full bg-[#E6C677]/15 blur-[110px]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E6C677] to-transparent" />

        <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-8 sm:px-6 lg:px-8 lg:pt-10">
          <nav className="rise mb-6 flex items-center gap-2 text-xs text-white/70">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 transition hover:text-white"
            >
              <Home className="h-3.5 w-3.5" /> Home
            </Link>
            <ChevronRight className="h-3 w-3 text-white/40" />
            <Link href="/placements" className="transition hover:text-white">
              Placements
            </Link>
            <ChevronRight className="h-3 w-3 text-white/40" />
            <span className="font-semibold text-[#E6C677]">Placement Team</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              <span className="rise inline-flex items-center gap-2 rounded-full border border-[#E6C677]/40 bg-[#E6C677]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#E6C677] backdrop-blur">
                <Sparkles className="h-3.5 w-3.5" />
                Corporate Relations
              </span>

              <h1
                className="rise font-serif text-3xl font-extrabold leading-[1.12] text-white sm:text-4xl lg:text-5xl"
                style={{ animationDelay: "0.1s" }}
              >
                Training &{" "}
                <span className="bg-gradient-to-r from-[#F7E3A8] via-[#E6C677] to-[#C5A15B] bg-clip-text italic text-transparent">
                  Placement Cell Team
                </span>
              </h1>

              <p
                className="rise max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base"
                style={{ animationDelay: "0.2s" }}
              >
                Dedicated officers, faculty branch coordinators, and corporate
                interface liaisons committed to student placement success.
              </p>

              <div
                className="rise flex flex-wrap items-center gap-4 pt-1"
                style={{ animationDelay: "0.3s" }}
              >
                <a
                  href="#team-directory"
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F7E3A8] to-[#C5A15B] px-6 py-3 text-sm font-extrabold text-[#2A050F] shadow-xl shadow-black/30 transition-all hover:-translate-y-0.5 hover:shadow-2xl"
                >
                  Meet the Team
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href="#crc-facilities"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition-all hover:bg-white/20"
                >
                  CRC Facilities
                </a>
              </div>

              <div
                className="rise grid max-w-lg grid-cols-1 min-[380px]:grid-cols-3 gap-3 pt-2"
                style={{ animationDelay: "0.4s" }}
              >
                {stats.map(({ value, label, Icon }) => (
                  <div
                    key={label}
                    className="rounded-2xl border border-white/15 bg-white/10 p-3.5 backdrop-blur-md"
                  >
                    <Icon className="mb-1.5 h-4 w-4 text-[#E6C677]" />
                    <div className="font-serif text-xl font-black text-white sm:text-2xl">
                      {value}
                    </div>
                    <div className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-white/65">
                      {label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative hidden h-[330px] lg:col-span-5 lg:block">
              <div
                className="spin-ring absolute left-1/2 top-1/2 h-[290px] w-[290px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#E6C677]/40"
                style={{ animation: "spinSlow 40s linear infinite" }}
              />
              <div className="absolute left-1/2 top-1/2 h-[200px] w-[200px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#E6C677]/20" />
              <div className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E6C677]/25 blur-3xl" />

              <div className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-3xl border border-[#E6C677]/50 bg-gradient-to-br from-[#F7E3A8] to-[#C5A15B] text-[#2A050F] shadow-2xl shadow-black/40">
                <Users className="h-9 w-9" />
              </div>

              {spotlight[0] && (
                <div
                  className="float-card absolute left-0 top-4 w-52 rounded-2xl border border-white/20 bg-white/15 p-3.5 shadow-2xl backdrop-blur-xl"
                  style={{ "--r": "-4deg", animation: "floaty 6s ease-in-out infinite" }}
                >
                  <div className="truncate text-xs font-bold text-white">
                    {spotlight[0].name}
                  </div>
                  <div className="truncate text-[10px] text-[#E6C677]">
                    {spotlight[0].dept}
                  </div>
                </div>
              )}
              {spotlight[1] && (
                <div
                  className="float-card absolute right-0 top-24 w-52 rounded-2xl border border-white/20 bg-white/15 p-3.5 shadow-2xl backdrop-blur-xl"
                  style={{ "--r": "3deg", animation: "floaty 7s ease-in-out 1s infinite" }}
                >
                  <div className="truncate text-xs font-bold text-white">
                    {spotlight[1].name}
                  </div>
                  <div className="truncate text-[10px] text-[#E6C677]">
                    {spotlight[1].dept}
                  </div>
                </div>
              )}
              {spotlight[2] && (
                <div
                  className="float-card absolute bottom-2 left-8 w-52 rounded-2xl border border-white/20 bg-white/15 p-3.5 shadow-2xl backdrop-blur-xl"
                  style={{ "--r": "-2deg", animation: "floaty 5.5s ease-in-out 0.5s infinite" }}
                >
                  <div className="truncate text-xs font-bold text-white">
                    {spotlight[2].name}
                  </div>
                  <div className="truncate text-[10px] text-[#E6C677]">
                    {spotlight[2].dept}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-transparent via-[#E6C677] to-transparent" />
      </section>

      {/* ═════════════ TEAM DIRECTORY ═════════════ */}
      <section
        id="team-directory"
        className="relative scroll-mt-4 overflow-hidden border-b border-[#C5A15B]/20 bg-[#FFFCF7] py-20"
      >
        {/* Background texture + glows */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "radial-gradient(circle, #C5A15B33 1px, transparent 1.2px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-[#C5A15B]/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-[-8rem] h-[380px] w-[380px] rounded-full bg-[#A30D2D]/5 blur-3xl" />
        <div className="pointer-events-none absolute left-[-8rem] top-1/3 h-[360px] w-[360px] rounded-full bg-[#12395B]/5 blur-3xl" />

        <div className="relative mx-auto w-full max-w-7xl space-y-14 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl space-y-4 text-center">
            <div className="flex items-center justify-center gap-3">
              <span className="h-px w-10 bg-[#C5A15B]" />
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#B08A3E]">
                Dedicated Team
              </span>
              <span className="h-px w-10 bg-[#C5A15B]" />
            </div>
            <h2 className="font-serif text-3xl font-semibold leading-tight text-[#12395B] sm:text-5xl">
              Corporate Relations Officers &{" "}
              <span className="italic text-[#B08A3E]">Branch Coordinators</span>
            </h2>
            <p className="text-sm leading-relaxed text-[#6B665F] sm:text-base">
              Our placement officers work closely with corporate human resource
              leaders to coordinate pre-placement talks, online technical
              evaluations, coding hackathons, and personal interview rounds on
              campus.
            </p>
            <div className="flex items-center justify-center gap-3 pt-2">
              <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#C5A15B]" />
              <Sparkles className="h-4 w-4 text-[#C5A15B]" />
              <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#C5A15B]" />
            </div>
          </div>

          {/* Team Grid - Featured First Card + Two Column Layout */}
          <div className="grid w-full grid-cols-1 gap-7 lg:grid-cols-2">
            {teamMembers.map((m, idx) => (
              <div key={idx} className={idx === 0 ? "lg:col-span-2" : "w-full"}>
                {idx === 0 ? <FeaturedTeamCard m={m} /> : <TeamCard m={m} />}
              </div>
            ))}
          </div>

          {/* Direct Placement Office Contact Details */}
          <div
            id="crc-facilities"
            className="relative scroll-mt-6 overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#2A050F] via-[#5E0A1F] to-[#A30D2D] p-8 shadow-[0_40px_80px_-30px_rgba(163,13,45,0.6)] sm:p-12"
          >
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
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E6C677] to-transparent" />

            <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="flex items-start gap-5">
                <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-[#E6C677] backdrop-blur sm:flex">
                  <MapPin className="h-7 w-7" />
                </div>
                <div className="space-y-2.5">
                  <h3 className="font-serif text-xl font-bold text-white sm:text-2xl">
                    Corporate Resource Centre Location & Facilities
                  </h3>
                  <p className="max-w-3xl text-xs leading-relaxed text-white/80 sm:text-sm">
                    <strong className="text-[#E6C677]">Location:</strong> Ground
                    Floor, Administrative Block, Global Square, Patan Bypass,
                    Raigwan, Jabalpur (M.P.) – 482002.
                    <br />
                    <strong className="text-[#E6C677]">
                      Facilities Available for Recruiter Panels:
                    </strong>{" "}
                    500-seat Placement Auditorium, 10 Personal Interview Rooms,
                    2 Air-conditioned Boardrooms, 180-terminal Computerized
                    Online Testing Lab, and Guest House Suites for visiting
                    corporate executives.
                  </p>
                </div>
              </div>

              <Link
                href="/placements/recruiters"
                className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-[#F7E3A8] to-[#C5A15B] px-7 py-3.5 text-sm font-extrabold text-[#2A050F] shadow-xl shadow-black/30 transition-all hover:-translate-y-0.5 hover:shadow-2xl"
              >
                Top Recruiters
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}