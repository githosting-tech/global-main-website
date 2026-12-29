"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  Flame, Sparkles, Calendar, Users, 
  ArrowRight, Award, Trophy, ChevronRight 
} from "lucide-react";
import { getEvents } from "@/services/contentService";
import { useApiData } from "@/services/useApiData";

/* Scroll-reveal wrapper (fade + slide up when entering viewport) */
function Reveal({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      } ${className}`}
    >
      {children}
    </div>
  );
}

const EMPTY_EVENTS = [];

export default function EventsShowcaseSection({ eventsData: initialEventsData }) {
  const { data: eventsData } = useApiData(
    getEvents,
    EMPTY_EVENTS,
    initialEventsData
  );
  const globalGarba = eventsData.find((e) => e.id === "global-garba");

  return (
    <section className="relative py-9 sm:py-11 lg:py-12 bg-gradient-to-br from-[#FFFFFF] via-[#FCF8F3] to-[#F8ECEE] border-b border-gray-200 overflow-hidden">
      {/* Custom animations */}
      <style>{`
        @keyframes floatSlow { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-20px) } }
        @keyframes shimmer { 0% { transform: translateX(-150%) skewX(-20deg) } 100% { transform: translateX(300%) skewX(-20deg) } }
        @keyframes gradientMove { 0% { background-position: 0% 50% } 50% { background-position: 100% 50% } 100% { background-position: 0% 50% } }
        @keyframes pulseRing { 0% { box-shadow: 0 0 0 0 rgba(197,161,91,.6) } 70% { box-shadow: 0 0 0 20px rgba(197,161,91,0) } 100% { box-shadow: 0 0 0 0 rgba(197,161,91,0) } }
        @keyframes spinSlow { to { transform: rotate(360deg) } }
        @keyframes spinReverse { to { transform: rotate(-360deg) } }
        @keyframes iconFloat { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-5px) } }
        @keyframes twinkle { 0%,100% { opacity: .25; transform: scale(.8) } 50% { opacity: 1; transform: scale(1.2) } }
        @keyframes flicker { 0%,100% { transform: scale(1) rotate(-2deg) } 50% { transform: scale(1.12) rotate(2deg) } }
        @keyframes kenBurns { 0% { transform: scale(1) } 100% { transform: scale(1.08) } }
        .animate-float-slow { animation: floatSlow 9s ease-in-out infinite; }
        .animate-float-slower { animation: floatSlow 14s ease-in-out infinite reverse; }
        .animate-gradient-text { background-size: 200% 200%; animation: gradientMove 6s ease infinite; }
        .animate-gradient-border { background-size: 250% 250%; animation: gradientMove 5s ease infinite; }
        .animate-spin-slow { animation: spinSlow 18s linear infinite; }
        .animate-spin-slower { animation: spinReverse 30s linear infinite; }
        .animate-pulse-ring { animation: pulseRing 2.6s ease-out infinite; }
        .animate-icon-float { animation: iconFloat 3.4s ease-in-out infinite; }
        .animate-twinkle { animation: twinkle 2.8s ease-in-out infinite; }
        .animate-flicker { animation: flicker 1.8s ease-in-out infinite; }
        .animate-ken-burns { animation: kenBurns 14s ease-in-out infinite alternate; }
        .btn-shine::after {
          content: ""; position: absolute; top: 0; left: 0; width: 40%; height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,.55), transparent);
          transform: translateX(-120%) skewX(-20deg);
        }
        .btn-shine:hover::after { animation: shimmer 0.9s ease; }
        .card-shine::before {
          content: ""; position: absolute; top: 0; left: 0; width: 35%; height: 100%; z-index: 5; pointer-events: none;
          background: linear-gradient(90deg, transparent, rgba(197,161,91,.25), transparent);
          transform: translateX(-160%) skewX(-20deg);
        }
        .card-shine:hover::before { animation: shimmer 1.3s ease; }
        .card-shine-light::before {
          content: ""; position: absolute; top: 0; left: 0; width: 30%; height: 100%; z-index: 5; pointer-events: none;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,.22), transparent);
          transform: translateX(-200%) skewX(-20deg);
        }
        .card-shine-light:hover::before { animation: shimmer 1.6s ease; }
      `}</style>

      {/* Decorative background layers */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 -left-32 w-[32rem] h-[32rem] rounded-full bg-[#A30D2D]/10 blur-3xl animate-float-slow" />
        <div className="absolute top-1/2 -right-40 w-[34rem] h-[34rem] rounded-full bg-[#C5A15B]/20 blur-3xl animate-float-slower" />
        <div className="absolute -bottom-40 left-1/3 w-[28rem] h-[28rem] rounded-full bg-[#720D27]/10 blur-3xl animate-float-slow" />
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage: "radial-gradient(rgba(114,13,39,0.12) 1px, transparent 1px)",
            backgroundSize: "26px 26px",
            maskImage: "radial-gradient(ellipse at center, black 30%, transparent 80%)",
            WebkitMaskImage: "radial-gradient(ellipse at center, black 30%, transparent 80%)",
          }}
        />
      </div>

      {/* Top gold accent line */}
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#C5A15B] to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-7 gap-4">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#F9EDEF] to-[#FBF3E3] text-[#A30D2D] text-xs font-bold uppercase tracking-[0.18em] px-4 py-1.5 rounded-full border border-[#C5A15B]/40 shadow-sm mb-4">
                <Sparkles className="w-3.5 h-3.5 text-[#C5A15B]" />
                Campus Life &amp; Culture
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#242126] font-serif tracking-tight leading-tight">
                <span className="animate-gradient-text bg-gradient-to-r from-[#720D27] via-[#A30D2D] to-[#C5A15B] bg-clip-text text-transparent">
                  A Vibrant Spectrum of Culture, Tech &amp; Celebration
                </span>
              </h2>
              <div className="flex items-center gap-3 pt-4">
                <span className="h-1 w-16 rounded-full bg-gradient-to-r from-[#A30D2D] to-[#C5A15B]" />
                <span className="h-2.5 w-2.5 rotate-45 border border-[#C5A15B] bg-[#A30D2D] animate-spin-slow" />
                <span className="h-1 w-6 rounded-full bg-[#C5A15B]/60" />
              </div>
              <p className="mt-4 text-sm sm:text-base text-[#77727A] leading-relaxed pl-4 border-l-2 border-[#C5A15B]/60">
                Life at Baderia Global is an exhilarating journey balancing academic rigor with central India&apos;s most renowned festivals.
              </p>
            </div>

            <Link
              href="/events"
              className="btn-shine group relative overflow-hidden inline-flex items-center gap-2 text-xs font-bold text-white bg-gradient-to-r from-[#A30D2D] via-[#8C0B26] to-[#720D27] px-6 py-3.5 rounded-xl shadow-lg shadow-[#A30D2D]/30 ring-1 ring-[#C5A15B]/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#A30D2D]/40 shrink-0"
            >
              <span className="relative z-10">View All Campus Events</span>
              <ArrowRight className="relative z-10 w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
            </Link>
          </div>
        </Reveal>

        {/* Highlight 1: Grand Global Garba Hero Card */}
        {globalGarba && (
          <Reveal delay={100}>
            <div className="mb-7 rounded-[28px] p-[2px] bg-gradient-to-br from-[#E6C984] via-[#A30D2D] to-[#C5A15B] animate-gradient-border shadow-[0_25px_55px_-25px_rgba(114,13,39,0.45)]">
              <div className="card-shine-light group relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#720D27] via-[#A30D2D] to-[#50071A] text-white">

                {/* ===== GARBA PHOTO BANNER ===== */}
                <div className="relative h-36 sm:h-44 lg:h-[200px] w-full overflow-hidden">
                  <Image
                    src="/images/garbaevent.png"
                    alt="Grand Global Garba Utsav"
                    fill
                    sizes="(max-width: 1280px) 100vw, 1280px"
                    className="object-cover object-center animate-ken-burns"
                  />

                  {/* Colour grading overlays (maroon + gold tint, fade into card) */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#720D27]/30 via-transparent to-[#C5A15B]/15" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#720D27] via-[#720D27]/40 to-transparent" />
                  <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#50071A]/60 to-transparent" />

                  {/* Gold frame lines */}
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E6C984] to-transparent" />

                  {/* Twinkling festival sparks */}
                  <Sparkles className="absolute left-[46%] top-8 z-10 h-4 w-4 text-[#E6C984] animate-twinkle pointer-events-none" />
                  <Sparkles className="absolute left-[8%] top-16 z-10 h-3 w-3 text-[#E6C984] animate-twinkle pointer-events-none" style={{ animationDelay: "0.8s" }} />
                  <Sparkles className="absolute right-[30%] top-20 z-10 h-3.5 w-3.5 text-[#E6C984] animate-twinkle pointer-events-none" style={{ animationDelay: "1.5s" }} />
                  <Sparkles className="absolute right-8 top-10 z-10 h-3 w-3 text-[#E6C984] animate-twinkle pointer-events-none" style={{ animationDelay: "2.1s" }} />

                  {/* Badges floating on the photo */}
                  <div className="absolute bottom-4 left-4 right-4 sm:bottom-7 sm:left-8 sm:right-8 z-10 flex flex-wrap items-center gap-2 sm:gap-2.5">
                    <span className="inline-flex items-center gap-1.5 bg-gradient-to-r from-[#C5A15B] via-[#E6C984] to-[#C5A15B] text-[#242126] text-xs font-black uppercase tracking-wider px-3.5 py-1.5 rounded-full shadow-lg ring-1 ring-white/30">
                      <Flame className="w-3.5 h-3.5 text-[#720D27] animate-flicker" />
                      FLAGSHIP CULTURAL FESTIVAL
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs text-white bg-black/30 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-[#E6C984]/60">
                      <Users className="w-3 h-3 text-[#E6C984]" />
                      10,000+ Footfalls Every Year
                    </span>
                  </div>
                </div>

                {/* ===== CARD CONTENT ===== */}
                <div className="relative p-4 sm:p-5 lg:p-6">

                  {/* Ambient lighting */}
                  <div className="absolute top-0 right-0 w-96 h-96 bg-[#C5A15B]/25 rounded-full blur-3xl pointer-events-none animate-float-slow" />
                  <div className="absolute -bottom-10 -left-10 w-80 h-80 bg-[#C5A15B]/10 rounded-full blur-3xl pointer-events-none animate-float-slower" />
                  <div
                    className="absolute inset-0 opacity-[0.07] pointer-events-none"
                    style={{
                      backgroundImage:
                        "repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 1px, transparent 16px)",
                    }}
                  />

                  <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-center">
                    
                    <div className="lg:col-span-8 space-y-3">

                      <h3 className="text-xl sm:text-2xl lg:text-[30px] font-black font-serif tracking-tight leading-tight">
                        <span className="animate-gradient-text bg-gradient-to-r from-white via-[#F1D79A] to-[#E6C984] bg-clip-text text-transparent">
                          {globalGarba.title}
                        </span>
                      </h3>

                      <div className="flex items-center gap-2">
                        <span className="h-1 w-16 rounded-full bg-gradient-to-r from-[#E6C984] to-transparent" />
                        <span className="h-1 w-3 rounded-full bg-[#E6C984]" />
                      </div>
                      
                      <p className="text-xs sm:text-sm text-white/90 leading-relaxed font-normal">
                        {globalGarba.description}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                        {globalGarba.highlights.slice(0, 4).map((hl, hIdx) => (
                          <div
                            key={hIdx}
                            className="group/hl flex items-center gap-3 rounded-xl border border-[#C5A15B]/30 bg-white/[0.07] px-3.5 py-2.5 text-xs text-white/95 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#E6C984] hover:bg-white/[0.14] hover:shadow-[0_14px_30px_-12px_rgba(197,161,91,0.5)]"
                          >
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#C5A15B] to-[#E6C984] shadow-md transition-transform duration-500 group-hover/hl:rotate-12 group-hover/hl:scale-110">
                              <Sparkles className="w-3.5 h-3.5 text-[#720D27]" />
                            </span>
                            <span className="leading-snug">{hl}</span>
                          </div>
                        ))}
                      </div>

                      <div className="pt-2 flex flex-wrap items-center gap-3">
                        <Link
                          href="/events/global-garba"
                          className="btn-shine group/btn relative overflow-hidden inline-flex items-center gap-2 text-xs font-bold text-[#242126] bg-gradient-to-r from-[#C5A15B] via-[#E6C984] to-[#C5A15B] px-4 py-2.5 rounded-lg shadow-lg shadow-black/30 ring-1 ring-white/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                        >
                          <span className="relative z-10">Read Full Garba Highlights &amp; History</span>
                          <ArrowRight className="relative z-10 w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-1.5" />
                        </Link>

                        <Link
                          href="/gallery"
                          className="group/gal inline-flex items-center gap-1.5 text-xs font-bold text-white/95 hover:text-[#F1D79A] rounded-xl border border-white/40 hover:border-[#E6C984] bg-white/5 hover:bg-white/10 px-4 py-2.5 backdrop-blur transition-all duration-300 hover:-translate-y-0.5"
                        >
                          View Garba Photo Gallery
                        </Link>
                      </div>
                    </div>

                    {/* Garba visual badge */}
                    <div className="lg:col-span-4">
                      <div className="relative rounded-[26px] p-[2px] bg-gradient-to-br from-[#E6C984] via-white/30 to-[#C5A15B] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5)] transition-transform duration-500 hover:-translate-y-2 hover:rotate-[0.6deg]">
                        <div className="relative flex flex-col items-center justify-center p-4 bg-gradient-to-br from-[#8C0B26] via-[#720D27] to-[#50071A] rounded-[20px] text-center space-y-2.5 overflow-hidden">
                          <div className="pointer-events-none absolute -top-12 -right-12 h-40 w-40 rounded-full bg-[#C5A15B]/25 blur-3xl" />
                          <div className="pointer-events-none absolute -bottom-14 -left-14 h-40 w-40 rounded-full bg-white/10 blur-3xl" />

                          {/* Medallion */}
                          <div className="relative">
                            <div className="absolute -inset-3 rounded-full border border-dashed border-[#E6C984]/60 animate-spin-slow" />
                            <div className="absolute -inset-6 rounded-full border border-[#E6C984]/25 animate-spin-slower" />
                            <div className="animate-pulse-ring relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#E6C984] via-[#C5A15B] to-[#E6C984] p-[3px]">
                              <div className="flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-[#C5A15B] to-[#E6C984] text-[#720D27] font-serif font-black text-3xl shadow-inner">
                                GG
                              </div>
                            </div>
                          </div>

                          <div className="relative pt-2">
                            <span className="text-3xl sm:text-4xl font-black text-white font-serif block leading-tight">
                              10,000+
                            </span>
                            <span className="text-xs font-bold text-[#E6C984] uppercase tracking-[0.15em] block mt-1">
                              Participants &amp; Spectators
                            </span>
                            <span className="text-[11px] text-white/75 block mt-1.5">
                              Central India&apos;s Largest College Garba
                            </span>
                          </div>
                          <div className="relative pt-3 border-t border-[#C5A15B]/40 w-full text-[11px] text-white/85 leading-relaxed">
                            Cash Prizes for Best Costume, Mr. Global &amp; Ms. Global
                          </div>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        )}

        {/* Other Notable Events: Umang & Technova */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {eventsData.filter((e) => e.id !== "global-garba").slice(0, 2).map((ev, evIdx) => (
            <Reveal key={ev.id} delay={evIdx * 150} className="h-full">
              <div className="group h-full rounded-[28px] p-[1.5px] bg-gradient-to-br from-[#C5A15B]/60 via-[#EBDDDF] to-[#C5A15B]/40 shadow-[0_14px_35px_-16px_rgba(50,25,25,0.3)] transition-all duration-500 hover:-translate-y-3 hover:from-[#C5A15B] hover:via-[#A30D2D] hover:to-[#C5A15B] hover:shadow-[0_40px_80px_-22px_rgba(163,13,45,0.5)]">
                <div className="card-shine relative h-full overflow-hidden rounded-[26px] bg-gradient-to-br from-white via-[#FFFEFC] to-[#FBF2E4] p-4 sm:p-5 flex flex-col justify-between">
                  <div className="absolute top-0 left-0 h-1 w-0 bg-gradient-to-r from-[#A30D2D] via-[#C5A15B] to-[#720D27] transition-all duration-700 group-hover:w-full" />
                  <div className="pointer-events-none absolute -top-14 -right-14 h-44 w-44 rounded-full bg-[#C5A15B]/15 blur-3xl transition-all duration-700 group-hover:scale-150 group-hover:bg-[#C5A15B]/30" />
                  <div className="pointer-events-none absolute -bottom-16 -left-16 h-40 w-40 rounded-full bg-[#A30D2D]/0 blur-3xl transition-all duration-700 group-hover:bg-[#A30D2D]/10" />
                  <Sparkles className="pointer-events-none absolute right-5 bottom-24 h-24 w-24 text-[#A30D2D]/[0.04] transition-all duration-700 group-hover:rotate-12 group-hover:scale-125 group-hover:text-[#C5A15B]/[0.15]" />

                  <div className="relative space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-extrabold uppercase tracking-[0.15em] bg-gradient-to-r from-[#A30D2D] to-[#720D27] text-white px-3 py-1.5 rounded-full shadow-md ring-1 ring-[#C5A15B]/40">
                        {ev.category}
                      </span>
                      <span className="text-xs font-semibold text-gray-600 flex items-center gap-1.5 bg-white/90 px-2.5 py-1 rounded-full border border-[#C5A15B]/30 shadow-sm">
                        <Calendar className="w-3.5 h-3.5 text-[#C5A15B]" />
                        {ev.date}
                      </span>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <div className="animate-icon-float flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#C5A15B]/60 bg-gradient-to-br from-[#A30D2D] to-[#65091D] shadow-[0_4px_0_#3a0610,0_12px_22px_rgba(163,13,45,0.35)] transition-all duration-500 group-hover:-rotate-6 group-hover:scale-110">
                        {evIdx === 0 ? (
                          <Trophy className="h-5 w-5 text-[#F8D990]" />
                        ) : (
                          <Award className="h-5 w-5 text-[#F8D990]" />
                        )}
                      </div>
                      <div>
                        <h3 className="font-serif text-xl font-black text-[#242126] group-hover:text-[#A30D2D] transition-colors duration-300 leading-snug">
                          {ev.title}
                        </h3>
                        <span className="text-xs text-[#A30D2D] font-semibold block mt-1">
                          {ev.subtitle}
                        </span>
                      </div>
                    </div>

                    <div className="h-px w-full bg-gradient-to-r from-[#C5A15B]/60 via-gray-200 to-transparent" />

                    <p className="text-xs sm:text-[13px] text-[#77727A] leading-relaxed line-clamp-3">
                      {ev.description}
                    </p>

                    <div className="space-y-1.5 pt-1">
                      {ev.highlights.slice(0, 2).map((hl, hIdx) => (
                        <div
                          key={hIdx}
                          className="flex items-start gap-2 text-xs text-gray-700 bg-white/80 border border-[#EBDDDF] rounded-lg px-2.5 py-1.5 transition-all duration-300 group-hover:border-[#C5A15B]/50 group-hover:translate-x-1"
                          style={{ transitionDelay: `${hIdx * 70}ms` }}
                        >
                          <Sparkles className="w-3.5 h-3.5 text-[#A30D2D] shrink-0 mt-px" />
                          <span className="line-clamp-1">{hl}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="relative pt-3 mt-3 border-t border-[#C5A15B]/30 flex items-center justify-between gap-3">
                    <Link
                      href={ev.id === "umang-fest" ? "/events/umang-fest" : "/events"}
                      className="btn-shine group/btn relative overflow-hidden inline-flex items-center gap-1.5 text-xs font-bold text-white bg-gradient-to-r from-[#A30D2D] via-[#8C0B26] to-[#720D27] px-4 py-2.5 rounded-xl shadow-lg shadow-[#A30D2D]/30 ring-1 ring-[#C5A15B]/40 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#A30D2D]/40"
                    >
                      <span className="relative z-10">Explore Event Highlights</span>
                      <ArrowRight className="relative z-10 w-3 h-3 transition-transform duration-300 group-hover/btn:translate-x-1.5" />
                    </Link>
                    <span className="inline-flex items-center gap-1.5 text-[11px] text-[#8A672E] font-bold bg-gradient-to-r from-[#FBF3E3] to-[#F4E4BD] border border-[#C5A15B]/40 px-3 py-1.5 rounded-full shadow-sm">
                      <Users className="w-3 h-3 text-[#C5A15B]" />
                      {ev.footfall}
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

      </div>

      {/* Bottom gold accent line */}
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#C5A15B]/80 to-transparent" />
    </section>
  );
}