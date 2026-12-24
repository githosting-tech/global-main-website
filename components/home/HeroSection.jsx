"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  Award,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  FlaskConical,
  GraduationCap,
  Image as ImageIcon,
  Phone,
  Play,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

import { collegeData } from "@/lib/data/collegeData";

// Primary hero photography
const HERO_PHOTO = "/images/college-image.png";

// Campus video candidates
const VIDEO_SOURCES = [{ src: "/videos/global-video.mp4", type: "video/mp4" }];

// Campus interactive exploration tabs
const TABS = [
  {
    key: "view",
    label: "Campus View",
    icon: ImageIcon,
    badge: "45+ Acre Lush Green Infrastructure",
    description:
      "Architectural grandeur and sprawling eco-friendly university grounds in Jabalpur.",
  },
  {
    key: "life",
    label: "Campus Life",
    icon: Users,
    badge: "Vibrant Student Community",
    description:
      "1 MP Armored Squadron NCC training, clubs, sports facilities and student council.",
  },
  {
    key: "labs",
    label: "Labs & Innovation",
    icon: FlaskConical,
    badge: "High Performance GPU Labs",
    description:
      "AI/ML research clusters, advanced robotics, civil structures and core engineering wings.",
  },
  {
    key: "events",
    label: "Events & Activities",
    icon: CalendarDays,
    badge: "National Fests & Global Garba",
    description:
      "Annual cultural extravaganzas, corporate hackathons, and techno-management summits.",
  },
];

// Key Performance Statistics
const PERFORMANCE_STATS = [
  {
    value: "₹46.71",
    unit: "LPA",
    label: "Highest CTC",
    note: "Gitpod International Offer",
    highlight: true,
  },
  {
    value: "1,200+",
    unit: "",
    label: "Placement Offers",
    note: "250+ Visiting MNCs",
    highlight: false,
  },
 {
  value: `${new Date().getFullYear() - 2009}+`,
  unit: "",
  label: "Years Excellence",
  note: "Founded in 2009",
  highlight: false,
},
  {
    value: "45+",
    unit: "Acres",
    label: "Acre Campus",
    note: "Lush Green Infrastructure",
    highlight: false,
  },
];

