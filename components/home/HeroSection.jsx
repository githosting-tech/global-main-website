
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Cormorant_Garamond } from "next/font/google";
import { ChevronLeft, ChevronRight, Pause, Play, X } from "lucide-react";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["600", "700"],
});

const SLIDE_MS = 5000;

const SLIDES = [
  {
    short: "Campus",
    title: "College building and campus entrance",
    image: "/images/home/hero/campus.webp",
    position: "46% center",
  },
  {
    short: "Garba",
    title: "Grand Global Garba",
    image: "/images/home/hero/global-garba.webp",
    position: "57% center",
  },
  {
    short: "Hackathons",
    title: "Technical festivals and hackathons",
    image: "/images/home/hero/hackathon.webp",
  },
  {
    short: "Labs",
    title: "Classrooms, laboratories and practical sessions",
    image: "/images/home/hero/labs.webp",
  },
  {
    short: "Academies",
    title: "AWS Academy and active learning academies",
    image: "/images/home/hero/academies.webp",
    academies: true,
  },
  {
    short: "Placements",
    title: "Placements and student achievements",
    image: "/images/placement.png",
    contain: true,
  },
  {
    short: "NCC & Sports",
    title: "NCC and sports",
    image: "/images/home/hero/ncc-sports.webp",
  },
  {
    short: "Umang",
    title: "Umang annual cultural festival",
    image: "/images/home/hero/umang.webp",
  },
];

const round =
  "flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#FFD21F]/60 bg-black/30 text-white transition hover:bg-[#FFD21F] hover:text-[#38040f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FFD21F]";

