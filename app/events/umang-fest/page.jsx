import PageHeader from "@/components/common/PageHeader";
import Link from "next/link";
import {
  Sparkles,
  Trophy,
  Calendar,
  Users,
  ArrowRight,
  Music,
  Mic2,
  Flame,
  Crown,
  Ticket,
  Star,
} from "lucide-react";
import { getEvents } from "@/services/contentService";
import { getPageSeo } from "@/lib/seo/pageMetadata";

export const metadata = getPageSeo("/events/umang-fest");

const hexClip = "polygon(50% 0%, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%)";

const eventIcons = [Music, Flame, Crown, Mic2, Sparkles];

const badgeHighlights = [
  { text: "3-Day Inter-College Carnival", Icon: Calendar },
  { text: "25+ Cultural & Literary Contests", Icon: Trophy },
  { text: "Celebrity Star & DJ Nights", Icon: Mic2 },
  { text: "Delegates Across Central India", Icon: Users },
];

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

function UmangStagePass({ fest }) {
  return (
    <div className="relative mx-auto max-w-md pt-2">
      {/* Ambient spotlight halo & rotating stage rings */}
      <div className="absolute -inset-6 rounded-full bg-gradient-to-tr from-[#E6C677]/25 via-[#A30D2D]/25 to-[#F7E3A8]/25 blur-3xl" />
      <div
        className="spin-ring pointer-events-none absolute -inset-4 rounded-[2.6rem] border border-dashed border-[#E6C677]/35"
        style={{ animation: "spinSlow 65s linear infinite" }}
      />
      <div
        className="spin-ring pointer-events-none absolute -inset-1 rounded-[2.4rem] border border-[#E6C677]/15"
        style={{ animation: "spinRev 48s linear infinite" }}
      />

      {/* Floating star & sparkle accents */}
      <Star
        className="twinkle pointer-events-none absolute -right-4 -top-2 z-20 h-6 w-6 fill-[#F7E3A8] text-[#F7E3A8] drop-shadow-[0_0_12px_rgba(247,227,168,0.8)]"
        style={{ animationDelay: "0.4s" }}
      />
      <Sparkles
        className="twinkle pointer-events-none absolute -bottom-3 -left-3 z-20 h-6 w-6 text-[#E6C677] drop-shadow-[0_0_12px_rgba(230,198,119,0.8)]"
        style={{ animationDelay: "1.6s" }}
      />

      {/* Royal Gold-Framed Umang Pass */}
      <div className="ticket-float shine-card relative rounded-[2rem] bg-gradient-to-br from-[#F7E3A8] via-[#C5A15B]/55 to-[#8C6A22] p-[2px] shadow-[0_35px_80px_-15px_rgba(0,0,0,0.75)]">
        <div className="relative overflow-hidden rounded-[calc(2rem-2px)] bg-gradient-to-b from-[#3A0714]/95 via-[#24040C]/95 to-[#170207]/98 p-6 backdrop-blur-2xl">
          <span className="holo pointer-events-none absolute inset-0" />
          <div className="shine-bar pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/35 to-transparent" />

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
                  Youth Fest Pass
                </span>
                <span className="font-serif text-lg font-bold leading-tight text-white">
                  {fest?.title || "Umang Annual Fest"}
                </span>
              </div>
            </div>
            <span className="shrink-0 rounded-full border border-[#E6C677]/40 bg-[#E6C677]/15 px-3 py-1 text-[10px] font-extrabold tracking-wider text-[#F7E3A8]">
              3 DAYS
            </span>
          </div>

          {/* 3-Column Spectacle Stats */}
          <div className="relative mt-5 grid grid-cols-3 gap-2.5">
            <div className="group/stat rounded-2xl border border-white/15 bg-white/[0.07] p-3 text-center transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E6C677]/60 hover:bg-white/[0.12]">
              <div className="mx-auto mb-1.5 flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#F7E3A8]/20 to-[#C5A15B]/10 text-[#E6C677] ring-1 ring-[#E6C677]/30 transition-transform duration-300 group-hover/stat:scale-110">
                <Trophy className="h-4 w-4" />
              </div>
              <div className="font-serif text-base font-black text-white">25+</div>
              <div className="mt-0.5 text-[9px] font-semibold uppercase tracking-wider text-white/70">
                Contests
              </div>
            </div>

            <div className="group/stat rounded-2xl border border-white/15 bg-white/[0.07] p-3 text-center transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E6C677]/60 hover:bg-white/[0.12]">
              <div className="mx-auto mb-1.5 flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#F7E3A8]/20 to-[#C5A15B]/10 text-[#E6C677] ring-1 ring-[#E6C677]/30 transition-transform duration-300 group-hover/stat:scale-110">
                <Users className="h-4 w-4" />
              </div>
              <div className="font-serif text-base font-black text-white">MP</div>
              <div className="mt-0.5 text-[9px] font-semibold uppercase tracking-wider text-white/70">
                Colleges
              </div>
            </div>

            <div className="group/stat rounded-2xl border border-white/15 bg-white/[0.07] p-3 text-center transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E6C677]/60 hover:bg-white/[0.12]">
              <div className="mx-auto mb-1.5 flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#F7E3A8]/20 to-[#C5A15B]/10 text-[#E6C677] ring-1 ring-[#E6C677]/30 transition-transform duration-300 group-hover/stat:scale-110">
                <Mic2 className="h-4 w-4" />
              </div>
              <div className="font-serif text-base font-black text-white">Live</div>
              <div className="mt-0.5 text-[9px] font-semibold uppercase tracking-wider text-white/70">
                Star Night
              </div>
            </div>
          </div>

          {/* Pass Footer */}
          <div className="relative mt-4 flex items-center justify-between border-t border-white/10 pt-3.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#E6C677]/85">
            <span className="flex items-center gap-1.5">
              <Music className="h-3.5 w-3.5 text-[#F7E3A8]" />
              Main Ground Stage
            </span>
            <span className="mx-3 h-px flex-1 bg-gradient-to-r from-transparent via-[#E6C677]/40 to-transparent" />
            <span>SPRING EDITION</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default async function UmangFestPage() {
  const eventsData = await getEvents();
  const fest = eventsData.find((e) => e.id === "umang-fest") || { highlights: [] };

  const eventsList = [
    {
      name: "Battle of the Bands",
      desc: "Inter-collegiate rock and fusion band duels featuring original compositions and electric instrument solos.",
    },
    {
      name: "Step Up: Group Dance Championship",
      desc: "Western, hip-hop, classical, and thematic folk group choreography competitions evaluated by professional judges.",
    },
    {
      name: "Vogue Runway: Fashion Extravaganza",
      desc: "Thematic haute couture runway showcase highlighting student fashion design and poise.",
    },
    {
      name: "Nukkad Natak (Street Theatre)",
      desc: "High-impact street theatrical performances addressing social awareness, mental health, and environmental conservation.",
    },
    {
      name: "Star Celebrity Musical Night",
      desc: "Concert performance featuring leading national playback singers and EDM DJ artists on the main ground.",
    },
  ];

  return (
    <>
      <style>{`
        @keyframes riseIn { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulseRing { 0% { transform: scale(1); opacity: .6; } 100% { transform: scale(1.6); opacity: 0; } }
        @keyframes shine { from { transform: translateX(-120%) skewX(-20deg); } to { transform: translateX(450%) skewX(-20deg); } }
        @keyframes holo { 0% { background-position: 0% 50%; } 100% { background-position: 200% 50%; } }
        @keyframes twinkle { 0%, 100% { opacity: 0.35; transform: scale(1) rotate(0deg); } 50% { opacity: 0.95; transform: scale(1.22) rotate(14deg); } }
        @keyframes ticketFloat { 0%, 100% { transform: translateY(0px) rotate(1.2deg); } 50% { transform: translateY(-8px) rotate(-0.8deg); } }
        @keyframes spinSlow { to { transform: rotate(360deg); } }
        @keyframes spinRev { to { transform: rotate(-360deg); } }
        .rise { animation: riseIn .8s ease both; }
        .pulse-ring { animation: pulseRing 2.8s ease-out infinite; }
        .holo { background: linear-gradient(115deg, transparent 20%, rgba(255,255,255,.35) 38%, rgba(230,198,119,.3) 50%, rgba(255,255,255,.35) 62%, transparent 80%); background-size: 200% 100%; animation: holo 3.5s linear infinite; mix-blend-mode: overlay; }
        .shine-card:hover .shine-bar { animation: shine 1.3s ease; }
        .twinkle { animation: twinkle 4s ease-in-out infinite; }
        .ticket-float { animation: ticketFloat 6s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .rise, .pulse-ring, .holo, .shine-card:hover .shine-bar, .twinkle, .ticket-float, .spin-ring { animation: none !important; }
        }
      `}</style>

      <PageHeader
        badge="Youth Festival"
        title="Umang — Annual Cultural & Youth Extravaganza"
        subtitle="A 3-day multi-disciplinary carnival of music, choreography, theatrical drama, literature, and creative arts drawing colleges across MP."
        breadcrumbs={[
          { label: "Campus Life", href: "/campus" },
          { label: "Events", href: "/events" },
          { label: "Umang Fest" },
        ]}
      />

      <section className="relative overflow-hidden border-b border-[#C5A15B]/20 bg-[#FFFCF7] py-20">
        {/* Ambient section backgrounds */}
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
        <Music
          className="pointer-events-none absolute right-10 top-24 hidden h-64 w-64 -rotate-12 text-[#A30D2D]/[0.04] lg:block"
          strokeWidth={1}
        />
        <Sparkles
          className="pointer-events-none absolute bottom-24 left-6 hidden h-56 w-56 rotate-12 text-[#C5A15B]/[0.07] lg:block"
          strokeWidth={1}
        />

        <div className="relative mx-auto max-w-7xl space-y-20 px-4 sm:px-6 lg:px-8">
          {/* Hero Stage Banner */}
          <div className="shine-card group relative rounded-[2rem] bg-gradient-to-br from-[#F7E3A8] via-[#C5A15B]/55 to-[#E6C677] p-[2px] shadow-[0_32px_75px_-20px_rgba(94,10,31,0.6)]">
            <div className="relative overflow-hidden rounded-[calc(2rem-2px)] bg-gradient-to-br from-[#2A050F] via-[#5E0A1F] to-[#A30D2D] p-8 text-white sm:p-12">
              {/* Grid, spotlight orbs, gold dot confetti, watermark & holo sheen */}
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.06]"
                style={{
                  backgroundImage:
                    "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
                  backgroundSize: "48px 48px",
                }}
              />
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.1]"
                style={{
                  backgroundImage: "radial-gradient(#F7E3A8 1.2px, transparent 1.2px)",
                  backgroundSize: "34px 34px",
                }}
              />
              <div className="pointer-events-none absolute -top-36 left-1/3 h-80 w-80 rounded-full bg-[#E6C677]/20 blur-[120px]" />
              <div className="pointer-events-none absolute -top-36 right-[-5rem] h-[440px] w-[440px] rounded-full bg-[#C5A15B]/25 blur-[115px]" />
              <div className="pointer-events-none absolute -bottom-40 -left-20 h-[380px] w-[380px] rounded-full bg-[#E6C677]/15 blur-[105px]" />
              <Music
                className="pointer-events-none absolute -bottom-10 left-[32%] hidden h-72 w-72 -rotate-12 text-[#E6C677]/[0.06] xl:block"
                strokeWidth={1}
              />
              <span className="holo pointer-events-none absolute inset-0" />
              <div className="shine-bar pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/35 to-transparent" />
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E6C677] to-transparent" />

              <div className="relative z-10 grid items-center gap-10 lg:grid-cols-12">
                {/* Left Column */}
                <div className="space-y-5 lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="rise inline-flex items-center gap-2 rounded-full border border-[#E6C677]/45 bg-[#E6C677]/15 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#F7E3A8] backdrop-blur">
                      <Sparkles className="h-3.5 w-3.5 text-[#E6C677]" />
                      Inter-College Festival
                    </span>
                    <span className="rise inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-white/90 backdrop-blur">
                      <Music className="h-3 w-3 text-[#F7E3A8]" />
                      Spring Cultural Flagship
                    </span>
                  </div>

                  <h2
                    className="rise font-serif text-3xl font-black leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.2rem]"
                    style={{ animationDelay: "0.1s" }}
                  >
                    Unleashing Youth Expression &{" "}
                    <span className="bg-gradient-to-r from-[#F7E3A8] via-[#E6C677] to-[#C5A15B] bg-clip-text italic text-transparent">
                      Artistic Brilliance
                    </span>
                  </h2>

                  <p
                    className="rise border-l-2 border-[#C5A15B]/85 pl-4 text-sm font-normal leading-relaxed text-white/90 sm:text-base"
                    style={{ animationDelay: "0.2s" }}
                  >
                    Umang is the annual spring celebration of student creativity, leadership, and camaraderie at Baderia Global. Thousands of student delegates from universities across central India participate in 25+ competitive cultural, literary, and performing arts contests with substantial prize pools and rolling trophies.
                  </p>

                  <div
                    className="rise grid grid-cols-1 gap-2.5 pt-1 sm:grid-cols-2"
                    style={{ animationDelay: "0.3s" }}
                  >
                    {badgeHighlights.map(({ text, Icon }) => (
                      <div
                        key={text}
                        className="flex items-center gap-2.5 rounded-2xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-xs font-bold text-[#F7E3A8] backdrop-blur-md transition-colors hover:border-[#E6C677]/50 hover:bg-white/15"
                      >
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#F7E3A8] to-[#B8892F] text-[#2A050F] shadow">
                          <Icon className="h-3.5 w-3.5" />
                        </span>
                        <span>{text}</span>
                      </div>
                    ))}
                  </div>

                  <div
                    className="rise flex flex-wrap items-center gap-3.5 pt-2"
                    style={{ animationDelay: "0.35s" }}
                  >
                    <a
                      href="#umang-lineup"
                      className="group/cta inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F7E3A8] to-[#C5A15B] px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-[#2A050F] shadow-xl shadow-black/30 transition-all hover:-translate-y-0.5 hover:shadow-2xl sm:text-sm"
                    >
                      <span>Explore Event Lineup</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover/cta:translate-x-1" />
                    </a>
                    <Link
                      href="/gallery"
                      className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-3 text-xs font-semibold text-white backdrop-blur transition-all hover:bg-white/20 sm:text-sm"
                    >
                      <Music className="h-4 w-4 text-[#E6C677]" />
                      <span>Photo Gallery</span>
                    </Link>
                  </div>
                </div>

                {/* Right Column: Royal Umang Pass Showcase */}
                <div className="lg:col-span-5">
                  <UmangStagePass fest={fest} />
                </div>
              </div>

              <div className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-[#720D27] via-[#F8D990] to-[#720D27]" />
            </div>
          </div>

          {/* Event Lineup Section */}
          <div id="umang-lineup" className="scroll-mt-6 space-y-10">
            <div className="mx-auto max-w-2xl space-y-3 text-center">
              <div className="flex justify-center">
                <Eyebrow icon={Trophy}>Signature Competitions</Eyebrow>
              </div>
              <h3 className="font-serif text-2xl font-semibold leading-tight text-[#12395B] sm:text-4xl">
                Spotlight Events &{" "}
                <span className="italic text-[#B08A3E]">Star Performances</span>
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {eventsList.map((item, idx) => {
                const ItemIcon = eventIcons[idx] || Music;
                return (
                  <div
                    key={idx}
                    className="shine-card group relative rounded-[1.75rem] bg-gradient-to-br from-[#F7E3A8] via-[#C5A15B]/35 to-[#E6C677] p-[1.5px] shadow-[0_18px_45px_-22px_rgba(18,57,91,0.3)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-20px_rgba(163,13,45,0.35)]"
                  >
                    <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[calc(1.75rem-1.5px)] bg-gradient-to-b from-white via-[#FFFCF7] to-[#F7F0E0] p-6 sm:p-7">
                      <DotGrid className="right-4 top-4 h-14 w-20 opacity-55" />
                      <span className="pointer-events-none absolute right-5 top-3 select-none font-serif text-4xl font-black text-[#C5A15B]/15">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <div className="shine-bar pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/70 to-transparent" />

                      <div className="relative space-y-3.5">
                        <div className="flex items-center gap-3.5">
                          <div
                            className="flex h-11 w-10 shrink-0 items-center justify-center bg-gradient-to-br from-[#F7E3A8] via-[#C5A15B] to-[#8C6A22] shadow-sm transition-transform duration-500 group-hover:rotate-[360deg]"
                            style={{ clipPath: hexClip }}
                          >
                            <div
                              className="flex h-9 w-8 items-center justify-center bg-gradient-to-br from-[#A30D2D] to-[#2A050F] text-[#F7E3A8]"
                              style={{ clipPath: hexClip }}
                            >
                              <ItemIcon className="h-4 w-4" />
                            </div>
                          </div>
                          <h4 className="font-serif text-base font-bold leading-snug text-[#12395B] transition-colors group-hover:text-[#A30D2D]">
                            {item.name}
                          </h4>
                        </div>

                        <p className="text-xs leading-relaxed text-[#6B665F] sm:text-[13px]">
                          {item.desc}
                        </p>
                      </div>

                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-[#C5A15B] via-[#F7E3A8] to-[#C5A15B]" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Media Gallery CTA Banner */}
          <div className="shine-card group relative rounded-[2rem] bg-gradient-to-br from-[#F7E3A8] via-[#C5A15B]/50 to-[#E6C677] p-[2px] shadow-[0_25px_60px_-20px_rgba(94,10,31,0.45)]">
            <div className="relative flex flex-col items-center justify-between gap-6 overflow-hidden rounded-[calc(2rem-2px)] bg-gradient-to-r from-[#2A050F] via-[#5E0A1F] to-[#A30D2D] p-8 text-white md:flex-row sm:p-10">
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.06]"
                style={{
                  backgroundImage:
                    "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
                  backgroundSize: "36px 36px",
                }}
              />
              <div className="shine-bar pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/25 to-transparent" />

              <div className="relative space-y-2 text-center md:text-left">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#E6C677]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Umang Archives
                </span>
                <h4 className="font-serif text-xl font-bold text-white sm:text-2xl">
                  Experience the Moments in Our Media Gallery
                </h4>
                <p className="max-w-xl text-xs leading-relaxed text-white/80 sm:text-sm">
                  Browse through high-resolution photo archives of previous Umang festival editions and star night concerts.
                </p>
              </div>

              <Link
                href="/gallery"
                className="group/btn relative inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-[#F7E3A8] to-[#C5A15B] px-7 py-3.5 text-xs font-extrabold uppercase tracking-wider text-[#2A050F] shadow-xl shadow-black/30 transition-all hover:-translate-y-0.5 hover:shadow-2xl"
              >
                <span>Open Photo Gallery</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}