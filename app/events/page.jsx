import Link from "next/link";
import {
  Calendar,
  Users,
  Flame,
  Trophy,
  ArrowRight,
  Sparkles,
  Home,
  ChevronRight,
  Ticket,
  Music,
  Star,
} from "lucide-react";
import { getEvents } from "@/services/contentService";
import { getPageSeo } from "@/lib/seo/pageMetadata";

export const metadata = getPageSeo("/events");

const hexClip = "polygon(50% 0%, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%)";

function Eyebrow({ children, icon: Icon, centered = false }) {
  return (
    <div className={`flex items-center gap-3 ${centered ? "justify-center" : ""}`}>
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

/* ───────── UNIQUE FESTIVAL STAGE & VIP PASS SHOWCASE (HERO) ───────── */

function FestivalStagePass({ featuredEvent, festivalStats }) {
  return (
    <div className="relative mx-auto max-w-md pt-3">
      {/* Ambient spotlight halo & rotating stage rings */}
      <div className="absolute -inset-6 rounded-full bg-gradient-to-tr from-[#E6C677]/25 via-[#A30D2D]/20 to-[#F7E3A8]/25 blur-3xl" />
      <div
        className="spin-ring pointer-events-none absolute -inset-4 rounded-[2.6rem] border border-dashed border-[#E6C677]/35"
        style={{ animation: "spinSlow 65s linear infinite" }}
      />
      <div
        className="spin-ring pointer-events-none absolute -inset-1 rounded-[2.4rem] border border-[#E6C677]/15"
        style={{ animation: "spinRev 48s linear infinite" }}
      />

      {/* Floating star accents */}
      <Star
        className="twinkle pointer-events-none absolute -right-4 -top-2 z-20 h-6 w-6 fill-[#F7E3A8] text-[#F7E3A8] drop-shadow-[0_0_12px_rgba(247,227,168,0.8)]"
        style={{ animationDelay: "0.4s" }}
      />
      <Sparkles
        className="twinkle pointer-events-none absolute -bottom-3 -left-3 z-20 h-6 w-6 text-[#E6C677] drop-shadow-[0_0_12px_rgba(230,198,119,0.8)]"
        style={{ animationDelay: "1.6s" }}
      />

      {/* Gold-framed VIP Festival Pass */}
      <div className="ticket-float shine-card relative rounded-[2rem] bg-gradient-to-br from-[#F7E3A8] via-[#C5A15B]/55 to-[#8C6A22] p-[2px] shadow-[0_35px_80px_-15px_rgba(0,0,0,0.75)]">
        <div className="relative overflow-hidden rounded-[calc(2rem-2px)] bg-gradient-to-b from-[#3A0714]/95 via-[#24040C]/95 to-[#170207]/98 p-6 backdrop-blur-2xl">
          <span className="holo pointer-events-none absolute inset-0" />
          <div className="shine-bar pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/35 to-transparent" />

          {/* Perforated ticket notches */}
          <span className="pointer-events-none absolute -left-3 top-[92px] h-6 w-6 rounded-full border-r border-[#E6C677]/50 bg-[#2A050F]" />
          <span className="pointer-events-none absolute -right-3 top-[92px] h-6 w-6 rounded-full border-l border-[#E6C677]/50 bg-[#2A050F]" />

          {/* Ticket Header */}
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
                  All-Access Pass
                </span>
                <span className="font-serif text-lg font-bold leading-tight text-white">
                  {featuredEvent ? featuredEvent.title : "Annual Fests"}
                </span>
              </div>
            </div>
            <span className="shrink-0 rounded-full border border-[#E6C677]/40 bg-[#E6C677]/15 px-3 py-1 text-[10px] font-extrabold tracking-wider text-[#F7E3A8]">
              2026–27
            </span>
          </div>

          {/* 3-Column Festival Metrics */}
          <div className="relative mt-5 grid grid-cols-1 min-[360px]:grid-cols-3 gap-2.5">
            {festivalStats.map(({ value, label, Icon }) => (
              <div
                key={label}
                className="group/stat rounded-2xl border border-white/15 bg-white/[0.07] p-3 text-center transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E6C677]/60 hover:bg-white/[0.12]"
              >
                <div className="mx-auto mb-1.5 flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#F7E3A8]/20 to-[#C5A15B]/10 text-[#E6C677] ring-1 ring-[#E6C677]/30 transition-transform duration-300 group-hover/stat:scale-110">
                  <Icon className="h-4 w-4" />
                </div>
                <div className="font-serif text-base font-black text-white">
                  {value}
                </div>
                <div className="mt-0.5 text-[9px] font-semibold uppercase tracking-wider text-white/70">
                  {label}
                </div>
              </div>
            ))}
          </div>

          {/* Ticket Footer Strip */}
          <div className="relative mt-4 flex items-center justify-between border-t border-white/10 pt-3.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#E6C677]/85">
            <span className="flex items-center gap-1.5">
              <Flame className="h-3.5 w-3.5 text-[#F7E3A8]" />
              Live Campus Stage
            </span>
            <span className="h-px flex-1 mx-3 bg-gradient-to-r from-transparent via-[#E6C677]/40 to-transparent" />
            <span>VIP EDITION</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default async function EventsPage() {
  const eventsData = await getEvents();
  const featuredEvent = eventsData.find((e) => e.featured) || eventsData[0];

  const festivalStats = [
    { value: `${eventsData.length}+`, label: "Signature Fests", Icon: Flame },
    { value: "10K+", label: "Annual Footfall", Icon: Users },
    { value: "National", label: "Hackathons", Icon: Trophy },
  ];

  return (
    <>
      <style>{`
        @keyframes shine { from { transform: translateX(-120%) skewX(-20deg); } to { transform: translateX(450%) skewX(-20deg); } }
        @keyframes riseIn { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes twinkle { 0%, 100% { opacity: 0.3; transform: scale(1) rotate(0deg); } 50% { opacity: 0.95; transform: scale(1.25) rotate(15deg); } }
        @keyframes ticketFloat { 0%, 100% { transform: translateY(0px) rotate(1.2deg); } 50% { transform: translateY(-8px) rotate(-0.8deg); } }
        @keyframes spinSlow { to { transform: rotate(360deg); } }
        @keyframes spinRev { to { transform: rotate(-360deg); } }
        @keyframes pulseRing { 0% { transform: scale(1); opacity: .65; } 100% { transform: scale(1.55); opacity: 0; } }
        @keyframes holo { 0% { background-position: 0% 50%; } 100% { background-position: 200% 50%; } }
        .shine-card:hover .shine-bar { animation: shine 1.25s ease; }
        .rise { animation: riseIn .75s ease both; }
        .twinkle { animation: twinkle 4s ease-in-out infinite; }
        .ticket-float { animation: ticketFloat 6s ease-in-out infinite; }
        .pulse-ring { animation: pulseRing 2.6s ease-out infinite; }
        .holo { background: linear-gradient(115deg, transparent 20%, rgba(255,255,255,.32) 38%, rgba(230,198,119,.28) 50%, rgba(255,255,255,.32) 62%, transparent 80%); background-size: 200% 100%; animation: holo 3.8s linear infinite; mix-blend-mode: overlay; }
        @media (prefers-reduced-motion: reduce) {
          .shine-card:hover .shine-bar, .rise, .twinkle, .ticket-float, .spin-ring, .pulse-ring, .holo { animation: none !important; }
        }
      `}</style>

      {/* ═════════════ UNIQUE FESTIVAL STAGE & VIP PASS HERO ═════════════ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#2A050F] via-[#5E0A1F] to-[#A30D2D] text-white">
        {/* Architectural Stage Grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        {/* Stage Spotlight & Ambient Glows */}
        <div className="pointer-events-none absolute -top-32 left-1/3 h-80 w-80 rounded-full bg-[#E6C677]/25 blur-[120px]" />
        <div className="pointer-events-none absolute -top-40 right-[-6rem] h-[480px] w-[480px] rounded-full bg-[#C5A15B]/30 blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-44 -left-24 h-[420px] w-[420px] rounded-full bg-[#E6C677]/15 blur-[110px]" />

        {/* Subtle Starlight Confetti Pattern */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.1]"
          style={{
            backgroundImage: "radial-gradient(#F7E3A8 1.2px, transparent 1.2px)",
            backgroundSize: "34px 34px",
          }}
        />

        {/* Large Watermark Icon */}
        <Flame
          className="pointer-events-none absolute -bottom-10 left-[28%] hidden h-72 w-72 -rotate-12 text-[#E6C677]/[0.06] xl:block"
          strokeWidth={1}
        />

        {/* Top Gold Hairline */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E6C677] to-transparent" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-14 pt-8 sm:px-6 lg:px-8 lg:pb-16 lg:pt-10">
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="rise mb-6 flex items-center gap-2 text-xs text-white/70"
          >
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
            <span className="font-semibold text-[#E6C677]">
              Events & Festivals
            </span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* LEFT: Content */}
            <div className="space-y-5 lg:col-span-7">
              <span className="rise inline-flex items-center gap-2 rounded-full border border-[#E6C677]/40 bg-[#E6C677]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#E6C677] backdrop-blur">
                <Sparkles className="h-3.5 w-3.5" />
                Campus Culture
              </span>

              <h1
                className="rise font-serif text-3xl font-extrabold leading-[1.12] text-white sm:text-5xl lg:text-[3.4rem]"
                style={{ animationDelay: "0.1s" }}
              >
                College Events,{" "}
                <span className="bg-gradient-to-r from-[#F7E3A8] via-[#E6C677] to-[#C5A15B] bg-clip-text italic text-transparent">
                  Festivals & Symposia
                </span>
              </h1>

              <p
                className="rise max-w-2xl border-l-2 border-[#C5A15B]/80 pl-4 text-sm leading-relaxed text-white/85 sm:text-base"
                style={{ animationDelay: "0.2s" }}
              >
                Experience central India's most vibrant campus cultural
                scene, celebrated national hackathons, and signature festive
                traditions.
              </p>

              <div
                className="rise flex flex-wrap items-center gap-3.5 pt-1"
                style={{ animationDelay: "0.3s" }}
              >
                <a
                  href="#events-calendar"
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F7E3A8] to-[#C5A15B] px-6 py-3 text-sm font-extrabold text-[#2A050F] shadow-xl shadow-black/30 transition-all hover:-translate-y-0.5 hover:shadow-2xl"
                >
                  Explore Events
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <Link
                  href="/gallery"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition-all hover:bg-white/20"
                >
                  <Music className="h-4 w-4 text-[#E6C677]" />
                  Photo Gallery
                </Link>
              </div>
            </div>

            {/* RIGHT: VIP Festival Pass / Ticket Showcase */}
            <div className="relative hidden lg:col-span-5 lg:block">
              <FestivalStagePass
                featuredEvent={featuredEvent}
                festivalStats={festivalStats}
              />
            </div>
          </div>
        </div>

        {/* Bottom Gold Edge */}
        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-[#720D27] via-[#F8D990] to-[#720D27]" />
      </section>

      {/* ═════════════ EVENTS & FESTIVALS CONTENT ═════════════ */}
      <section className="relative overflow-hidden border-b border-[#C5A15B]/20 bg-[#FFFCF7] py-20">
        {/* Radial Dot Matrix & Ambient Orbs */}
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
        <Trophy
          className="pointer-events-none absolute right-10 top-24 hidden h-64 w-64 -rotate-12 text-[#A30D2D]/[0.04] lg:block"
          strokeWidth={1}
        />
        <Sparkles
          className="pointer-events-none absolute bottom-24 left-6 hidden h-56 w-56 rotate-12 text-[#C5A15B]/[0.07] lg:block"
          strokeWidth={1}
        />

        <div className="relative mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
          {/* Intro Heading */}
          <div className="mx-auto max-w-3xl space-y-4 text-center">
            <Eyebrow icon={Sparkles} centered>
              Vibrant Student Life
            </Eyebrow>
            <h2 className="font-serif text-3xl font-semibold leading-tight text-[#12395B] sm:text-5xl">
              Where Creativity, Technology &{" "}
              <span className="italic text-[#B08A3E]">Culture Converge</span>
            </h2>
            <div className="flex items-center justify-center gap-3">
              <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#C5A15B]" />
              <Star className="h-3.5 w-3.5 fill-[#C5A15B] text-[#C5A15B]" />
              <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#C5A15B]" />
            </div>
            <p className="text-sm leading-relaxed text-[#6B665F] sm:text-base">
              At Baderia Global, university life extends far beyond lecture
              halls and code compilers. Our calendar is illuminated by
              monumental regional festivals, intense competitive hackathons,
              inter-collegiate sports championships, and humanitarian blood
              donation drives.
            </p>
          </div>

          {/* Events Grid */}
          <div id="events-calendar" className="scroll-mt-6 space-y-8">
            {eventsData.map((ev, idx) => (
              <div
                key={ev.id}
                className={`shine-card group relative transition-all duration-500 ${
                  ev.featured
                    ? "rounded-[2rem] bg-gradient-to-br from-[#F7E3A8] via-[#C5A15B]/50 to-[#E6C677] p-[2px] shadow-[0_30px_70px_-25px_rgba(163,13,45,0.55)] hover:-translate-y-1"
                    : "rounded-[2rem] bg-gradient-to-br from-[#F7E3A8] via-[#C5A15B]/30 to-[#E6C677] p-[1.5px] shadow-[0_18px_45px_-22px_rgba(18,57,91,0.3)] hover:-translate-y-1.5 hover:shadow-[0_35px_65px_-20px_rgba(163,13,45,0.4)]"
                }`}
              >
                <div
                  className={`relative overflow-hidden rounded-[calc(2rem-2px)] ${
                    ev.featured
                      ? "bg-gradient-to-br from-[#2A050F] via-[#5E0A1F] to-[#A30D2D] p-8 text-white sm:p-10"
                      : "bg-gradient-to-b from-white via-[#FFFCF7] to-[#F7F0E0] p-7 text-[#12395B] sm:p-9"
                  }`}
                >
                  {!ev.featured && (
                    <>
                      <DotGrid className="right-6 top-6 h-14 w-20 opacity-50" />
                      <span className="pointer-events-none absolute right-6 top-3 select-none font-serif text-5xl font-black text-[#C5A15B]/15">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#C5A15B] to-transparent opacity-70 transition-opacity group-hover:opacity-100" />
                    </>
                  )}
                  {ev.featured && (
                    <>
                      <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#C5A15B]/25 blur-3xl" />
                      <div
                        className="pointer-events-none absolute inset-0 opacity-[0.06]"
                        style={{
                          backgroundImage:
                            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
                          backgroundSize: "36px 36px",
                        }}
                      />
                    </>
                  )}
                  <div
                    className={`shine-bar pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[120%] bg-gradient-to-r from-transparent to-transparent ${
                      ev.featured ? "via-white/25" : "via-white/70"
                    }`}
                  />

                  <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
                    <div className="flex-1 space-y-3.5">
                      <div className="flex flex-wrap items-center gap-3">
                        <span
                          className={`rounded-full px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-wider ${
                            ev.featured
                              ? "bg-gradient-to-r from-[#F7E3A8] to-[#C5A15B] text-[#2A050F] shadow"
                              : "border border-[#A30D2D]/20 bg-[#F9EDEF] text-[#A30D2D]"
                          }`}
                        >
                          {ev.category}
                        </span>
                        <span
                          className={`flex items-center gap-1.5 text-xs font-medium ${
                            ev.featured ? "text-white/85" : "text-[#6B665F]"
                          }`}
                        >
                          <Calendar className="h-3.5 w-3.5 text-[#C5A15B]" />
                          {ev.date}
                        </span>
                        <span
                          className={`flex items-center gap-1.5 text-xs font-medium ${
                            ev.featured ? "text-white/85" : "text-[#6B665F]"
                          }`}
                        >
                          <Users className="h-3.5 w-3.5 text-[#C5A15B]" />
                          {ev.footfall}
                        </span>
                      </div>

                      <div className="flex items-start gap-3.5">
                        {!ev.featured && (
                          <div className="mt-1 hidden shrink-0 sm:block">
                            <div
                              className="flex h-12 w-11 items-center justify-center bg-gradient-to-br from-[#F7E3A8] via-[#C5A15B] to-[#8C6A22] shadow-md transition-transform duration-500 group-hover:rotate-[360deg]"
                              style={{ clipPath: hexClip }}
                            >
                              <div
                                className="flex h-10 w-9 items-center justify-center bg-gradient-to-br from-[#A30D2D] to-[#2A050F] text-[#F7E3A8]"
                                style={{ clipPath: hexClip }}
                              >
                                <Flame className="h-4 w-4" />
                              </div>
                            </div>
                          </div>
                        )}
                        <div>
                          <h3
                            className={`font-serif text-2xl font-black tracking-tight sm:text-3xl ${
                              ev.featured
                                ? "text-white"
                                : "text-[#12395B] transition-colors group-hover:text-[#A30D2D]"
                            }`}
                          >
                            {ev.title}
                          </h3>
                          <span
                            className={`mt-1 block text-xs font-semibold ${
                              ev.featured ? "text-[#E6C677]" : "text-[#B08A3E]"
                            }`}
                          >
                            {ev.subtitle}
                          </span>
                        </div>
                      </div>

                      <p
                        className={`text-xs leading-relaxed sm:text-sm ${
                          ev.featured ? "text-white/85" : "text-[#6B665F]"
                        }`}
                      >
                        {ev.description}
                      </p>

                      <div className="space-y-1.5 pt-1">
                        {ev.highlights.slice(0, 3).map((hl, hIdx) => (
                          <div
                            key={hIdx}
                            className={`flex items-start gap-2 text-xs ${
                              ev.featured ? "text-white/90" : "text-[#12395B]"
                            }`}
                          >
                            <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C5A15B]" />
                            <span>{hl}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex shrink-0 flex-col gap-2.5">
                      <Link
                        href={
                          ev.id === "global-garba"
                            ? "/events/global-garba"
                            : ev.id === "umang-fest"
                            ? "/events/umang-fest"
                            : "/gallery"
                        }
                        className={`group/btn inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-xs font-extrabold shadow-lg transition-all hover:-translate-y-0.5 ${
                          ev.featured
                            ? "bg-gradient-to-r from-[#F7E3A8] to-[#C5A15B] text-[#2A050F] shadow-black/30 hover:shadow-xl"
                            : "bg-gradient-to-r from-[#2A050F] via-[#5E0A1F] to-[#A30D2D] text-white shadow-[#A30D2D]/25 hover:shadow-xl"
                        }`}
                      >
                        <span>Explore Event Details</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                      </Link>

                      <Link
                        href="/gallery"
                        className={`py-1.5 text-center text-xs font-semibold underline transition-colors ${
                          ev.featured
                            ? "text-white/80 hover:text-white"
                            : "text-[#6B665F] hover:text-[#A30D2D]"
                        }`}
                      >
                        View Photo Gallery
                      </Link>
                    </div>
                  </div>

                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-[#C5A15B] via-[#F7E3A8] to-[#C5A15B]" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}