export default function HeroSection() {
  const [turn, setTurn] = useState(0);
  const [paused, setPaused] = useState(false);
  const [intro, setIntro] = useState(true);
  const [heroReady, setHeroReady] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);

  const touchX = useRef(null);

  const total = SLIDES.length;
  const active = ((turn % total) + total) % total;
  const slide = SLIDES[active];

  const stopped = paused || videoOpen || intro;

  const move = useCallback(
    (step) => setTurn((t) => t + step),
    []
  );

  const goTo = (i) => {
    let step = (i - active + total) % total;
    if (step > total / 2) step -= total;
    move(step);
  };

  // IMPORTANT:
  // Wait for AlumniPopup to close before showing HeroSection.
  useEffect(() => {
    const handlePopupClosed = () => {
      setIntro(true);
      setHeroReady(true);
    };

    window.addEventListener(
      "alumni-popup-closed",
      handlePopupClosed
    );

    return () => {
      window.removeEventListener(
        "alumni-popup-closed",
        handlePopupClosed
      );
    };
  }, []);

  // Video escape handler
  useEffect(() => {
    if (!videoOpen) return;

    const onKey = (e) =>
      e.key === "Escape" && setVideoOpen(false);

    window.addEventListener("keydown", onKey);

    return () =>
      window.removeEventListener("keydown", onKey);
  }, [videoOpen]);

  // Keep HeroSection hidden until popup closes.
  if (!heroReady) return null;

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Campus highlights"
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;

        const delta =
          e.changedTouches[0].clientX - touchX.current;

        if (Math.abs(delta) > 45) {
          move(delta < 0 ? 1 : -1);
        }

        touchX.current = null;
      }}
      className="relative overflow-hidden bg-[radial-gradient(ellipse_at_50%_40%,#A30D2B_0%,#54061A_45%,#140105_100%)] text-white [--w:76vw] [--s:1.12] sm:[--w:54vw] sm:[--s:1.15] lg:[--w:clamp(320px,calc((100svh_-_330px)*1.2),42vw)] lg:[--s:1.25]"
    >
      <h1 className="sr-only">
        Baderia Global Institute of Engineering and Management,
        Jabalpur
      </h1>

      {/* Background image */}
      <Image
        src="/images/home/hero/campus.webp"
        alt=""
        fill
        sizes="100vw"
        className="pointer-events-none scale-[1.12] object-cover opacity-95 blur-[2px] brightness-110 contrast-110 saturate-125"
        style={{
          transform:
            "perspective(1200px) scale(1.12) rotateX(2deg)",
        }}
      />

      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(163,13,43,.18)_0%,rgba(84,6,26,.38)_55%,rgba(20,1,5,.68)_100%)]"
      />

      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#160006]/50 via-transparent to-[#8A0A22]/10"
      />

      <div className="relative flex flex-col items-center px-4 py-6 lg:h-[calc(100svh-130px)] lg:min-h-[600px]">

        {/* Spinning admission stamp */}
        <Link
          href="/admissions/apply"
          aria-label="Admissions open 2026-27"
          className="absolute right-3 top-3 z-[5] flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#FFD21F] bg-[#8A0A22] shadow-xl lg:right-8 lg:top-6 lg:h-28 lg:w-28"
        >
          <svg
            viewBox="0 0 100 100"
            className="spin absolute inset-0 h-full w-full fill-[#FFE9A8]"
          >
            <path
              id="stamp-ring"
              d="M50 50m-36 0a36 36 0 1 1 72 0a36 36 0 1 1-72 0"
              fill="none"
            />
            <text fontSize="11" fontWeight="700">
              <textPath href="#stamp-ring" textLength="222">
                ADMISSIONS OPEN • 2026-27 •
              </textPath>
            </text>
          </svg>

          <span className="text-2xl text-[#FFD21F]">★</span>
        </Link>

        {/* 3D Ring */}
        <div className="relative z-0 mt-16 h-[calc(var(--w)*0.9*var(--s)+30px)] w-full [perspective:1600px] sm:mt-12 lg:mt-0 lg:h-auto lg:min-h-0 lg:flex-1">

          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-[10%] bottom-0 h-12 rounded-[50%] bg-[#FFD21F]/30 blur-2xl"
          />

          <div
            className="ring3d absolute left-1/2 top-1/2 h-0 w-0"
            style={{
              transform: `translateZ(calc(var(--w) * -1.6)) rotateY(${turn * -45}deg)`,
            }}
          >
            {SLIDES.map((item, i) => {
              const on = i === active;

              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => goTo(i)}
                  tabIndex={-1}
                  aria-hidden={!on}
                  className={`absolute ${
                    item.contain
                      ? "aspect-[3/2]"
                      : "aspect-[4/3] sm:aspect-[16/10]"
                  } w-[var(--w)] overflow-hidden rounded-2xl sm:rounded-3xl border-2 transition-all duration-1000 ease-[cubic-bezier(.7,0,.2,1)] [backface-visibility:hidden] motion-reduce:transition-none ${
                    on
                      ? "border-[#D7B9B5] shadow-[0_15px_45px_rgba(0,0,0,0.35)]"
                      : "border-white/30"
                  }`}
                  style={{
                    width: on
                      ? "calc(var(--w) * var(--s))"
                      : "var(--w)",
                    left: on
                      ? "calc(var(--w) * var(--s) / -2)"
                      : "calc(var(--w) / -2)",
                    top: 0,
                    transform: `translateY(-50%) rotateY(${i * 45}deg) translateZ(calc(var(--w) * 1.6))`,
                  }}
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    priority={i === 0 || on}
                    quality={95}
                    sizes="(max-width: 649px) 90vw, (max-width: 1023px) 70vw, 55vw"
                    className={`h-full w-full object-cover transition duration-1000 ${
                      on ? "" : "brightness-[.45]"
                    }`}
                    style={{
                      objectPosition: item.position || "center",
                    }}
                  />

                  {on && !item.contain && (
                    <>
                      <span
                        aria-hidden="true"
                        className="shine pointer-events-none absolute inset-0"
                      />

                      <span className="absolute inset-x-0 bottom-0 flex justify-center bg-gradient-to-t from-black/85 via-black/45 to-transparent px-3 pb-3 pt-14">
                        <span
                          className={`${display.className} rise text-balance text-center text-base font-bold leading-tight text-[#FFF3D0] lg:text-3xl`}
                        >
                          {item.title}
                        </span>
                      </span>
                    </>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <h2 className="sr-only">{slide.title}</h2>

        {/* Controls and admission buttons */}
        <div className="mt-3 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => move(-1)}
            aria-label="Previous slide"
            className={round}
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() => setPaused((v) => !v)}
            aria-label={paused ? "Play slideshow" : "Pause slideshow"}
            className={round}
          >
            {paused ? (
              <Play className="h-4 w-4 fill-current" />
            ) : (
              <Pause className="h-4 w-4 fill-current" />
            )}
          </button>

          <button
            type="button"
            onClick={() => move(1)}
            aria-label="Next slide"
            className={round}
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <Link
            href="/admissions/apply"
            className="rounded-full bg-[#f2e8e2] px-7 py-3.5 text-sm font-bold text-[#8A0A22] shadow-lg shadow-black/20 transition-all duration-300 hover:bg-[#FFFFFF] hover:text-[#65071B] hover:shadow-xl"
          >
            Enquire about admission
          </Link>

          <button
            type="button"
            onClick={() => setVideoOpen(true)}
            aria-label="Watch campus video"
            title="Watch campus video"
            className={round}
          >
            <Play className="h-4 w-4 fill-current" />
          </button>

          {slide.academies && (
            <Link
              href="/academics/learning-academies"
              className="rounded-full border border-[#F2E8E2]/80 bg-[#F2E8E2]/5 px-6 py-3 text-sm font-bold text-[#F2E8E2] shadow-md shadow-black/10 transition-all duration-300 hover:border-[#F2E8E2] hover:bg-[#F2E8E2] hover:text-[#8A0A22] hover:shadow-lg"
            >
              Explore Academies
            </Link>
          )}
        </div>

        {/* Name tabs */}
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {SLIDES.map((item, i) => (
            <button
              key={item.title}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Go to ${item.title}`}
              aria-current={i === active ? "true" : undefined}
              className={`relative overflow-hidden rounded-full border px-4 py-1.5 text-xs font-semibold transition ${
                i === active
                  ? "border-[#FFD21F] text-[#FFD21F]"
                  : "border-white/20 text-white/80 hover:border-white/70"
              }`}
            >
              {item.short}

              {i === active && (
                <span
                  key={turn}
                  className="bar absolute inset-x-0 bottom-0 h-[3px] origin-left bg-[#FFD21F]"
                  style={{
                    animationPlayState: stopped ? "paused" : "running",
                    animationDuration: `${SLIDE_MS}ms`,
                  }}
                  onAnimationEnd={() => move(1)}
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* GLOBAL Intro animation */}
      {intro && (
        <div
          className="window pointer-events-none absolute inset-0 z-10"
          onAnimationEnd={() => setIntro(false)}
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1000 400"
            preserveAspectRatio="xMidYMid meet"
            className="h-full w-full overflow-visible"
          >
            <mask
              id="global-window"
              maskUnits="userSpaceOnUse"
              x="-3000"
              y="-3000"
              width="7000"
              height="7000"
            >
              <rect
                x="-3000"
                y="-3000"
                width="7000"
                height="7000"
                fill="white"
              />

              <text
                x="500"
                y="285"
                textAnchor="middle"
                textLength="940"
                lengthAdjust="spacingAndGlyphs"
                fontSize="240"
                fontWeight="900"
                fontFamily="'Arial Black', Arial, sans-serif"
                fill="black"
              >
                GLOBAL
              </text>
            </mask>

            <rect
              x="-3000"
              y="-3000"
              width="7000"
              height="7000"
              fill="#FBF6EC"
              mask="url(#global-window)"
            />

            <text
              x="500"
              y="85"
              textAnchor="middle"
              textLength="460"
              fontSize="72"
              fontWeight="900"
              fontFamily="Arial, sans-serif"
              fill="#8A0A22"
            >
              BADERIA
            </text>

            <text
              x="500"
              y="365"
              textAnchor="middle"
              textLength="420"
              fontSize="56"
              fontWeight="700"
              fontFamily="Arial, sans-serif"
              fill="#8A0A22"
            >
              THE BEST
            </text>
          </svg>
        </div>
      )}

      {/* Campus video popup */}
      {videoOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Campus video"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
          onClick={() => setVideoOpen(false)}
        >
          <button
            type="button"
            autoFocus
            onClick={() => setVideoOpen(false)}
            aria-label="Close video"
            className={`absolute right-4 top-4 ${round}`}
          >
            <X className="h-5 w-5" />
          </button>

          <video
            src="/videos/global-video.mp4"
            controls
            autoPlay
            playsInline
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] w-full max-w-5xl rounded-xl"
          />
        </div>
      )}

      <style jsx>{`
        .ring3d {
          transform-style: preserve-3d;
          transition: transform 1.2s cubic-bezier(0.7, 0, 0.2, 1);
        }

        .word {
          color: transparent;
          -webkit-text-stroke: 1.5px rgba(255, 210, 31, 0.45);
        }

        .rise {
          animation: rise 700ms cubic-bezier(0.2, 0.7, 0.2, 1) both;
        }

        .bar {
          animation: fill linear both;
        }

        .window {
          animation: openWindow 2.8s cubic-bezier(0.7, 0, 0.84, 0) both;
        }

        .shine {
          background: linear-gradient(
            110deg,
            transparent 35%,
            rgba(255, 255, 255, 0.5) 50%,
            transparent 65%
          );
          transform: translateX(-100%);
          animation: sweep 1.4s 0.9s ease-out forwards;
        }

        @keyframes sweep {
          to {
            transform: translateX(100%);
          }
        }

        .spin {
          animation: spin 12s linear infinite;
        }

        @keyframes rise {
          from {
            opacity: 0;
            transform: translateY(20px);
            filter: blur(8px);
          }
          to {
            opacity: 1;
            transform: none;
            filter: blur(0);
          }
        }

        @keyframes openWindow {
          0%,
          40% {
            transform: scale(1);
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: scale(9);
            opacity: 0;
          }
        }

        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes fill {
          from {
            transform: scaleX(0);
          }
          to {
            transform: scaleX(1);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .ring3d {
            transition: none;
          }

          .shine,
          .rise,
          .bar,
          .spin,
          .window {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
