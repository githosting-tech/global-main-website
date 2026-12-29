import Link from "next/link";
import {
  Trophy,
  TrendingUp,
  Award,
  BarChart3,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Home,
  ChevronRight,
} from "lucide-react";
import { getPlacementsData } from "@/services/contentService";
import { getPageSeo } from "@/lib/seo/pageMetadata";

export const metadata = getPageSeo("/placements/statistics");

function MarqueeRow({ items, reverse = false, duration = 40 }) {
  return (
    <div
      className="overflow-hidden py-1.5"
      style={{
        WebkitMaskImage:
          "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
        maskImage:
          "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
      }}
    >
      <div
        data-marquee
        className="flex w-max"
        style={{
          animation: `${reverse ? "mqRight" : "mqLeft"} ${duration}s linear infinite`,
        }}
      >
        {[0, 1].map((copy) => (
          <div
            key={copy}
            className="flex shrink-0 gap-3 pr-3"
            aria-hidden={copy === 1}
          >
            {items.map((item, i) => (
              <div
                key={`${copy}-${i}`}
                className="flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-5 py-2.5 backdrop-blur-md"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#E6C677]" />
                <span className="whitespace-nowrap text-sm font-semibold text-white/90">
                  {item.branch}
                </span>
                <span className="whitespace-nowrap text-xs font-bold text-[#E6C677]">
                  {item.highest}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default async function PlacementStatisticsPage() {
  const placementsData = await getPlacementsData();
  const branchStats = [
    { branch: "Computer Science & Engineering", eligible: "160+", placed: "96%", highest: "₹46.71 LPA", avg: "₹5.2 LPA" },
    { branch: "CSE (AI & Machine Learning)", eligible: "55+", placed: "94%", highest: "₹24.0 LPA", avg: "₹5.4 LPA" },
    { branch: "Electronics & Communication (ECE)", eligible: "50+", placed: "88%", highest: "₹12.0 LPA", avg: "₹4.6 LPA" },
    { branch: "Civil Engineering", eligible: "45+", placed: "82%", highest: "₹7.5 LPA", avg: "₹4.2 LPA" },
    { branch: "Mechanical Engineering", eligible: "50+", placed: "84%", highest: "₹8.0 LPA", avg: "₹4.3 LPA" },
    { branch: "Master of Business Administration (MBA)", eligible: "110+", placed: "90%", highest: "₹10.5 LPA", avg: "₹4.8 LPA" },
  ];

  const highlights = placementsData.highlights.slice(0, 4);
  const spotlight = highlights.slice(0, 3);
  const half = Math.ceil(branchStats.length / 2);
  const rowA = branchStats.slice(0, half);
  const rowB = branchStats.slice(half);

  const heroStats = [
    { ...highlights[0], Icon: Trophy },
    { ...highlights[1], Icon: TrendingUp },
    { ...highlights[2], Icon: BarChart3 },
  ].filter((s) => s && s.value);

  return (
    <>
      <style>{`
        @keyframes mqLeft { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes mqRight { from { transform: translateX(-50%); } to { transform: translateX(0); } }
        @keyframes floaty { 0%,100% { transform: translateY(0) rotate(var(--r,0deg)); } 50% { transform: translateY(-12px) rotate(var(--r,0deg)); } }
        @keyframes spinSlow { to { transform: rotate(360deg); } }
        @keyframes shine { from { transform: translateX(-120%) skewX(-20deg); } to { transform: translateX(260%) skewX(-20deg); } }
        @keyframes riseIn { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
        [data-marquee]:hover { animation-play-state: paused !important; }
        .shine-card:hover .shine-bar { animation: shine 1.1s ease; }
        .rise { animation: riseIn .8s ease both; }
        @media (prefers-reduced-motion: reduce) {
          [data-marquee], .shine-card:hover .shine-bar, .float-card, .spin-ring, .rise { animation: none !important; }
        }
      `}</style>

      {/* ═════════════ UNIFIED PREMIUM HERO ═════════════ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#2A050F] via-[#5E0A1F] to-[#A30D2D]">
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
        {/* Gold hairlines */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E6C677] to-transparent" />

        <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-10 sm:px-6 lg:px-8 lg:pt-14">
          {/* Breadcrumbs */}
          <nav className="rise mb-8 flex items-center gap-2 text-xs text-white/70">
            <Link href="/" className="inline-flex items-center gap-1.5 transition hover:text-white">
              <Home className="h-3.5 w-3.5" /> Home
            </Link>
            <ChevronRight className="h-3 w-3 text-white/40" />
            <Link href="/placements" className="transition hover:text-white">
              Placements
            </Link>
            <ChevronRight className="h-3 w-3 text-white/40" />
            <span className="font-semibold text-[#E6C677]">Placement Statistics</span>
          </nav>

          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* LEFT: content */}
            <div className="space-y-7 lg:col-span-7">
              <span className="rise inline-flex items-center gap-2 rounded-full border border-[#E6C677]/40 bg-[#E6C677]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#E6C677] backdrop-blur">
                <Sparkles className="h-3.5 w-3.5" />
                Placement Metrics
              </span>

              <h1
                className="rise font-serif text-4xl font-extrabold leading-[1.1] text-white sm:text-5xl lg:text-6xl"
                style={{ animationDelay: "0.1s" }}
              >
                Placement Statistics &{" "}
                <span className="bg-gradient-to-r from-[#F7E3A8] via-[#E6C677] to-[#C5A15B] bg-clip-text italic text-transparent">
                  Performance Trends
                </span>
              </h1>

              <p
                className="rise max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg"
                style={{ animationDelay: "0.2s" }}
              >
                Transparent, verified placement metrics documenting highest CTC
                packages, average salary trends, and recruiter volume.
              </p>

              <div
                className="rise flex flex-wrap items-center gap-4 pt-1"
                style={{ animationDelay: "0.3s" }}
              >
                <a
                  href="#statistics"
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F7E3A8] to-[#C5A15B] px-7 py-3.5 text-sm font-extrabold text-[#2A050F] shadow-xl shadow-black/30 transition-all hover:-translate-y-0.5 hover:shadow-2xl"
                >
                  Explore Records
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <Link
                  href="/placements/recruiters"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur transition-all hover:bg-white/20"
                >
                  View Top Recruiters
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
                <Trophy className="h-11 w-11" />
              </div>

              {/* Floating highlight cards (real data) */}
              {spotlight[0] && (
                <div
                  className="float-card absolute left-0 top-6 w-56 rounded-2xl border border-white/20 bg-white/15 p-4 shadow-2xl backdrop-blur-xl"
                  style={{ "--r": "-4deg", animation: "floaty 6s ease-in-out infinite" }}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E6C677]/25 text-[#E6C677]">
                      <Award className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-bold text-white">{spotlight[0].label}</div>
                      <div className="truncate text-[11px] text-white/65">{spotlight[0].detail}</div>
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
                  style={{ "--r": "3deg", animation: "floaty 7s ease-in-out 1s infinite" }}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E6C677]/25 text-[#E6C677]">
                      <TrendingUp className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-bold text-white">{spotlight[1].label}</div>
                      <div className="truncate text-[11px] text-white/65">{spotlight[1].detail}</div>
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
                  style={{ "--r": "-2deg", animation: "floaty 5.5s ease-in-out 0.5s infinite" }}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E6C677]/25 text-[#E6C677]">
                      <CheckCircle2 className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-bold text-white">{spotlight[2].label}</div>
                      <div className="truncate text-[11px] text-white/65">{spotlight[2].detail}</div>
                    </div>
                  </div>
                  <div className="mt-3 border-t border-white/15 pt-2 font-serif text-lg font-black text-[#E6C677]">
                    {spotlight[2].value}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Marquee */}
          <div className="mt-12 space-y-1 border-t border-white/10 pt-8">
            <MarqueeRow items={rowA} duration={50} />
            {rowB.length > 0 && <MarqueeRow items={rowB} reverse duration={55} />}
          </div>
        </div>

        {/* Bottom gold edge */}
        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-transparent via-[#E6C677] to-transparent" />
      </section>

      {/* ═════════════ STATISTICS & RECORDS ═════════════ */}
      <section
        id="statistics"
        className="relative scroll-mt-4 overflow-hidden border-b border-[#C5A15B]/20 bg-[#FFFCF7] py-20"
      >
        <div className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-[#C5A15B]/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-[-8rem] h-[380px] w-[380px] rounded-full bg-[#A30D2D]/5 blur-3xl" />

        <div className="relative mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
          {/* 4 Big Highlights */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((h, idx) => (
              <div
                key={idx}
                className="shine-card group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#C5A15B]/30 bg-white p-6 text-center shadow-[0_12px_40px_-20px_rgba(0,0,0,0.25)] transition-all duration-500 hover:-translate-y-2 hover:border-[#A30D2D]/40 hover:shadow-[0_30px_60px_-25px_rgba(163,13,45,0.45)]"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#C5A15B] to-transparent opacity-60 transition-opacity group-hover:opacity-100" />
                <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#C5A15B]/10 transition-transform duration-500 group-hover:scale-150" />
                <div className="shine-bar pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/60 to-transparent" />

                <div className="relative">
                  <span className="block font-serif text-3xl font-black text-[#A30D2D] sm:text-4xl">
                    {h.value}
                  </span>
                  <span className="mt-2 block text-xs font-bold uppercase tracking-wider text-[#12395B]">
                    {h.label}
                  </span>
                  <span className="mt-1 block text-xs text-[#77727A]">
                    {h.detail}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Package Distribution Cards */}
          <div className="space-y-8">
            <div className="mx-auto max-w-2xl space-y-3 text-center">
              <div className="flex items-center justify-center gap-3">
                <span className="h-px w-10 bg-[#C5A15B]" />
                <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#B08A3E]">
                  Compensation Tiers
                </span>
                <span className="h-px w-10 bg-[#C5A15B]" />
              </div>
              <h2 className="font-serif text-3xl font-semibold leading-tight text-[#12395B] sm:text-4xl">
                Package Distribution by{" "}
                <span className="italic text-[#B08A3E]">CTC Range</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {placementsData.packageBands.map((band, bIdx) => (
                <div
                  key={bIdx}
                  className="shine-card group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#C5A15B]/30 bg-white p-6 shadow-[0_12px_40px_-20px_rgba(0,0,0,0.25)] transition-all duration-500 hover:-translate-y-2 hover:border-[#A30D2D]/40 hover:shadow-[0_30px_60px_-25px_rgba(163,13,45,0.45)]"
                >
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#C5A15B] to-transparent opacity-60 transition-opacity group-hover:opacity-100" />
                  <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#C5A15B]/10 transition-transform duration-500 group-hover:scale-150" />
                  <div className="shine-bar pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/60 to-transparent" />

                  <div className="relative">
                    <div className="mb-4 flex items-center justify-between">
                      <span className="rounded-full bg-[#F9EDEF] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#A30D2D]">
                        {band.badge}
                      </span>
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#FBF3E2] to-[#F2E3BE] text-[#8C6A22] ring-1 ring-[#C5A15B]/40 transition-all duration-300 group-hover:from-[#A30D2D] group-hover:to-[#5E0A1F] group-hover:text-white group-hover:ring-transparent">
                        <BarChart3 className="h-4 w-4" />
                      </div>
                    </div>
                    <div className="font-serif text-3xl font-black text-[#12395B] transition-colors group-hover:text-[#A30D2D]">
                      {band.count}
                    </div>
                  </div>

                  <div className="relative mt-5 flex items-center justify-between border-t border-dashed border-[#C5A15B]/40 pt-4">
                    <span className="font-serif text-sm font-black text-[#A30D2D]">
                      {band.range}
                    </span>
                    <span className="rounded-full bg-[#C5A15B]/15 px-2.5 py-1 text-[10px] font-semibold text-[#8C6A22]">
                      CTC Band
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Branch-wise Performance Table */}
          <div className="space-y-8">
            <div className="mx-auto max-w-2xl space-y-3 text-center">
              <div className="flex items-center justify-center gap-3">
                <span className="h-px w-10 bg-[#C5A15B]" />
                <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#B08A3E]">
                  Discipline Performance
                </span>
                <span className="h-px w-10 bg-[#C5A15B]" />
              </div>
              <h2 className="font-serif text-3xl font-semibold leading-tight text-[#12395B] sm:text-4xl">
                Department-wise{" "}
                <span className="italic text-[#B08A3E]">Placement Record</span>
              </h2>
            </div>

            <div className="overflow-hidden rounded-3xl border border-[#C5A15B]/30 bg-white shadow-[0_12px_40px_-20px_rgba(0,0,0,0.25)]">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-gradient-to-r from-[#2A050F] via-[#5E0A1F] to-[#A30D2D] text-[10px] font-bold uppercase tracking-wider text-white sm:text-xs">
                    <tr>
                      <th className="p-4 sm:p-5">Department / Branch</th>
                      <th className="p-4 sm:p-5">Eligible Registered</th>
                      <th className="p-4 sm:p-5">Placement Rate</th>
                      <th className="p-4 sm:p-5">Highest Package</th>
                      <th className="p-4 sm:p-5">Average Package</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#C5A15B]/20">
                    {branchStats.map((row, idx) => (
                      <tr
                        key={idx}
                        className="transition-colors hover:bg-[#FFFCF7]"
                      >
                        <td className="p-4 font-serif font-bold text-[#12395B] sm:p-5">
                          {row.branch}
                        </td>
                        <td className="p-4 text-[#6B665F] sm:p-5">
                          {row.eligible}
                        </td>
                        <td className="p-4 font-bold text-green-700 sm:p-5">
                          {row.placed}
                        </td>
                        <td className="p-4 font-serif font-black text-[#A30D2D] sm:p-5">
                          {row.highest}
                        </td>
                        <td className="p-4 font-semibold text-[#12395B] sm:p-5">
                          {row.avg}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* CTA Panel */}
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#2A050F] via-[#5E0A1F] to-[#A30D2D] p-8 shadow-[0_40px_80px_-30px_rgba(163,13,45,0.6)] sm:p-12">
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
            <div className="relative flex flex-col items-center justify-between gap-8 md:flex-row">
              <div className="flex items-start gap-5">
                <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-[#E6C677] backdrop-blur sm:flex">
                  <Award className="h-7 w-7" />
                </div>
                <div className="space-y-2 text-center md:text-left">
                  <h3 className="font-serif text-xl font-bold text-white sm:text-2xl">
                    Ready to explore our corporate recruitment network?
                  </h3>
                  <p className="max-w-xl text-sm leading-relaxed text-white/75">
                    Discover the 250+ multinational technology corporations,
                    analytics leaders, and core enterprises hiring from Baderia Global.
                  </p>
                </div>
              </div>
              <Link
                href="/placements/recruiters"
                className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-[#F7E3A8] to-[#C5A15B] px-8 py-4 text-sm font-extrabold text-[#2A050F] shadow-xl shadow-black/30 transition-all hover:-translate-y-0.5 hover:shadow-2xl"
              >
                View Top Recruiters
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}