"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Cormorant_Garamond } from "next/font/google";
import { ChevronLeft, ChevronRight, Pause, Play, X } from "lucide-react";

const display = Cormorant_Garamond({ subsets: ["latin"], weight: ["600", "700"] });
const SLIDE_MS = 5000;

const SLIDES = [
  { short: "Campus", title: "College building and campus entrance", image: "/images/home/hero/campus.webp", position: "46% center" },
  { short: "Garba", title: "Grand Global Garba", image: "/images/home/hero/global-garba.webp", position: "57% center" },
  { short: "Hackathons", title: "Technical festivals and hackathons", image: "/images/home/hero/hackathon.webp" },
  { short: "Labs", title: "Classrooms, laboratories and practical sessions", image: "/images/home/hero/labs.webp" },
  { short: "Academies", title: "AWS Academy and active learning academies", image: "/images/home/hero/academies.webp", academies: true },
  { short: "Placements", title: "Placements and student achievements", image: "/images/home/hero/placement.webp" },
  { short: "NCC & Sports", title: "NCC and sports", image: "/images/home/hero/ncc-sports.webp" },
  { short: "Umang", title: "Umang annual cultural festival", image: "/images/home/hero/umang.webp" },
];

const round =
  "flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/40 bg-black/30 text-white backdrop-blur transition hover:bg-white hover:text-[#8A0A22] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FFD21F]";

