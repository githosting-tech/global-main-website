import Link from "next/link";
import {
  Trophy,
  TrendingUp,
  Building2,
  Users,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  ChevronRight,
  Award,
  Phone,
  Mail,
  GraduationCap,
  Home,
} from "lucide-react";
import { getPlacementsData } from "@/services/contentService";
import { getPageSeo } from "@/lib/seo/pageMetadata";
import Image from "next/image";

export const metadata = getPageSeo("/placements");

const highlightIcons = [Trophy, TrendingUp, Building2, Users];

function RecruiterCard({ rec }) {
  return (
    <div className="group flex w-[230px] shrink-0 flex-col justify-between rounded-2xl border border-[#C5A15B]/30 bg-white p-4 shadow-[0_12px_30px_-18px_rgba(163,13,45,0.35)] transition-all duration-300 hover:-translate-y-1 hover:border-[#A30D2D]/40 hover:shadow-[0_22px_40px_-18px_rgba(163,13,45,0.45)]">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#FBF3E2] to-[#F2E3BE] text-[#8C6A22] ring-1 ring-[#C5A15B]/40 transition-colors duration-300 group-hover:from-[#A30D2D] group-hover:to-[#720D27] group-hover:text-white">
          <Building2 className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <span className="block text-xs font-bold leading-tight text-[#242126]">
            {rec.name}
          </span>
          <span className="mt-0.5 block text-[10px] text-gray-500">
            {rec.category}
          </span>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between border-t border-dashed border-[#C5A15B]/40 pt-2.5">
        <span className="text-[11px] font-bold text-[#A30D2D]">
          {rec.package}
        </span>
        <Sparkles className="h-3 w-3 text-[#C5A15B]" />
      </div>
    </div>
  );
}

function MarqueeRow({ items, reverse = false, duration = 45 }) {
  return (
    <div
      className="overflow-hidden py-2"
      style={{
        WebkitMaskImage:
          "linear-gradient(to right, transparent, #000 9%, #000 91%, transparent)",
        maskImage:
          "linear-gradient(to right, transparent, #000 9%, #000 91%, transparent)",
      }}
    >
      <div
        className="flex w-max"
        style={{
          animation: `${reverse ? "mqRight" : "mqLeft"} ${duration}s linear infinite`,
        }}
        data-marquee
      >
        {[0, 1].map((copy) => (
          <div
            key={copy}
            className="flex shrink-0 gap-4 pr-4"
            aria-hidden={copy === 1}
          >
            {items.map((rec, i) => (
              <RecruiterCard key={`${copy}-${i}`} rec={rec} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default async function PlacementsPage() {
  const placementsData = await getPlacementsData();
  const recruiters = placementsData.topRecruiters.slice(0, 15);
  const half = Math.ceil(recruiters.length / 2);
  const rowA = recruiters.slice(0, half);
  const rowB = recruiters.slice(half);

  const highlights = placementsData.highlights.slice(0, 4);
  const spotlight = highlights.slice(0, 3);
  const heroStats = [
    { ...highlights[0], Icon: Trophy },
    { ...highlights[1], Icon: TrendingUp },
    { ...highlights[2], Icon: Building2 },
  ].filter((s) => s && s.value);

  return (
    <>
      <style>{`
        @keyframes mqLeft { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes mqRight { from { transform: translateX(-50%); } to { transform: translateX(0); } }
        @keyframes floaty { 0%,100% { transform: translateY(0) rotate(var(--r,0deg)); } 50% { transform: translateY(-12px) rotate(var(--r,0deg)); } }
        @keyframes spinSlow { to { transform: rotate(360deg); } }
        @keyframes riseIn { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
        [data-marquee]:hover { animation-play-state: paused !important; }
        .rise { animation: riseIn .8s ease both; }
        @media (prefers-reduced-motion: reduce) {
          [data-marquee], .float-card, .spin-ring, .rise { animation: none !important; }
        }
      `}</style>

      {/* ═════════════ UNIFIED PREMIUM HERO ═════════════ */}
      <header className="relative overflow-hidden bg-gradient-to-br from-[#2A050F] via-[#5E0A1F] to-[#A30D2D]">
        {/* Grid texture */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        {/* Glows */}
        <div className="pointer-events-none absolute -top-40 right-[-6rem] h-[520px] w-[520px] rounded-full bg-[#C5A15B]/30 blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-48 -left-24 h-[420px] w-[420px] rounded-full bg-[#E6C677]/15 blur-[110px]" />
        {/* Gold hairline */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E6C677] to-transparent" />

        <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-10 sm:px-6 lg:px-8 lg:pt-14">
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="rise mb-8 flex items-center gap-2 text-xs text-white/70"
          >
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
            <span className="font-semibold text-[#E6C677]">
              Overview & Records
            </span>
          </nav>

          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* LEFT: content */}
            <div className="space-y-7 lg:col-span-7">
              <span className="rise inline-flex items-center gap-2 rounded-full border border-[#E6C677]/40 bg-[#E6C677]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#E6C677] backdrop-blur">
                <Sparkles className="h-3.5 w-3.5" />
                Corporate Resource Centre
              </span>

              <h1
                className="rise font-serif text-4xl font-extrabold leading-[1.1] text-white sm:text-5xl lg:text-6xl"
                style={{ animationDelay: "0.1s" }}
              >
                Training &{" "}
                <span className="bg-gradient-to-r from-[#F7E3A8] via-[#E6C677] to-[#C5A15B] bg-clip-text italic text-transparent">
                  Placement Cell
                </span>
              </h1>

              <p
                className="rise max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg"
                style={{ animationDelay: "0.2s" }}
              >
                Bridging academic potential with Fortune 500 corporate
                recruiters, tech product enterprises, and core engineering
                giants.
              </p>

              <div
                className="rise flex flex-wrap items-center gap-4 pt-1"
                style={{ animationDelay: "0.3s" }}
              >
                <Link
                  href="/placements/statistics"
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F7E3A8] to-[#C5A15B] px-7 py-3.5 text-sm font-extrabold text-[#2A050F] shadow-xl shadow-black/30 transition-all hover:-translate-y-0.5 hover:shadow-2xl"
                >
                  Explore Placement Stats
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/placements/recruiters"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur transition-all hover:bg-white/20"
                >
                  Top Recruiters
                </Link>
              </div>

              {/* Stats */}
              <div
                className="rise grid max-w-xl grid-cols-1 min-[380px]:grid-cols-3 gap-3 pt-4"
                style={{ animationDelay: "0.4s" }}
              >
                {heroStats.map(({ value, label, Icon }) => (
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

            {/* RIGHT: visual composition */}
            <div className="relative hidden h-[420px] lg:col-span-5 lg:block">
              {/* Rotating gold ring */}
              <div
                className="spin-ring absolute left-1/2 top-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#E6C677]/40"
                style={{ animation: "spinSlow 40s linear infinite" }}
              />
              <div className="absolute left-1/2 top-1/2 h-[250px] w-[250px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#E6C677]/20" />
              <div className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E6C677]/25 blur-3xl" />

              {/* Center emblem */}
              <div className="absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-3xl border border-[#E6C677]/50 bg-gradient-to-br from-[#F7E3A8] to-[#C5A15B] text-[#2A050F] shadow-2xl shadow-black/40">
                <GraduationCap className="h-11 w-11" />
              </div>

              {/* Floating highlight cards */}
              {spotlight[0] && (
                <div
                  className="float-card absolute left-0 top-6 w-56 rounded-2xl border border-white/20 bg-white/15 p-4 shadow-2xl backdrop-blur-xl"
                  style={{
                    "--r": "-4deg",
                    animation: "floaty 6s ease-in-out infinite",
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E6C677]/25 text-[#E6C677]">
                      <Trophy className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-bold text-white">
                        {spotlight[0].label}
                      </div>
                      <div className="truncate text-[11px] text-white/65">
                        {spotlight[0].detail}
                      </div>
                    </div>
                  </div>
                  <div className="mt-3 border-t border-white/15 pt-2 font-serif text-lg font-black text-[#E6C677]">
                    {spotlight[0].value}
                  </div>
                </div>
              )}
              {spotlight[1] && (
                <div
                  className="float-card absolute right-0 top-28 w-56 rounded-2xl border border-white/20 bg-white/15 p-4 shadow-2xl backdrop-blur-xl"
                  style={{
                    "--r": "3deg",
                    animation: "floaty 7s ease-in-out 1s infinite",
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E6C677]/25 text-[#E6C677]">
                      <TrendingUp className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-bold text-white">
                        {spotlight[1].label}
                      </div>
                      <div className="truncate text-[11px] text-white/65">
                        {spotlight[1].detail}
                      </div>
                    </div>
                  </div>
                  <div className="mt-3 border-t border-white/15 pt-2 font-serif text-lg font-black text-[#E6C677]">
                    {spotlight[1].value}
                  </div>
                </div>
              )}
              {spotlight[2] && (
                <div
                  className="float-card absolute bottom-2 left-10 w-56 rounded-2xl border border-white/20 bg-white/15 p-4 shadow-2xl backdrop-blur-xl"
                  style={{
                    "--r": "-2deg",
                    animation: "floaty 5.5s ease-in-out 0.5s infinite",
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E6C677]/25 text-[#E6C677]">
                      <Building2 className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-bold text-white">
                        {spotlight[2].label}
                      </div>
                      <div className="truncate text-[11px] text-white/65">
                        {spotlight[2].detail}
                      </div>
                    </div>
                  </div>
                  <div className="mt-3 border-t border-white/15 pt-2 font-serif text-lg font-black text-[#E6C677]">
                    {spotlight[2].value}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom gold edge */}
        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-transparent via-[#E6C677] to-transparent" />
      </header>

      <section className="relative overflow-hidden border-b border-[#C5A15B]/20 bg-[#FFFCF7] py-20">
        {/* Ambient glows */}
        <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[#C5A15B]/15 blur-3xl" />
        <div className="pointer-events-none absolute left-[-10rem] top-[45%] h-[420px] w-[420px] rounded-full bg-[#A30D2D]/5 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-[-10rem] h-[420px] w-[420px] rounded-full bg-[#C5A15B]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl space-y-24 px-4 sm:px-6 lg:px-8">
          {/* Key 4 Highlights */}
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {placementsData.highlights.slice(0, 4).map((item, idx) => {
              const Icon = highlightIcons[idx % highlightIcons.length];
              return (
                <div
                  key={idx}
                  className="group relative overflow-hidden rounded-3xl border border-[#C5A15B]/30 bg-white/80 p-6 text-center shadow-[0_10px_40px_-15px_rgba(163,13,45,0.2)] backdrop-blur transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_25px_60px_-20px_rgba(163,13,45,0.35)]"
                >
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#C5A15B] to-transparent" />
                  <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#C5A15B]/15 text-[#B08A3E] transition-colors duration-300 group-hover:bg-[#A30D2D] group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="block bg-gradient-to-br from-[#A30D2D] to-[#5E0A1F] bg-clip-text font-serif text-2xl font-black text-transparent sm:text-4xl">
                    {item.value}
                  </span>
                  <span className="mt-1.5 block text-xs font-bold text-[#242126]">
                    {item.label}
                  </span>
                  <span className="mt-0.5 block text-[11px] text-gray-500">
                    {item.detail}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Overview & TPO Head Message */}
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="h-px w-10 bg-[#C5A15B]" />
                <span className="block text-xs font-bold uppercase tracking-[0.2em] text-[#B08A3E]">
                  Corporate Relations Overview
                </span>
              </div>
              <h2 className="font-serif text-3xl font-extrabold leading-tight text-[#12395B] sm:text-4xl">
                {placementsData.overview.tagline}
              </h2>
              <p className="text-sm leading-relaxed text-[#6B665F]">
                {placementsData.overview.description}
              </p>
              <p className="rounded-2xl border border-[#C5A15B]/30 bg-white/70 p-5 text-sm leading-relaxed text-[#6B665F] shadow-sm">
                Our campus infrastructure includes a dedicated{" "}
                <strong className="text-[#242126]">Placement Auditorium</strong>{" "}
                with a seating capacity of 500+ candidates, 10 air-conditioned
                personal interview cubicles, computerized online testing labs
                with 180+ terminals, and executive boardrooms for corporate HR
                panels.
              </p>

              {/* Package Bands Grid */}
              <div className="space-y-4 pt-2">
                <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-gray-500">
                  <Award className="h-4 w-4 text-[#C5A15B]" />
                  Annual Placement Distribution
                </h3>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {placementsData.packageBands.map((band, bIdx) => (
                    <div
                      key={bIdx}
                      className="relative overflow-hidden rounded-2xl border border-[#C5A15B]/30 bg-white p-4 text-center shadow-[0_8px_30px_-15px_rgba(0,0,0,0.15)] transition-all duration-300 hover:-translate-y-1 hover:border-[#A30D2D]/40"
                    >
                      <span className="block font-serif text-lg font-black text-[#A30D2D]">
                        {band.count}
                      </span>
                      <span className="mt-0.5 block text-xs font-semibold text-[#242126]">
                        {band.range}
                      </span>
                      <span className="mt-1.5 inline-block rounded-full bg-[#C5A15B]/15 px-2 py-0.5 text-[10px] font-semibold text-[#8C6A22]">
                        {band.badge}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* TPO Head Card */}
            <div className="relative lg:col-span-5">
              <div className="absolute -inset-1 rounded-[2rem] bg-gradient-to-br from-[#C5A15B]/50 via-transparent to-[#A30D2D]/30 blur-sm" />
              <div className="relative space-y-5 overflow-hidden rounded-[2rem] border border-[#C5A15B]/40 bg-gradient-to-b from-white to-[#FBF6EE] p-8 shadow-[0_30px_70px_-30px_rgba(163,13,45,0.4)]">
                <div className="flex items-center gap-4">
                  <div className="relative h-[72px] w-[72px] shrink-0 overflow-hidden rounded-2xl shadow-lg ring-4 ring-[#C5A15B]/30">
                    <Image
                      src={placementsData.overview.tpoHead.image}
                      alt={placementsData.overview.tpoHead.name}
                      fill
                      sizes="72px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-[#B08A3E]">
                      Training & Corporate Relations
                    </span>
                    <h3 className="font-serif text-lg font-bold text-[#242126]">
                      {placementsData.overview.tpoHead.name}
                    </h3>
                    <span className="block text-xs font-medium text-[#A30D2D]">
                      {placementsData.overview.tpoHead.title}
                    </span>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#C5A15B]/25 bg-white p-5 font-serif text-xs italic leading-relaxed text-[#5E5A63] shadow-sm">
                  “{placementsData.overview.tpoHead.message}”
                </div>

                <div className="space-y-3 border-t border-[#C5A15B]/25 pt-5 text-xs text-gray-600">
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#A30D2D]/10 text-[#A30D2D]">
                      <Phone className="h-3.5 w-3.5" />
                    </span>
                    <div>
                      <strong>Desk Phone:</strong>{" "}
                      {placementsData.overview.tpoHead.phone}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#A30D2D]/10 text-[#A30D2D]">
                      <Mail className="h-3.5 w-3.5" />
                    </span>
                    <div>
                      <strong>Corporate Email:</strong>{" "}
                      <a
                        href={`mailto:${placementsData.overview.tpoHead.email}`}
                        className="font-bold text-[#A30D2D] hover:underline"
                      >
                        {placementsData.overview.tpoHead.email}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Recruiters Carousel */}
          <div className="space-y-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <div className="flex items-center gap-3">
                  <span className="h-px w-10 bg-[#C5A15B]" />
                  <span className="block text-xs font-bold uppercase tracking-[0.2em] text-[#B08A3E]">
                    Visiting Companies
                  </span>
                </div>
                <h3 className="mt-2 font-serif text-3xl font-semibold text-[#12395B] sm:text-4xl">
                  Top Corporate Recruiters
                </h3>
              </div>
              <Link
                href="/placements/recruiters"
                className="group inline-flex w-fit items-center gap-2 rounded-full border border-[#C5A15B] bg-white px-5 py-2.5 text-xs font-bold text-[#A30D2D] shadow-sm transition-all hover:bg-[#A30D2D] hover:text-white hover:shadow-lg"
              >
                View Complete Recruiter Directory
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="space-y-3">
              <MarqueeRow items={rowA} duration={50} />
              {rowB.length > 0 && (
                <MarqueeRow items={rowB} reverse duration={55} />
              )}
            </div>
          </div>

          {/* Quick Subpage Navigation Links */}
          <div className="grid grid-cols-1 gap-6 pt-2 sm:grid-cols-3">
            {[
              {
                href: "/placements/statistics",
                title: "Placement Statistics",
                desc: "Deep dive into year-wise recruitment packages, highest offers, and branch records.",
                Icon: TrendingUp,
              },
              {
                href: "/placements/training",
                title: "CRT Skill Roadmap",
                desc: "Explore the 4-phase campus recruitment training modules and aptitude prep.",
                Icon: CheckCircle2,
              },
              {
                href: "/placements/team",
                title: "Placement Cell Team",
                desc: "Contact training coordinators, faculty branch in-charges, and student leads.",
                Icon: Users,
              },
            ].map(({ href, title, desc, Icon }) => (
              <Link
                key={href}
                href={href}
                className="group relative space-y-3 overflow-hidden rounded-3xl border border-[#C5A15B]/30 bg-white p-7 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.2)] transition-all duration-500 hover:-translate-y-2 hover:border-[#A30D2D]/40 hover:shadow-[0_30px_60px_-25px_rgba(163,13,45,0.4)]"
              >
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#C5A15B]/10 transition-transform duration-500 group-hover:scale-150" />
                <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#A30D2D] to-[#720D27] text-white shadow-md">
                  <Icon className="h-5 w-5" />
                </div>
                <h4 className="relative flex items-center justify-between font-serif text-lg font-bold text-[#242126] transition-colors group-hover:text-[#A30D2D]">
                  <span>{title}</span>
                  <ChevronRight className="h-5 w-5 text-[#C5A15B] transition-transform duration-300 group-hover:translate-x-1" />
                </h4>
                <p className="relative text-xs leading-relaxed text-[#77727A]">
                  {desc}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