export default function HeroSection() {
  const [mediaMode, setMediaMode] = useState("photo");
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [sourceIndex, setSourceIndex] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [showPlacementSlide, setShowPlacementSlide] = useState(false);

  const videoRef = useRef(null);
  const shouldAutoPlayOnLoadRef = useRef(false);

  // Detect mobile devices
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();

    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Detect reduced-motion preference
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");

    setReduceMotion(mq.matches);

    const updateMotion = (e) => setReduceMotion(e.matches);

    mq.addEventListener("change", updateMotion);

    return () => mq.removeEventListener("change", updateMotion);
  }, []);

  const attemptPlayVideo = useCallback(async () => {
    const video = videoRef.current;
    if (!video) return;

    try {
      if (video.readyState === 0) {
        video.load();
      }
      video.currentTime = 0;
      await video.play();
      shouldAutoPlayOnLoadRef.current = false;
      setMediaMode("video");
      setIsVideoPlaying(true);
    } catch {
      if (sourceIndex < VIDEO_SOURCES.length - 1) {
        shouldAutoPlayOnLoadRef.current = true;
        setSourceIndex((prev) => prev + 1);
      } else {
        shouldAutoPlayOnLoadRef.current = false;
        setVideoFailed(true);
        setMediaMode("photo");
        setIsVideoPlaying(false);
      }
    }
  }, [sourceIndex]);

  // Reload video element whenever sourceIndex advances
  useEffect(() => {
    const video = videoRef.current;
    if (!video || isMobile || reduceMotion || videoFailed) return;

    video.load();

    if (shouldAutoPlayOnLoadRef.current) {
      video
        .play()
        .then(() => {
          shouldAutoPlayOnLoadRef.current = false;
          setMediaMode("video");
          setIsVideoPlaying(true);
        })
        .catch(() => {
          if (sourceIndex < VIDEO_SOURCES.length - 1) {
            setSourceIndex((prev) => prev + 1);
          } else {
            shouldAutoPlayOnLoadRef.current = false;
            setVideoFailed(true);
            setMediaMode("photo");
            setIsVideoPlaying(false);
          }
        });
    }
  }, [sourceIndex, isMobile, reduceMotion, videoFailed]);

  // Switch hero card every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setShowPlacementSlide((prev) => !prev);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Play video ONLY when the user clicks the button
  const playVideoNow = useCallback(() => {
    if (isMobile || reduceMotion) return;

    if (videoFailed) {
      setVideoFailed(false);
      setSourceIndex(0);
      shouldAutoPlayOnLoadRef.current = true;
      return;
    }

    attemptPlayVideo();
  }, [isMobile, reduceMotion, videoFailed, attemptPlayVideo]);

  // Handle natural video completion
  const handleVideoEnded = useCallback(() => {
    setIsVideoPlaying(false);
    setMediaMode("photo");

    if (videoRef.current) {
      try {
        videoRef.current.currentTime = 0;
      } catch {}
    }
  }, []);

  // Handle video loading errors
  const handleVideoError = useCallback(() => {
    if (sourceIndex < VIDEO_SOURCES.length - 1) {
      setSourceIndex((prev) => prev + 1);
      return;
    }

    console.warn(
      "Hero video loading encountered an error. Gracefully displaying campus photo.",
    );

    shouldAutoPlayOnLoadRef.current = false;
    setVideoFailed(true);
    setMediaMode("photo");
    setIsVideoPlaying(false);
  }, [sourceIndex]);

  // Bottom tabs navigation
  const selectTab = useCallback((index) => {
    setActiveTab(index);
  }, []);

  const navigateTab = useCallback((direction) => {
    setActiveTab((curr) => (curr + direction + TABS.length) % TABS.length);
  }, []);

  const currentVideoSource = VIDEO_SOURCES[sourceIndex] ?? VIDEO_SOURCES[0];

  return (
    <section
      aria-label="Institutional Hero Banner"
      className="relative isolate h-[100svh] min-h-[540px] overflow-hidden bg-neutral-900 text-white sm:h-auto sm:min-h-[620px] lg:min-h-[calc(100svh-53px)]"
    >
      {/* CINEMATIC BACKGROUND: PHOTO & VIDEO */}
      <h1 className="sr-only">
        Baderia Global Institute of Engineering and Management, Jabalpur
      </h1>

      <div className="absolute inset-0 -z-20 overflow-hidden select-none">
        {/* Primary campus photograph */}
        <Image
          src={HERO_PHOTO}
          alt="Baderia Global Engineering College Campus Entrance and Academic Blocks"
          fill
          priority
          sizes="100vw"
          quality={85}
          className="object-cover object-center"
        />

        {/* Video is not rendered on mobile */}
        {!isMobile && !reduceMotion && !videoFailed && (
          <video
            ref={videoRef}
            src={currentVideoSource.src}
            muted
            playsInline
            preload="metadata"
            aria-hidden="true"
            onEnded={handleVideoEnded}
            onError={handleVideoError}
            className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-2000 ease-in-out ${
              mediaMode === "video" && isVideoPlaying
                ? "opacity-100"
                : "opacity-0 pointer-events-none"
            }`}
          />
        )}

        {/* Layer 1: Background gradient */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#1b0207]/35 via-[#2b040e]/20 via-45% to-transparent lg:from-[#1b0207]/30 lg:via-[#2b040e]/15 lg:to-black/10"
        />

        {/* Layer 2: Bottom vignette */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[#140105]/65 via-[#1b0207]/40 to-transparent"
        />

        {/* Layer 3: Top vignette */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/35 to-transparent"
        />

        {/* Layer 4: Brand glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 -top-20 h-96 w-96 rounded-full bg-[#8A0A22]/30 blur-3xl"
        />
      </div>

      {/* MAIN HERO CONTENT */}

      <div className="relative mx-auto hidden min-h-[540px] max-w-[1600px] flex-col justify-center px-4 pb-32 pt-6 sm:min-h-[620px] sm:px-6 sm:pb-36 sm:pt-10 lg:flex lg:min-h-[calc(100svh-53px)] lg:px-12 lg:pb-40 lg:pt-8 xl:pb-32">
        {/* TOP BADGES */}

        <div className="mb-5 flex flex-wrap items-center gap-2.5 sm:gap-3">
          {/* Established Badge */}
          <span className="inline-flex items-center gap-2 rounded-full border border-[#FFD21F]/70 bg-[#640619]/80 px-3.5 py-1.5 text-[11px] font-bold text-[#FFD21F] shadow-[0_4px_14px_rgba(0,0,0,0.3)] backdrop-blur-md sm:text-xs">
            <Sparkles className="h-3.5 w-3.5 text-[#FFD21F]" />
            <span>ESTABLISHED 2009 • GNCSGI</span>
          </span>

          {/* Affiliation Badge */}
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/40 px-3.5 py-1.5 text-[11px] font-medium text-white/95 shadow-[0_4px_14px_rgba(0,0,0,0.3)] backdrop-blur-md sm:text-xs">
            <ShieldCheck className="h-3.5 w-3.5 text-[#FFD21F]" />
            <span>
              AICTE Approved • Affiliated to RGPV Bhopal & RDVV Jabalpur
            </span>
          </span>

          {/* DTE Badge */}
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FFD21F]/30 bg-gradient-to-r from-[#8A0A22] to-[#640619] px-3.5 py-1.5 text-[11px] font-bold tracking-wide text-white shadow-md sm:text-xs">
            <span>DTE MP Code:</span>
            <span className="font-extrabold text-[#FFD21F]">0188</span>
          </span>

          {/* Media Status */}
          <div className="ml-auto hidden items-center gap-2 rounded-full border border-white/15 bg-black/30 px-3 py-1 text-[11px] font-medium text-white/80 backdrop-blur-md md:inline-flex">
            <span
              className={`h-2 w-2 rounded-full ${
                mediaMode === "video" && isVideoPlaying
                  ? "animate-pulse bg-[#FFD21F]"
                  : "bg-emerald-400"
              }`}
            />
            <span>
              {mediaMode === "video" && isVideoPlaying
                ? "Campus Video Playing"
                : "Campus Photo View"}
            </span>
          </div>
        </div>

        {/* TWO-COLUMN GRID */}

        <div className="grid items-center gap-5 lg:grid-cols-12 lg:gap-7 xl:gap-10">
          {/* LEFT SECTION */}

          <div className="hidden lg:block lg:col-span-7 xl:col-span-7">
            {/* Keep your existing left-side content here if you want to restore it. */}
          </div>

          {/* RIGHT SECTION: PERFORMANCE CARD */}

          <aside className="lg:col-span-5 xl:col-span-5">
            <div className="relative origin-top-right scale-[0.92] aspect-[720/671] w-full overflow-hidden rounded-2xl border border-white/25 bg-black/45 shadow-[0_20px_60px_rgba(0,0,0,0.4)] backdrop-blur-md">
              {showPlacementSlide ? (
                <div
                  key="performance-slide"
                  className="h-full w-full overflow-hidden p-4 animate-[heroFade_0.7s_ease-in-out] sm:p-5"
                >
                  {/* College Identity Header */}

                  <div className="relative mb-3.5 w-full max-w-[590px] overflow-hidden rounded-xl border border-[#D6B36A]/40 bg-gradient-to-r from-[#4B101C]/85 via-[#291017]/80 to-[#4B101C]/70 px-3 py-2.5 shadow-[0_5px_18px_rgba(0,0,0,0.25)]">
                    <div className="pointer-events-none absolute -right-8 -top-10 h-24 w-24 rounded-full bg-[#E5BD73]/15 blur-2xl" />

                    <div className="relative flex items-center gap-2.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#F3D58F]/70 bg-gradient-to-br from-[#FFE7A6] via-[#C99A42] to-[#795019] shadow-[0_3px_0_#68451D,0_5px_12px_rgba(0,0,0,0.4)]">
                        <GraduationCap className="h-5 w-5 text-[#45101B]" />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="mb-0.5 flex items-center gap-1.5">
                          <Sparkles className="h-3 w-3 shrink-0 text-[#E9C477]" />
                          <span className="text-[8px] font-black uppercase tracking-[0.19em] text-[#E9C477]">
                            Baderia Global Institute
                          </span>
                        </div>

                        <p className="text-[11px] font-black uppercase leading-tight tracking-[0.045em] text-[#FFF0C5] sm:text-xs">
                          Engineering & Management
                        </p>
                      </div>

                      <div className="shrink-0 rounded-md border border-[#D6AD61]/35 bg-black/25 px-2 py-1 text-center">
                        <span className="block text-[7px] font-bold tracking-wider text-white/60">
                          EST.
                        </span>
                        <span className="text-[10px] font-black text-[#E9C477]">
                          2009
                        </span>
                      </div>
                    </div>

                    <div className="relative mt-2 h-px w-full bg-gradient-to-r from-[#E9C477]/70 via-[#D6AD61]/25 to-transparent" />
                  </div>

                  {/* Card Header */}

                  <div className="relative flex items-center justify-between border-b border-white/15 pb-2">
                    <div>
                      <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#FFD21F]">
                        Institutional Record
                      </span>

                      <h2 className="mt-1 text-lg font-extrabold text-white sm:text-xl tracking-tight">
                        Key Performance Highlights
                      </h2>
                    </div>

                    <div
                      aria-label="Excellence Recognition Badge"
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#FFD21F]/50 bg-gradient-to-br from-[#8A0A22] to-[#50071A] text-[#FFD21F] shadow-[0_4px_16px_rgba(0,0,0,0.4)]"
                    >
                      <Award className="h-6 w-6" />
                    </div>
                  </div>

                  {/* Performance Metrics */}

                  <div className="relative mt-4 grid grid-cols-2 gap-3 sm:gap-3.5">
                    {PERFORMANCE_STATS.map((stat) => (
                      <div
                        key={stat.label}
                        className="group rounded-xl border border-white/10 bg-black/40 p-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FFD21F]/50 hover:bg-black/55 sm:p-4"
                      >
                        <div className="flex items-baseline">
                          <span
                            className={`font-serif text-2xl font-extrabold tracking-tight sm:text-3xl ${
                              stat.highlight ? "text-[#FFD21F]" : "text-white"
                            }`}
                          >
                            {stat.value}
                          </span>

                          {stat.unit && (
                            <span className="ml-1 font-sans text-xs font-bold text-[#FFD21F]">
                              {stat.unit}
                            </span>
                          )}
                        </div>

                        <div className="mt-1 text-[11px] font-bold uppercase tracking-wider text-white/95 sm:text-xs">
                          {stat.label}
                        </div>

                        <div className="mt-1 text-[10px] font-normal text-white/70 sm:text-[11px]">
                          {stat.note}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* DTE Helpline */}

                  <div className="relative mt-4 flex items-center justify-between gap-3 rounded-xl border border-[#FFD21F]/35 bg-gradient-to-r from-[#8A0A22] to-[#50071A] p-3.5 shadow-lg sm:p-4">
                    <div className="min-w-0">
                      <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#FFD21F] sm:text-xs">
                        DTE MP Counselling Helpline
                      </div>

                      <div className="mt-0.5 truncate text-sm font-extrabold text-white sm:text-base">
                        {collegeData.contact.counselingHelpline}
                      </div>
                    </div>

                    <a
                      href={`tel:${collegeData.contact.phones[0]}`}
                      aria-label="Direct dial counselling helpline"
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-b from-[#FFD21F] to-[#E5B50F] text-[#242126] shadow-md transition-transform duration-200 hover:scale-105 active:scale-95"
                    >
                      <Phone className="h-5 w-5 fill-current" />
                    </a>
                  </div>
                </div>
              ) : (
                <div
                  key="placement-slide"
                  className="absolute inset-0 animate-[heroFade_0.7s_ease-in-out]"
                >
                  <img
                    src="/images/highest-package1.webp"
                    alt="Siddhant Khare placement achievement - 46.71 LPA"
                    width={720}
                    height={671}
                    className="h-full w-full rounded-2xl object-cover"
                    loading="eager"
                  />
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>

      {/* WATCH CAMPUS VIDEO BUTTON: DESKTOP ONLY */}

      <div className="absolute bottom-[68px] left-0 right-0 z-20 hidden justify-center md:flex md:bottom-[98px]">
        <button
          type="button"
          onClick={playVideoNow}
          title="Play campus tour video now"
          className="inline-flex shrink-0 items-center gap-2.5 rounded-xl border border-[#FFD21F] bg-gradient-to-r from-[#640619]/90 to-[#38040f]/90 px-5 py-2.5 text-xs font-extrabold text-[#FFD21F] shadow-[0_4px_16px_rgba(0,0,0,0.4)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#8A0A22] hover:shadow-[0_6px_20px_rgba(255,210,31,0.2)] sm:text-sm"
        >
          <Play className="h-4 w-4 fill-current text-[#FFD21F]" />
          <span>Watch Campus Video</span>
        </button>
      </div>

      {/* BOTTOM CAMPUS NAVIGATION */}

      <nav
        aria-label="Campus Sections Navigation"
        data-active-tab={activeTab}
        className="absolute bottom-3 left-0 right-0 z-20 px-3 sm:bottom-4 sm:px-6 lg:px-12"
      >
        <div className="mx-auto flex max-w-[1500px] items-center gap-3">
          {/* Campus tabs are currently hidden, as in your supplied code */}
          <span className="sr-only">{TABS[activeTab]?.label}</span>
          <button
            type="button"
            onClick={() => selectTab(activeTab)}
            className="hidden"
            aria-hidden="true"
            tabIndex={-1}
          />

          <span
            aria-hidden="true"
            className="hidden h-9 w-px bg-white/20 lg:block"
          />
        </div>
      </nav>

      <style jsx>{`
        @keyframes heroFade {
          from {
            opacity: 0;
            transform: scale(0.98);
          }

          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .hero-brand-motion {
          display: block;
          width: fit-content;
          max-width: 100%;
          animation: brand-infinity 5s ease-in-out infinite;
          transform-origin: center;
          perspective: 800px;
          will-change: transform;
        }

        .hero-brand-signature {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 11px;
          max-width: 100%;
          padding: 11px 17px;
          border: 1px solid rgba(229, 190, 111, 0.65);
          border-radius: 9px;
          background: linear-gradient(
            110deg,
            rgba(48, 13, 22, 0.88),
            rgba(105, 53, 25, 0.62),
            rgba(35, 12, 18, 0.88)
          );
          box-shadow:
            0 4px 0 rgba(91, 49, 18, 0.7),
            0 7px 18px rgba(0, 0, 0, 0.35),
            inset 0 1px 0 rgba(255, 237, 190, 0.25);
          backdrop-filter: blur(10px);
          overflow: hidden;
        }

        .hero-brand-text {
          position: relative;
          margin: 0;
          font-size: clamp(10px, 0.85vw, 13px);
          font-weight: 900;
          line-height: 1.5;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          background: linear-gradient(
            105deg,
            #a87932 0%,
            #f6dea1 22%,
            #fff5d5 38%,
            #d4a64e 55%,
            #ffe9b0 75%,
            #b17a2e 100%
          );
          background-size: 200% auto;
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          filter: drop-shadow(0 2px 2px rgba(0, 0, 0, 0.65));
          animation: brand-gold-shimmer 5s ease-in-out infinite;
        }

        .hero-brand-icon {
          color: #f6dea1;
          filter: drop-shadow(0 0 5px rgba(235, 190, 100, 0.65));
          animation: brand-icon-glow 2.5s ease-in-out infinite;
        }

        .hero-brand-dot {
          width: 6px;
          height: 6px;
          flex-shrink: 0;
          border-radius: 50%;
          background: #f4d58d;
          box-shadow: 0 0 9px rgba(255, 213, 120, 0.9);
        }

        @keyframes brand-infinity {
          0%,
          100% {
            transform: translateX(0) rotateY(-3deg);
          }

          50% {
            transform: translateX(10px) rotateY(3deg);
          }
        }

        @keyframes brand-gold-shimmer {
          0%,
          100% {
            background-position: 0% center;
          }

          50% {
            background-position: 100% center;
          }
        }

        @keyframes brand-icon-glow {
          0%,
          100% {
            opacity: 0.75;
            transform: scale(0.95);
          }

          50% {
            opacity: 1;
            transform: scale(1.12);
          }
        }

        @media (max-width: 640px) {
          .hero-brand-signature {
            gap: 7px;
            padding: 9px 11px;
          }

          .hero-brand-text {
            font-size: 9px;
            letter-spacing: 0.09em;
          }

          .hero-brand-icon {
            width: 13px;
            height: 13px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-brand-motion,
          .hero-brand-text,
          .hero-brand-icon {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