export default function HeroSection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [intro, setIntro] = useState(true);
  const [videoOpen, setVideoOpen] = useState(false);
  const touchX = useRef(null);
  const total = SLIDES.length;
  const slide = SLIDES[active];
  const stopped = paused || videoOpen || intro;

  const move = useCallback((step) => setActive((i) => (i + step + total) % total), [total]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPaused(true);
      setIntro(false);
    }
  }, []);

  useEffect(() => {
    if (!videoOpen) return;
    const onKey = (e) => e.key === "Escape" && setVideoOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [videoOpen]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Campus highlights"
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const delta = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(delta) > 45) move(delta < 0 ? 1 : -1);
      }}
      className="relative bg-[#1b0207] text-white"
    >
      <h1 className="sr-only">Baderia Global Institute of Engineering and Management, Jabalpur</h1>

      <div className="relative overflow-hidden lg:h-[calc(100svh-130px)]">
        {/* Mobile only: the current photo glows behind the card */}
        <Image key={`glow-${active}`} src={SLIDES[active].image} alt="" fill sizes="50vw" className="scale-125 object-cover opacity-50 blur-3xl lg:hidden" />
        <div className="relative mx-6 mt-8 lg:m-0 lg:h-full">
        <span aria-hidden="true" className="absolute inset-0 -rotate-6 rounded-[28px] border border-[#E8C872]/40 bg-[#8A0A22]/80 lg:hidden" />
        <span aria-hidden="true" className="absolute inset-0 rotate-3 rounded-[28px] bg-gradient-to-br from-[#FFE9A8] to-[#C9961A] lg:hidden" />
        <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] border-4 border-white shadow-2xl shadow-black/60 sm:aspect-[16/9] lg:aspect-auto lg:h-full lg:rounded-none lg:border-0 lg:shadow-none">
        <div className="flex h-full transition-transform duration-1000 ease-[cubic-bezier(.77,0,.18,1)] motion-reduce:transition-none" style={{ transform: `translateX(-${active * 100}%)` }}>
          {SLIDES.map((item, i) => (
            <div key={item.title} className="relative h-full w-full shrink-0 overflow-hidden" aria-hidden={i !== active}>
              {item.contain && <Image src={item.image} alt="" fill sizes="100vw" className="scale-110 object-cover opacity-60 blur-2xl" />}
              <Image src={item.image} alt={item.title} fill priority={i === 0} sizes="100vw" quality={90}
                className={item.contain ? "object-contain lg:pb-44" : "object-cover"} style={{ objectPosition: item.position || "center" }} />
            </div>
          ))}
        </div>
          <span key={`shine-${active}`} aria-hidden="true" className="shine pointer-events-none absolute inset-0 lg:hidden" />
        </div>
        {/* Spinning admission stamp */}
        <Link href="/admissions/apply" aria-label="Admissions open 2026-27" className="absolute -right-3 -top-7 flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#FFD21F] bg-[#8A0A22] shadow-xl lg:hidden">
          <svg viewBox="0 0 100 100" className="spin absolute inset-0 h-full w-full fill-[#FFE9A8]">
            <path id="stamp-ring" d="M50 50m-36 0a36 36 0 1 1 72 0a36 36 0 1 1-72 0" fill="none" />
            <text fontSize="11" fontWeight="700"><textPath href="#stamp-ring" textLength="222">ADMISSIONS OPEN • 2026-27 •</textPath></text>
          </svg>
          <span className="text-2xl text-[#FFD21F]">★</span>
        </Link>
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-3/5 bg-gradient-to-t from-black/75 to-transparent lg:block" />

        {/* Opening window: the first photograph seen through GLOBAL */}
        {/* {intro && (
          <div className="window pointer-events-none absolute inset-0 z-10" onAnimationEnd={() => setIntro(false)} aria-hidden="true">
            <svg viewBox="0 0 1000 400" preserveAspectRatio="xMidYMid meet" className="h-full w-full overflow-visible">
              <mask id="global-window" maskUnits="userSpaceOnUse" x="-3000" y="-3000" width="7000" height="7000">
                <rect x="-3000" y="-3000" width="7000" height="7000" fill="white" />
                <text x="500" y="270" textAnchor="middle" textLength="940" lengthAdjust="spacingAndGlyphs" fontSize="240" fontWeight="900" fontFamily="'Arial Black', Arial, sans-serif" fill="black">GLOBAL</text>
              </mask>
              <rect x="-3000" y="-3000" width="7000" height="7000" fill="#FBF6EC" mask="url(#global-window)" />
            </svg>
          </div>
        )} */}
        {intro && (
          <div className="window pointer-events-none absolute inset-0 z-10" onAnimationEnd={() => setIntro(false)} aria-hidden="true">
            <svg viewBox="0 0 1000 400" preserveAspectRatio="xMidYMid meet" className="h-full w-full overflow-visible">
              <mask id="global-window" maskUnits="userSpaceOnUse" x="-3000" y="-3000" width="7000" height="7000">
                <rect x="-3000" y="-3000" width="7000" height="7000" fill="white" />
                <text x="500" y="285" textAnchor="middle" textLength="940" lengthAdjust="spacingAndGlyphs" fontSize="240" fontWeight="900" fontFamily="'Arial Black', Arial, sans-serif" fill="black">GLOBAL</text>
              </mask>
              <rect x="-3000" y="-3000" width="7000" height="7000" fill="#FBF6EC" mask="url(#global-window)" />

              <text x="500" y="85" textAnchor="middle" textLength="460" fontSize="72" fontWeight="900" fontFamily="Arial, sans-serif" fill="#8A0A22">BADERIA</text>
              <text x="500" y="365" textAnchor="middle" textLength="420" fontSize="56" fontWeight="700" fontFamily="Arial, sans-serif" fill="#8A0A22">THE BEST</text>
            </svg>
          </div>
        )}

        <div className="relative flex flex-col gap-5 items-center px-5 pb-6 pt-8 text-center lg:items-end lg:text-left lg:absolute lg:inset-x-0 lg:bottom-0 lg:flex-row lg:items-end lg:justify-between lg:px-14 lg:pb-10">
          <div>
            <h2 key={active} className={`${display.className} rise flex min-h-[4.5rem] max-w-2xl items-center justify-center text-balance text-3xl font-bold leading-tight lg:block lg:min-h-0 lg:text-5xl`}>{SLIDES[active].title}</h2>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <Link href="/admissions/apply" className="pulse w-full rounded-full bg-[#FFD21F] text-center sm:w-auto px-7 py-3.5 text-sm font-bold text-[#38040f] transition hover:bg-white">Enquire about admission</Link>
              <button type="button" onClick={() => setVideoOpen(true)} aria-label="Watch campus video" title="Watch campus video" className={round}><Play className="h-4 w-4 fill-current" /></button>
              {SLIDES[active].academies && (
                <Link href="/academics/learning-academies" className="rounded-full border border-white/70 px-6 py-3 text-sm font-bold hover:bg-white/10">Explore Academies</Link>
              )}
            </div>
          </div>
          <div className="flex shrink-0 flex-col items-center gap-3 lg:mr-44 lg:items-end">
            <div className="flex gap-1.5">
              {SLIDES.map((item, i) => (
                <button key={item.title} type="button" onClick={() => setActive(i)} aria-label={`Go to ${item.title}`} aria-current={i === active ? "true" : undefined} className="py-2">
                  <span className={`block h-1 overflow-hidden rounded-full bg-white/40 transition-all duration-500 ${i === active ? "w-10" : "w-3"}`}>
                    {i === active && (
                      <span className="bar block h-full origin-left bg-white" style={{ animationPlayState: stopped ? "paused" : "running", animationDuration: `${SLIDE_MS}ms` }} onAnimationEnd={() => move(1)} />
                    )}
                  </span>
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => move(-1)} aria-label="Previous slide" className={round}><ChevronLeft className="h-5 w-5" /></button>
              <button type="button" onClick={() => setPaused((v) => !v)} aria-label={paused ? "Play slideshow" : "Pause slideshow"} className={round}>
                {paused ? <Play className="h-4 w-4 fill-current" /> : <Pause className="h-4 w-4 fill-current" />}
              </button>
              <button type="button" onClick={() => move(1)} aria-label="Next slide" className={round}><ChevronRight className="h-5 w-5" /></button>
            </div>
          </div>
        </div>
      </div>

      {videoOpen && (
        <div role="dialog" aria-modal="true" aria-label="Campus video" className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4" onClick={() => setVideoOpen(false)}>
          <button type="button" autoFocus aria-label="Close video" className={`absolute right-4 top-4 ${round}`}><X className="h-5 w-5" /></button>
          <video src="/videos/global-video.mp4" controls autoPlay playsInline onClick={(e) => e.stopPropagation()} className="max-h-[85vh] w-full max-w-5xl rounded-xl" />
        </div>
      )}

      <style jsx global>{`
        @media (max-width: 1023px) and (prefers-reduced-motion: no-preference) { .pulse { animation: heroPulse 2s infinite; } }
        @keyframes heroPulse { 0% { box-shadow: 0 0 0 0 rgba(255,210,31,.7); } 70%, 100% { box-shadow: 0 0 0 14px rgba(255,210,31,0); } }
      `}</style>

      <style jsx>{`
        .rise { animation: rise 800ms 450ms cubic-bezier(.2,.7,.2,1) both; }
        .bar { animation: fill linear both; }
        @keyframes rise { from { opacity: 0; transform: translateY(28px); filter: blur(10px); } to { opacity: 1; transform: none; filter: blur(0); } }
        .window { animation: openWindow 2.8s cubic-bezier(.7,0,.84,0) both; }
        @keyframes openWindow { 0%, 40% { transform: scale(1); opacity: 1; } 90% { opacity: 1; } 100% { transform: scale(9); opacity: 0; } }
        .shine { background: linear-gradient(110deg, transparent 35%, rgba(255,255,255,.55) 50%, transparent 65%); transform: translateX(-100%); animation: sweep 1.4s .8s ease-out forwards; }
        .spin { animation: spin 12s linear infinite; }
        @keyframes sweep { to { transform: translateX(100%); } }
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes fill { from { transform: scaleX(0); } to { transform: scaleX(1); } }
        @media (prefers-reduced-motion: reduce) { .rise, .bar { animation: none; } .window { display: none; } .shine, .spin { animation: none; } }
      `}</style>
    </section>
  );
}