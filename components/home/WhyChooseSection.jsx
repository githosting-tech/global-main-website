"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { 
  Trophy, Cpu, ShieldCheck, BookOpen, 
  Building2, Users, Flame, Sparkles, 
  ArrowRight, CheckCircle2, ChevronLeft, ChevronRight
} from "lucide-react";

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

export default function WhyChooseSection() {
  const reasons = [
    {
      icon: <Trophy className="w-6 h-6 text-[#A30D2D]" />,
      title: "Proven Placement Legacy",
      description: "Consistent record with packages touching ₹46.71 LPA (Gitpod) and 1,200+ annual job offers across 250+ premier MNCs including TCS, Infosys, Cisco, Commvault, and Samsung.",
      link: "/placements"
    },
    {
      icon: <Cpu className="w-6 h-6 text-[#A30D2D]" />,
      title: "AI & Next-Gen Computing Labs",
      description: "Equipped with dedicated NVIDIA GPU computing clusters, 1 Gbps high-speed optical fiber backbone, Cloud Computing and Cybersecurity sandboxes.",
      link: "/campus/laboratories"
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-[#A30D2D]" />,
      title: "1 MP Armored Squadron NCC",
      description: "A prestigious on-campus NCC Senior Division wing offering rigorous parade, weapon handling, obstacle training, and direct SSB armed forces entry pathways.",
      link: "/campus/ncc"
    },
    {
      icon: <BookOpen className="w-6 h-6 text-[#A30D2D]" />,
      title: "Central Automated Library",
      description: "Spanning 12,000+ sq. ft. with over 50,000 volumes, DELNET and IEEE digital subscriptions, and a 300+ seat quiet research study hall.",
      link: "/campus/library"
    },
    {
      icon: <Building2 className="w-6 h-6 text-[#A30D2D]" />,
      title: "45-Acre Lush Green Campus",
      description: "Architecturally planned campus featuring smart multimedia lecture halls, central workshop, modern cafeterias, sports pavilions, and verdant lawns.",
      link: "/campus"
    },
    {
      icon: <Users className="w-6 h-6 text-[#A30D2D]" />,
      title: "Distinguished Academic Faculty",
      description: "Learn under senior professors, Ph.D. scholars, and researchers possessing decades of academic depth and industrial consultancy credentials.",
      link: "/faculty"
    },
    {
      icon: <Flame className="w-6 h-6 text-[#A30D2D]" />,
      title: "Legendary Grand Global Garba",
      description: "Home to central India's most celebrated annual Navratri spectacle drawing 10,000+ footfalls, celebrity artists, and regional cultural acclaim.",
      link: "/events/global-garba"
    },
    {
      icon: <Sparkles className="w-6 h-6 text-[#A30D2D]" />,
      title: "Comprehensive CRT Training",
      description: "Multi-semester Campus Recruitment Training beginning in Year 2 covering coding data structures, quantitative aptitude, and amphitheater group discussions.",
      link: "/placements/training"
    }
  ];

  const total = reasons.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef(null);

  const next = () => setActive((a) => (a + 1) % total);
  const prev = () => setActive((a) => (a - 1 + total) % total);

  /* Auto-play */
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setActive((a) => (a + 1) % total), 4800);
    return () => clearInterval(id);
  }, [paused, total]);

  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(diff) > 45) diff < 0 ? next() : prev();
    touchStartX.current = null;
  };

  /* Circular offset of a card relative to the active one */
  const getOffset = (idx) => {
    let d = idx - active;
    if (d > total / 2) d -= total;
    if (d < -total / 2) d += total;
    return d;
  };

  return (
    <section className="relative py-20 lg:py-28 bg-gradient-to-b from-[#FFFFFF] via-[#FBF9F9] to-[#F6EFF0] border-b border-gray-200 overflow-hidden">
      {/* Custom animations */}
      <style>{`
        @keyframes floatSlow { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-20px) } }
        @keyframes shimmer { 0% { transform: translateX(-150%) skewX(-20deg) } 100% { transform: translateX(300%) skewX(-20deg) } }
        @keyframes gradientMove { 0% { background-position: 0% 50% } 50% { background-position: 100% 50% } 100% { background-position: 0% 50% } }
        @keyframes pulseRing { 0% { box-shadow: 0 0 0 0 rgba(197,161,91,.55) } 70% { box-shadow: 0 0 0 14px rgba(197,161,91,0) } 100% { box-shadow: 0 0 0 0 rgba(197,161,91,0) } }
        @keyframes iconFloat { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-4px) } }
        @keyframes spinSlow { to { transform: rotate(360deg) } }
        @keyframes progressFill { from { transform: scaleX(0) } to { transform: scaleX(1) } }
        .animate-float-slow { animation: floatSlow 9s ease-in-out infinite; }
        .animate-float-slower { animation: floatSlow 14s ease-in-out infinite reverse; }
        .animate-gradient-text { background-size: 200% 200%; animation: gradientMove 6s ease infinite; }
        .animate-gradient-border { background-size: 250% 250%; animation: gradientMove 5s ease infinite; }
        .animate-pulse-ring { animation: pulseRing 2.6s ease-out infinite; }
        .animate-icon-float { animation: iconFloat 3.4s ease-in-out infinite; }
        .animate-spin-slow { animation: spinSlow 18s linear infinite; }
        .btn-shine::after {
          content: ""; position: absolute; top: 0; left: 0; width: 40%; height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,.5), transparent);
          transform: translateX(-120%) skewX(-20deg);
        }
        .btn-shine:hover::after { animation: shimmer 0.9s ease; }
        .card-shine::before {
          content: ""; position: absolute; top: 0; left: 0; width: 35%; height: 100%; z-index: 5; pointer-events: none;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,.65), transparent);
          transform: translateX(-160%) skewX(-20deg);
        }
        .card-shine:hover::before { animation: shimmer 1.2s ease; }
        .icon-wrap svg { color: var(--ic) !important; width: var(--is) !important; height: var(--is) !important; transition: color .5s ease; }
        .progress-fill { transform-origin: left; animation: progressFill 4.8s linear forwards; }
      `}</style>

      {/* Decorative background layers */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 -left-32 w-[30rem] h-[30rem] rounded-full bg-[#A30D2D]/10 blur-3xl animate-float-slow" />
        <div className="absolute top-1/2 -right-40 w-[34rem] h-[34rem] rounded-full bg-[#C5A15B]/15 blur-3xl animate-float-slower" />
        <div className="absolute -bottom-40 left-1/3 w-[26rem] h-[26rem] rounded-full bg-[#720D27]/10 blur-3xl animate-float-slow" />
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage: "radial-gradient(rgba(114,13,39,0.12) 1px, transparent 1px)",
            backgroundSize: "26px 26px",
            maskImage: "radial-gradient(ellipse at center, black 35%, transparent 80%)",
            WebkitMaskImage: "radial-gradient(ellipse at center, black 35%, transparent 80%)",
          }}
        />
      </div>

      {/* Top gold accent line */}
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#C5A15B] to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <Reveal>
          <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#F9EDEF] to-[#FBF3E3] text-[#A30D2D] text-xs font-bold uppercase tracking-[0.18em] px-4 py-1.5 rounded-full border border-[#C5A15B]/40 shadow-sm mb-5">
              <Sparkles className="w-3.5 h-3.5 text-[#C5A15B]" />
              The Baderia Global Advantage
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#242126] font-serif tracking-tight leading-[1.15]">
              <span className="animate-gradient-text bg-gradient-to-r from-[#720D27] via-[#A30D2D] to-[#C5A15B] bg-clip-text text-transparent">
                Why Visionary Students Choose Global Engineering College
              </span>
            </h2>
            <div className="flex items-center justify-center gap-3 pt-5">
              <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#C5A15B]" />
              <span className="h-2.5 w-2.5 rotate-45 border border-[#C5A15B] bg-[#A30D2D] animate-spin-slow" />
              <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#C5A15B]" />
            </div>
            <p className="mt-5 text-sm sm:text-base text-[#77727A] leading-relaxed">
              From technical mastery and defense discipline to cultural vibrancy, we cultivate complete professionals prepared to thrive on national and international stages.
            </p>
          </div>
        </Reveal>

        {/* 3D Coverflow Carousel */}
        <Reveal delay={150}>
          <div
            className="relative"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <div
              className="relative h-[460px] min-[380px]:h-[490px] sm:h-[520px] overflow-hidden py-4"
              style={{ perspective: "1600px" }}
            >
              {reasons.map((item, idx) => {
                const d = getOffset(idx);
                const abs = Math.abs(d);
                const isActive = d === 0;

                const scale = isActive ? 1 : abs === 1 ? 0.86 : 0.72;
                const opacity = isActive ? 1 : abs === 1 ? 0.7 : abs === 2 ? 0.28 : 0;
                const blur = isActive ? 0 : abs === 1 ? 1 : 2.5;

                return (
                  <div
                    key={idx}
                    onClick={() => !isActive && setActive(idx)}
                    className={`absolute top-4 bottom-4 left-1/2 w-[calc(100%-3.5rem)] max-w-[310px] min-[420px]:w-[310px] sm:w-[350px] sm:max-w-none lg:w-[390px] ${
                      isActive ? "cursor-default" : "cursor-pointer"
                    }`}
                    style={{
                      transform: `translateX(calc(-50% + ${d * 76}%)) scale(${scale}) rotateY(${-d * 10}deg)`,
                      opacity,
                      filter: `blur(${blur}px)`,
                      zIndex: 20 - abs,
                      pointerEvents: abs > 2 ? "none" : "auto",
                      transition:
                        "transform 800ms cubic-bezier(.22,.8,.26,1), opacity 700ms ease, filter 700ms ease",
                    }}
                  >
                    {/* Gradient border wrapper */}
                    <div
                      className={`group h-full rounded-[30px] p-[2px] transition-shadow duration-700 ${
                        isActive
                          ? "animate-gradient-border bg-gradient-to-br from-[#C5A15B] via-[#A30D2D] to-[#C5A15B] shadow-[0_45px_90px_-25px_rgba(163,13,45,0.6)]"
                          : "bg-gradient-to-br from-gray-200 to-gray-100 shadow-[0_20px_50px_-25px_rgba(36,33,38,0.35)]"
                      }`}
                    >
                      <div
                        className={`card-shine relative h-full overflow-hidden rounded-[28px] p-4 min-[380px]:p-6 sm:p-7 flex flex-col justify-between ${
                          isActive
                            ? "bg-gradient-to-br from-white via-[#FFFDF9] to-[#FBF2E4]"
                            : "bg-gradient-to-br from-white/90 to-[#FAF8F8]/90"
                        }`}
                      >
                        {/* Decorative glows */}
                        <div
                          className={`absolute -top-16 -right-16 w-48 h-48 rounded-full blur-3xl transition-all duration-700 ${
                            isActive ? "bg-[#C5A15B]/30" : "bg-[#A30D2D]/5"
                          }`}
                        />
                        <div
                          className={`absolute -bottom-20 -left-16 w-44 h-44 rounded-full blur-3xl transition-all duration-700 ${
                            isActive ? "bg-[#A30D2D]/15" : "bg-transparent"
                          }`}
                        />
                        <div
                          className={`absolute top-0 left-0 h-1 bg-gradient-to-r from-[#A30D2D] via-[#C5A15B] to-[#720D27] transition-all duration-700 ${
                            isActive ? "w-full" : "w-0"
                          }`}
                        />

                        {/* Big watermark number */}
                        <span className="pointer-events-none absolute -bottom-6 -right-2 font-serif text-[150px] font-black leading-none text-[#A30D2D]/[0.05] select-none">
                          {String(idx + 1).padStart(2, "0")}
                        </span>

                        <div className="relative">
                          {/* Top row */}
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] bg-gradient-to-r from-[#F9EDEF] to-[#FBF3E3] text-[#A30D2D] px-3 py-1.5 rounded-full border border-[#C5A15B]/40 shadow-sm">
                              <CheckCircle2 className="w-3 h-3 text-[#C5A15B]" />
                              {String(idx + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                            </span>
                            <span
                              className={`flex h-8 w-8 items-center justify-center rounded-full border border-[#C5A15B]/50 bg-white/90 shadow-sm ${
                                isActive ? "animate-pulse-ring" : ""
                              }`}
                            >
                              <Sparkles className="w-3.5 h-3.5 text-[#C5A15B]" />
                            </span>
                          </div>

                          {/* 3D Icon tile */}
                          <div className="mt-6">
                            <div
                              className={`icon-wrap flex h-[72px] w-[72px] items-center justify-center rounded-[22px] border transition-all duration-700 ${
                                isActive
                                  ? "border-[#C5A15B]/70 bg-gradient-to-br from-[#A30D2D] via-[#8C0B26] to-[#65091D] shadow-[0_6px_0_#4a0615,0_20px_36px_rgba(163,13,45,0.4)] -rotate-3"
                                  : "border-[#E9D6AD]/70 bg-gradient-to-br from-[#FFF9EC] to-[#F0E2C7] shadow-[0_4px_0_#DDC89F,0_10px_18px_rgba(70,35,20,0.1)]"
                              }`}
                              style={{
                                "--ic": isActive ? "#F8D990" : "#A30D2D",
                                "--is": isActive ? "34px" : "30px",
                              }}
                            >
                              <div className={isActive ? "animate-icon-float" : ""}>{item.icon}</div>
                            </div>
                          </div>

                          {/* Title */}
                          <h3
                            className={`mt-5 sm:mt-6 font-serif text-lg min-[380px]:text-[22px] sm:text-[25px] font-black leading-[1.2] tracking-tight transition-colors duration-500 ${
                              isActive ? "text-[#242126]" : "text-[#4a4350]"
                            }`}
                          >
                            {item.title}
                          </h3>

                          {/* Gold divider */}
                          <div className="mt-4 flex items-center gap-2">
                            <span
                              className={`h-[3px] rounded-full bg-gradient-to-r from-[#A30D2D] to-[#C5A15B] transition-all duration-700 ${
                                isActive ? "w-16" : "w-8"
                              }`}
                            />
                            <span className="h-[3px] w-2 rounded-full bg-[#C5A15B]/70" />
                          </div>

                          {/* Description */}
                          <p className="mt-4 text-[13px] sm:text-sm text-[#77727A] leading-relaxed">
                            {item.description}
                          </p>
                        </div>

                        {/* Footer */}
                        <div className="relative mt-5 pt-4 border-t border-[#C5A15B]/30 flex items-center justify-between">
                          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A18A66]">
                            Excellence Since 2009
                          </span>
                          <Link
                            href={item.link}
                            tabIndex={isActive ? 0 : -1}
                            onClick={(e) => {
                              if (!isActive) {
                                e.preventDefault();
                                setActive(idx);
                              }
                            }}
                            className="btn-shine relative overflow-hidden inline-flex items-center gap-1.5 text-xs font-bold text-white bg-gradient-to-r from-[#A30D2D] via-[#8C0B26] to-[#720D27] px-4 py-2.5 rounded-xl shadow-lg shadow-[#A30D2D]/30 ring-1 ring-[#C5A15B]/40 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#A30D2D]/40"
                          >
                            <span className="relative z-10">Learn More</span>
                            <ArrowRight className="relative z-10 w-3 h-3 transition-transform duration-300 group-hover:translate-x-1" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Side arrows */}
            <button
              type="button"
              onClick={prev}
              aria-label="Previous"
              className="absolute left-0 sm:left-2 top-1/2 -translate-y-1/2 z-30 flex h-9 w-9 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-white/90 backdrop-blur border border-[#C5A15B]/50 text-[#A30D2D] shadow-lg transition-all duration-300 hover:bg-gradient-to-br hover:from-[#A30D2D] hover:to-[#720D27] hover:text-[#F8D990] hover:scale-110 hover:shadow-[#A30D2D]/30"
            >
              <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next"
              className="absolute right-0 sm:right-2 top-1/2 -translate-y-1/2 z-30 flex h-9 w-9 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-white/90 backdrop-blur border border-[#C5A15B]/50 text-[#A30D2D] shadow-lg transition-all duration-300 hover:bg-gradient-to-br hover:from-[#A30D2D] hover:to-[#720D27] hover:text-[#F8D990] hover:scale-110 hover:shadow-[#A30D2D]/30"
            >
              <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        </Reveal>

        {/* Progress dots */}
        <Reveal delay={300}>
          <div className="mt-8 flex items-center justify-center gap-2.5">
            {reasons.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Go to card ${i + 1}`}
                className={`relative h-2 overflow-hidden rounded-full transition-all duration-500 ${
                  i === active
                    ? "w-12 bg-[#C5A15B]/30"
                    : "w-2 bg-[#A30D2D]/20 hover:bg-[#A30D2D]/50"
                }`}
              >
                {i === active && (
                  <span
                    key={`${active}-${paused}`}
                    className={`absolute inset-0 rounded-full bg-gradient-to-r from-[#A30D2D] to-[#C5A15B] ${
                      paused ? "" : "progress-fill"
                    }`}
                    style={paused ? { transform: "scaleX(1)" } : undefined}
                  />
                )}
              </button>
            ))}
          </div>
        </Reveal>

      </div>

      {/* Bottom gold accent line */}
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#C5A15B]/70 to-transparent" />
    </section>
  );
}