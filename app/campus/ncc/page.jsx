import Link from "next/link";
import { getNccData } from "@/services/contentService";
import {
  ShieldCheck,
  Award,
  CheckCircle2,
  Target,
  Medal,
  Compass,
  HeartHandshake,
  Camera,
  UserCheck,
  Sparkles,
  Home,
  ChevronRight,
  ArrowRight,
  Star,
} from "lucide-react";
import { getPageSeo } from "@/lib/seo/pageMetadata";

export const metadata = getPageSeo("/campus/ncc");

export default async function NccPage() {
  const nccData = await getNccData();
  const heroPills = [
    {
      value: "1 MP",
      label: "Armored Squadron",
      Icon: ShieldCheck,
      pos: "left-4 top-6 sm:left-8",
      delay: "0s",
    },
    {
      value: nccData.overview.motto,
      label: "Core Motto",
      Icon: Star,
      pos: "left-0 bottom-6 sm:left-4",
      delay: "0.8s",
    },
    {
      value: `${nccData.defenseVacancies.length} Forces`,
      label: "Reserved Vacancies",
      Icon: Target,
      pos: "right-2 bottom-10 sm:right-6",
      delay: "1.4s",
    },
  ];

  return (
    <>
      <style>{`
        @keyframes shine { from { transform: translateX(-120%) skewX(-20deg); } to { transform: translateX(300%) skewX(-20deg); } }
        @keyframes riseIn { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulseGlow { 0%, 100% { opacity: 0.45; transform: scale(1); } 50% { opacity: 0.75; transform: scale(1.06); } }
        @keyframes floatPill { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-6px); } }
        @keyframes spinSlow { to { transform: rotate(360deg); } }
        .shine-card:hover .shine-bar { animation: shine 1.2s ease; }
        .rise { animation: riseIn .75s ease both; }
        .pulse-glow { animation: pulseGlow 5s ease-in-out infinite; }
        .float-pill { animation: floatPill 5s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .shine-card:hover .shine-bar, .rise, .pulse-glow, .float-pill { animation: none !important; }
        }
      `}</style>

      {/* ═════════════ CHAMFERED RADAR HERO (COMPACT) ═════════════ */}
      <div className="bg-[#FFFCF7] px-3 pt-4 sm:px-6 lg:px-8">
        <section
          className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl border border-[#C5A15B]/50 md:rounded-none md:border-0 md:[clip-path:polygon(28px_0%,calc(100%-28px)_0%,100%_28px,100%_calc(100%-26px),62%_calc(100%-26px),56%_100%,0%_100%,0%_28px)] bg-gradient-to-br from-[#3D0411] via-[#680A21] to-[#1A0812] text-white shadow-[0_25px_60px_-20px_rgba(77,7,25,0.55)]"
        >
          {/* Gold chamfered border overlay */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 420"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 z-20 hidden h-full w-full md:block"
          >
            <polygon
              points="28,1 1172,1 1199,28 1199,393 744,393 672,419 1,419 1,28"
              fill="none"
              stroke="url(#nccHeroGold)"
              strokeWidth="2.5"
            />
            <defs>
              <linearGradient id="nccHeroGold" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F7E3A8" />
                <stop offset="50%" stopColor="#C5A15B" />
                <stop offset="100%" stopColor="#E6C677" />
              </linearGradient>
            </defs>
          </svg>

          {/* Subtle dot-grid texture */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "radial-gradient(#E6C677 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />

          {/* Ambient glows */}
          <div className="pulse-glow pointer-events-none absolute -right-16 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-[#E11D48]/25 blur-[100px]" />
          <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-[#C5A15B]/20 blur-[90px]" />

          <div className="relative z-10 px-6 pb-12 pt-6 sm:px-10 lg:px-14 lg:pb-14 lg:pt-8">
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
              <span className="font-semibold text-[#E6C677]">NCC Unit</span>
            </nav>

            <div className="grid items-center gap-8 lg:grid-cols-12">
              {/* LEFT: Title, Divider & CTAs */}
              <div className="space-y-4 lg:col-span-7">
                <span className="rise inline-flex items-center gap-2 rounded-full border border-[#E6C677]/35 bg-white/5 px-4 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-[#F7E3A8] backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-[#F43F5E] shadow-[0_0_10px_#F43F5E]" />
                  National Pride • {nccData.overview.unitName}
                </span>

                <h1
                  className="rise font-serif text-3xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-4xl lg:text-5xl"
                  style={{ animationDelay: "0.1s" }}
                >
                  National Cadet Corps{" "}
                  <span className="block bg-gradient-to-r from-[#F7E3A8] via-[#FDA4AF] to-[#E6C677] bg-clip-text text-transparent">
                    (NCC Unit)
                  </span>
                </h1>

                {/* Subtle divider line */}
                <div
                  className="rise flex items-center gap-3"
                  style={{ animationDelay: "0.15s" }}
                >
                  <span className="h-px w-24 bg-gradient-to-r from-[#E6C677] to-transparent" />
                  <Sparkles className="h-3.5 w-3.5 text-[#E6C677]/80" />
                  <span className="h-px w-36 bg-gradient-to-r from-[#E6C677]/40 to-transparent" />
                </div>

                <p
                  className="rise max-w-xl text-sm leading-relaxed text-white/80 sm:text-base"
                  style={{ animationDelay: "0.2s" }}
                >
                  Affiliated to {nccData.overview.unitName} —{" "}
                  {nccData.overview.intake}
                </p>

                <div
                  className="rise flex flex-wrap items-center gap-3.5 pt-1"
                  style={{ animationDelay: "0.3s" }}
                >
                  <a
                    href="#defense-vacancies"
                    className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E11D48] to-[#BE123C] px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-white shadow-[0_10px_25px_-5px_rgba(225,29,72,0.6)] transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-5px_rgba(225,29,72,0.8)] sm:text-sm"
                  >
                    Defense Pathways
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                  <a
                    href="#ncc-gallery"
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-md transition-all hover:bg-white/20 sm:text-sm"
                  >
                    NCC Moments ({nccData.achievements.length}+ Cadets)
                  </a>
                </div>
              </div>

              {/* RIGHT: Concentric Radar Rings + Glowing Emblem + Floating Pills */}
              <div className="relative hidden h-[260px] lg:col-span-5 lg:block">
                {/* Concentric radar rings */}
                <div className="absolute left-1/2 top-1/2 h-[250px] w-[250px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" />
                <div
                  className="absolute left-1/2 top-1/2 h-[190px] w-[190px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#E6C677]/30"
                  style={{ animation: "spinSlow 45s linear infinite" }}
                />
                <div className="absolute left-1/2 top-1/2 h-[130px] w-[130px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/15" />

                {/* Central glowing orb */}
                <div className="pulse-glow absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-br from-[#FB7185] via-[#E11D48] to-[#9F1239] shadow-[0_0_45px_rgba(225,29,72,0.75)] ring-4 ring-white/15">
                  <ShieldCheck className="h-11 w-11 text-white drop-shadow" />
                </div>

                {/* Floating glassmorphic pills */}
                {heroPills.map(({ value, label, Icon, pos, delay }) => (
                  <div
                    key={label}
                    className={`float-pill absolute ${pos} flex items-center gap-2.5 rounded-2xl border border-white/20 bg-white/10 px-3.5 py-2 shadow-xl backdrop-blur-md`}
                    style={{ animationDelay: delay }}
                  >
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#E6C677]/20 text-[#F7E3A8]">
                      <Icon className="h-3.5 w-3.5" />
                    </div>
                    <div>
                      <div className="text-xs font-extrabold leading-tight text-white">
                        {value}
                      </div>
                      <div className="text-[10px] font-medium text-white/70">
                        {label}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ═════════════ MAIN NCC CONTENT ═════════════ */}
      <section className="relative overflow-hidden border-b border-[#C5A15B]/20 bg-[#FFFCF7] py-20">
        <div className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-[#C5A15B]/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-[-8rem] h-[380px] w-[380px] rounded-full bg-[#A30D2D]/5 blur-3xl" />

        <div className="relative mx-auto max-w-7xl space-y-20 px-4 sm:px-6 lg:px-8">
          {/* Regiment Overview Banner */}
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#2A050F] via-[#5E0A1F] to-[#A30D2D] p-8 text-white shadow-[0_35px_75px_-30px_rgba(163,13,45,0.6)] sm:p-11">
            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#C5A15B]/30 blur-3xl" />
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.06]"
              style={{
                backgroundImage:
                  "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
                backgroundSize: "36px 36px",
              }}
            />
            <div className="relative max-w-3xl space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full bg-gradient-to-r from-[#F7E3A8] to-[#C5A15B] px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#2A050F]">
                  {nccData.overview.unitName}
                </span>
                <span className="rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur">
                  Motto: {nccData.overview.motto}
                </span>
              </div>
              <h2 className="font-serif text-2xl font-black tracking-tight text-white sm:text-4xl">
                Discipline, Valor &{" "}
                <span className="bg-gradient-to-r from-[#F7E3A8] via-[#E6C677] to-[#C5A15B] bg-clip-text italic text-transparent">
                  Unwavering Patriotism
                </span>
              </h2>
              <p className="text-xs leading-relaxed text-white/90 sm:text-sm">
                {nccData.overview.description}
              </p>
              <p className="pt-1 text-xs font-semibold text-[#E6C677]">
                {nccData.overview.mottoDetails}
              </p>
            </div>
          </div>

          {/* ANO Spotlight */}
          <div className="shine-card group relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#E6C677] via-[#C5A15B]/30 to-[#E6C677] p-[1.5px] shadow-[0_20px_50px_-20px_rgba(18,57,91,0.25)]">
            <div className="relative flex flex-col items-center gap-8 overflow-hidden rounded-[calc(2rem-1.5px)] bg-gradient-to-br from-white via-[#FFFCF7] to-[#F7F0E0] p-7 sm:p-9 md:flex-row">
              <div className="shine-bar pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/70 to-transparent" />

              <div className="relative h-40 w-40 shrink-0 overflow-hidden rounded-3xl border-2 border-[#C5A15B] bg-gray-200 shadow-lg ring-4 ring-[#C5A15B]/20 sm:h-44 sm:w-44">
                <img
                  src={nccData.anoProfile.photo}
                  alt={`${nccData.anoProfile.name}, ${nccData.anoProfile.rank}`}
                  width={176}
                  height={176}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="relative space-y-3 text-center md:text-left">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#A30D2D]">
                  <UserCheck className="h-4 w-4" />
                  Associate NCC Officer (ANO)
                </div>
                <h3 className="font-serif text-2xl font-bold text-[#12395B] sm:text-3xl">
                  {nccData.anoProfile.name}
                </h3>
                <p className="text-xs font-semibold text-[#B08A3E]">
                  {nccData.anoProfile.rank} • {nccData.anoProfile.qualifications}
                </p>
                <p className="max-w-3xl text-xs leading-relaxed text-[#6B665F] sm:text-sm">
                  {nccData.anoProfile.bio}
                </p>
                <span className="inline-block rounded-full border border-[#C5A15B]/40 bg-white px-4 py-1 text-[11px] font-bold text-[#12395B] shadow-sm">
                  Commissioned: {nccData.anoProfile.commissionedDate}
                </span>
              </div>
            </div>
          </div>

          {/* Defense Vacancies for 'C' Certificate Holders */}
          <div id="defense-vacancies" className="scroll-mt-6 space-y-8">
            <div className="mx-auto max-w-2xl space-y-3 text-center">
              <div className="flex items-center justify-center gap-3">
                <span className="h-px w-10 bg-[#C5A15B]" />
                <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#B08A3E]">
                  Career Pathways
                </span>
                <span className="h-px w-10 bg-[#C5A15B]" />
              </div>
              <h2 className="font-serif text-3xl font-semibold leading-tight text-[#12395B] sm:text-4xl">
                Reserved Defense Vacancies for{" "}
                <span className="italic text-[#B08A3E]">
                  'C' Certificate Holders
                </span>
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {nccData.defenseVacancies.map((item, idx) => (
                <div
                  key={idx}
                  className="shine-card group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#C5A15B]/30 bg-white p-6 shadow-[0_12px_40px_-20px_rgba(0,0,0,0.22)] transition-all duration-500 hover:-translate-y-2 hover:border-[#A30D2D]/40 hover:shadow-[0_30px_60px_-25px_rgba(163,13,45,0.4)]"
                >
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#C5A15B] to-transparent opacity-60 transition-opacity group-hover:opacity-100" />
                  <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#C5A15B]/10 transition-transform duration-500 group-hover:scale-150" />
                  <div className="shine-bar pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/60 to-transparent" />

                  <div className="relative space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="font-serif text-lg font-bold text-[#12395B] transition-colors group-hover:text-[#A30D2D]">
                        {item.force}
                      </h3>
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#FBF3E2] to-[#F2E3BE] text-[#8C6A22] ring-1 ring-[#C5A15B]/40">
                        <ShieldCheck className="h-4 w-4" />
                      </div>
                    </div>
                    <p className="inline-block rounded-full bg-[#F9EDEF] px-3 py-1 text-xs font-bold text-[#A30D2D]">
                      {item.vacancies}
                    </p>
                    <p className="text-xs leading-relaxed text-[#6B665F]">
                      {item.details}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Camps & Community Outreach */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="shine-card group relative overflow-hidden rounded-3xl border border-[#C5A15B]/30 bg-white p-7 shadow-[0_12px_40px_-20px_rgba(0,0,0,0.2)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#C5A15B] to-transparent opacity-60 transition-opacity group-hover:opacity-100" />
              <div className="shine-bar pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/60 to-transparent" />

              <div className="relative space-y-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#FBF3E2] to-[#F2E3BE] text-[#A30D2D] ring-1 ring-[#C5A15B]/40">
                    <Compass className="h-5 w-5" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-[#12395B]">
                    NCC Camps Attended
                  </h3>
                </div>
                <p className="text-xs text-[#6B665F]">
                  Organized under {nccData.camps.categories.join(" and ")}.
                </p>
                <div className="flex flex-wrap gap-2">
                  {nccData.camps.attendedCamps.map((camp, idx) => (
                    <span
                      key={idx}
                      className="rounded-xl border border-[#C5A15B]/30 bg-[#FFFCF7] px-3.5 py-1.5 text-xs font-semibold text-[#12395B]"
                    >
                      {camp}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="shine-card group relative overflow-hidden rounded-3xl border border-[#C5A15B]/30 bg-white p-7 shadow-[0_12px_40px_-20px_rgba(0,0,0,0.2)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#C5A15B] to-transparent opacity-60 transition-opacity group-hover:opacity-100" />
              <div className="shine-bar pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/60 to-transparent" />

              <div className="relative space-y-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#FBF3E2] to-[#F2E3BE] text-[#A30D2D] ring-1 ring-[#C5A15B]/40">
                    <HeartHandshake className="h-5 w-5" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-[#12395B]">
                    Community Development & Social Drives
                  </h3>
                </div>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {nccData.communityActivities.map((act, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 rounded-xl border border-[#C5A15B]/30 bg-[#FFFCF7] px-3 py-2 text-xs font-medium text-[#12395B]"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#A30D2D]" />
                      <span>{act}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Certificate Pathways */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Award className="h-5 w-5 text-[#A30D2D]" />
              <h3 className="font-serif text-2xl font-bold text-[#12395B]">
                NCC Certificate Examinations
              </h3>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {nccData.certificates.map((cert, idx) => (
                <div
                  key={idx}
                  className="shine-card group relative overflow-hidden rounded-3xl border border-[#C5A15B]/30 bg-white p-6 shadow-[0_12px_40px_-20px_rgba(0,0,0,0.2)] transition-all duration-300 hover:-translate-y-1 hover:border-[#A30D2D]/40"
                >
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#C5A15B] to-transparent opacity-60 transition-opacity group-hover:opacity-100" />
                  <div className="shine-bar pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/60 to-transparent" />

                  <div className="relative space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-lg font-bold text-[#A30D2D]">
                        {cert.title}
                      </span>
                      <span className="rounded-full bg-[#C5A15B]/20 px-3 py-0.5 text-[11px] font-bold text-[#8C6A22]">
                        {cert.year}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-[#6B665F]">
                      {cert.criteria}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Star Cadets & Achievements Table */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Medal className="h-5 w-5 text-[#A30D2D]" />
              <h3 className="font-serif text-2xl font-bold text-[#12395B]">
                Distinguished Cadets & National Achievements
              </h3>
            </div>
            <div className="overflow-hidden rounded-3xl border border-[#C5A15B]/30 bg-white shadow-[0_12px_40px_-20px_rgba(0,0,0,0.22)]">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-gradient-to-r from-[#2A050F] via-[#5E0A1F] to-[#A30D2D] text-[10px] font-bold uppercase tracking-wider text-white sm:text-xs">
                      <th className="px-4 py-4">#</th>
                      <th className="px-4 py-4">Cadet Name</th>
                      <th className="px-4 py-4">Rank</th>
                      <th className="px-4 py-4">Branch</th>
                      <th className="px-4 py-4">Achievement</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#C5A15B]/20">
                    {nccData.achievements.map((row) => (
                      <tr
                        key={row.srNo}
                        className="transition-colors hover:bg-[#FFFCF7]"
                      >
                        <td className="px-4 py-3.5 font-medium text-[#77727A]">
                          {row.srNo}
                        </td>
                        <td className="px-4 py-3.5 font-serif font-bold text-[#12395B]">
                          {row.name}
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="rounded-full bg-[#C5A15B]/20 px-2.5 py-0.5 text-[11px] font-bold text-[#8C6A22]">
                            {row.rank}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-[#6B665F]">
                          {row.branch}
                        </td>
                        <td className="px-4 py-3.5 text-[#12395B]">
                          {row.achievement}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Attractive Photo Gallery */}
          <div id="ncc-gallery" className="scroll-mt-6 space-y-6">
            <div className="flex items-center gap-3">
              <Camera className="h-5 w-5 text-[#A30D2D]" />
              <h3 className="font-serif text-2xl font-bold text-[#12395B]">
                NCC Moments & Gallery
              </h3>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {nccData.gallery.map((photo, idx) => (
                <div
                  key={idx}
                  className="group relative aspect-[4/3] overflow-hidden rounded-3xl border border-[#C5A15B]/30 bg-gray-100 shadow-[0_12px_40px_-20px_rgba(0,0,0,0.25)]"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    width={800}
                    height={600}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/80 via-black/20 to-transparent p-5">
                    <span className="mb-1.5 w-fit rounded-full bg-gradient-to-r from-[#F7E3A8] to-[#C5A15B] px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#2A050F]">
                      {photo.tag}
                    </span>
                    <p className="font-serif text-sm font-semibold text-white">
                      {photo.caption}
                    </p>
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