"use client";

import { useState, useEffect, useRef } from "react";
import {
  Award,
  Briefcase,
  Building2,
  Users,
  ShieldCheck,
  Trophy,
  Sparkles,
} from "lucide-react";
import { useSiteData } from "@/components/providers/SiteDataProvider";

function TrendingUpIcon(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
      <polyline points="16 7 22 7 22 13" />
    </svg>
  );
}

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

export default function StatsSection({ stats: initialStats }) {
  const { collegeData } = useSiteData();
  const stats = Array.isArray(initialStats)
    ? initialStats
    : collegeData?.stats || [];
  const iconMap = [
    Trophy,
    TrendingUpIcon,
    Briefcase,
    Building2,
    Award,
    Building2,
    ShieldCheck,
    Users,
  ];

  return (
    <section className="relative isolate overflow-hidden border-y border-[#E9DFD2] bg-gradient-to-b from-[#FFFDF9] via-[#FBF9F5] to-[#F6EFE3] py-14 sm:py-16 lg:py-24">
      {/* Custom animations */}
      <style>{`
        @keyframes floatSlow { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-20px) } }
        @keyframes shimmer { 0% { transform: translateX(-150%) skewX(-20deg) } 100% { transform: translateX(300%) skewX(-20deg) } }
        @keyframes gradientMove { 0% { background-position: 0% 50% } 50% { background-position: 100% 50% } 100% { background-position: 0% 50% } }
        @keyframes spinSlow { to { transform: rotate(360deg) } }
        @keyframes pulseRing { 0% { box-shadow: 0 0 0 0 rgba(197,161,91,.5) } 70% { box-shadow: 0 0 0 14px rgba(197,161,91,0) } 100% { box-shadow: 0 0 0 0 rgba(197,161,91,0) } }
        @keyframes iconFloat { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-3px) } }
        @keyframes lineGrow { 0% { transform: scaleX(0) } 100% { transform: scaleX(1) } }
        .animate-float-slow { animation: floatSlow 9s ease-in-out infinite; }
        .animate-float-slower { animation: floatSlow 14s ease-in-out infinite reverse; }
        .animate-gradient-text { background-size: 200% 200%; animation: gradientMove 6s ease infinite; }
        .animate-spin-slow { animation: spinSlow 18s linear infinite; }
        .animate-pulse-ring { animation: pulseRing 2.6s ease-out infinite; }
        .animate-icon-float { animation: iconFloat 3.2s ease-in-out infinite; }
        .stat-card::before {
          content: ""; position: absolute; top: 0; left: 0; width: 35%; height: 100%; z-index: 5; pointer-events: none;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,.7), transparent);
          transform: translateX(-160%) skewX(-20deg);
        }
        .stat-card:hover::before { animation: shimmer 1.2s ease; }
      `}</style>

      {/* Background Ambient Effects */}
      <div className="pointer-events-none absolute -left-40 top-0 -z-10 h-96 w-96 rounded-full bg-[#A30D2D]/[0.08] blur-[100px] animate-float-slow" />
      <div className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-[#C5A15B]/[0.2] blur-[100px] animate-float-slower" />
      <div className="pointer-events-none absolute left-1/3 top-1/2 -z-10 h-72 w-72 rounded-full bg-[#720D27]/[0.06] blur-[90px] animate-float-slow" />

      {/* Dot pattern */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.4]"
        style={{
          backgroundImage: "radial-gradient(rgba(114,13,39,0.12) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
          maskImage: "radial-gradient(ellipse at center, black 30%, transparent 80%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, black 30%, transparent 80%)",
        }}
      />

      {/* Top gold accent line */}
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#C5A15B] to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* SECTION HEADER */}
        <Reveal>
          <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-14">

            {/* Premium Label */}
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#D9BD86]/60 bg-gradient-to-r from-white via-[#FFFBF1] to-white px-4 py-2 shadow-[0_6px_24px_rgba(105,70,30,0.12)]">

              <span className="animate-pulse-ring flex h-6 w-6 items-center animate-bounce justify-center rounded-full bg-gradient-to-br from-[#A30D2D] to-[#65091D] shadow-md">
                <Sparkles className="h-3.5 w-3.5 text-[#F8D990]" />
              </span>

              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#8A672E] sm:text-xs">
                Verified Benchmarks
              </span>

            </div>

            {/* Heading */}
            <h2 className="font-serif text-3xl font-black leading-tight tracking-tight text-[#271820] sm:text-4xl lg:text-[52px]">

              Institutional Legacy

              <span className="animate-gradient-text block bg-gradient-to-r from-[#8A0A22] via-[#C5A15B] to-[#8A0A22] bg-clip-text text-transparent">
                in Numbers
              </span>

            </h2>

            {/* Decorative Divider */}
            <div className="mx-auto mt-6 flex items-center justify-center gap-3">
              <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#C5A15B]" />
              <span className="relative flex h-3 w-3 items-center justify-center">
                <span className="absolute h-3 w-3 rotate-45 border border-[#C5A15B] bg-[#A30D2D] animate-spin-slow" />
              </span>
              <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#C5A15B]" />
            </div>

            <p className="mx-auto mt-5 max-w-2xl border-[#C5A15B]/60 text-sm leading-7 text-[#77727A] sm:text-base">
              Demonstrating academic consistency, research outcomes, and corporate recruitment excellence since 2009.
            </p>

          </div>
        </Reveal>

        {/* STATISTICS GRID */}
        <div className="grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4 lg:gap-7">

          {stats.map((stat, idx) => {

            const Icon = iconMap[idx % iconMap.length];

            return (
              <Reveal key={idx} delay={(idx % 4) * 110 + Math.floor(idx / 4) * 150} className="h-full">

                {/* Gradient border wrapper */}
                <div className="group h-full rounded-[22px] bg-gradient-to-br from-[#E9E0D5] via-[#EFE6D8] to-[#E9E0D5] p-[1.5px] shadow-[0_10px_30px_-14px_rgba(50,25,25,0.25)] transition-all duration-500 hover:-translate-y-3 hover:from-[#C5A15B] hover:via-[#A30D2D] hover:to-[#C5A15B] hover:shadow-[0_35px_70px_-20px_rgba(163,13,45,0.5)] sm:rounded-[26px]">

                  <article className="stat-card relative isolate flex h-full min-h-[165px] flex-col justify-between overflow-hidden rounded-[20px] bg-gradient-to-br from-white via-[#FFFEFC] to-[#FBF4E8] p-3 min-[380px]:p-4 sm:min-h-[210px] sm:rounded-[24px] sm:p-5">

                    {/* Top Gold Accent */}
                    <div className="absolute left-0 top-0 h-[3px] w-0 bg-gradient-to-r from-[#8A0A22] via-[#C5A15B] to-[#F1D79A] transition-all duration-700 group-hover:w-full" />

                    {/* Hover Ambient Glow */}
                    <div className="pointer-events-none absolute -right-12 -top-12 -z-10 h-40 w-40 rounded-full bg-[#C5A15B]/10 blur-3xl transition-all duration-700 group-hover:scale-150 group-hover:bg-[#C5A15B]/30" />
                    <div className="pointer-events-none absolute -bottom-16 -left-16 -z-10 h-40 w-40 rounded-full bg-[#A30D2D]/0 blur-3xl transition-all duration-700 group-hover:bg-[#A30D2D]/15" />

                    {/* Faint watermark icon */}
                    <Icon className="pointer-events-none absolute -bottom-4 -right-4 -z-10 h-28 w-28 text-[#A30D2D]/[0.04] transition-all duration-700 group-hover:rotate-12 group-hover:scale-125 group-hover:text-[#C5A15B]/[0.12] sm:h-32 sm:w-32" />

                    {/* Top Row */}
                    <div className="flex items-start justify-between gap-1.5 min-[380px]:gap-2">

                      {/* 3D Icon Container */}
                      <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E9D6AD]/70 bg-gradient-to-br from-[#FFF9EC] to-[#F0E2C7] shadow-[0_4px_0_#DDC89F,0_7px_14px_rgba(70,35,20,0.08)] transition-all duration-500 group-hover:-translate-y-1.5 group-hover:rotate-[-6deg] group-hover:scale-105 group-hover:border-[#C5A15B] group-hover:bg-gradient-to-br group-hover:from-[#A30D2D] group-hover:to-[#65091D] group-hover:shadow-[0_5px_0_#4a0615,0_14px_26px_rgba(163,13,45,0.35)] min-[380px]:h-11 min-[380px]:w-11 sm:h-14 sm:w-14 sm:rounded-2xl">

                        <Icon className="animate-icon-float h-4 w-4 text-[#94102C] transition-all duration-300 group-hover:text-[#F8D990] min-[380px]:h-5 min-[380px]:w-5 sm:h-6 sm:w-6" />

                      </div>

                      {/* Verified Label */}
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#E7DFC9] bg-gradient-to-r from-[#FCFAF4] to-[#F8EFD9] px-1.5 py-0.5 text-[7.5px] font-extrabold uppercase tracking-wider text-[#997538] shadow-sm transition-all duration-500 group-hover:border-[#C5A15B]/60 group-hover:shadow-md min-[380px]:px-2 min-[380px]:py-1 min-[380px]:text-[8px] sm:px-2.5 sm:text-[9px]">

                        <ShieldCheck className="h-2.5 w-2.5 min-[380px]:h-3 min-[380px]:w-3" />
                        Verified

                      </span>

                    </div>

                    {/* Statistic Content */}
                    <div className="relative mt-3 min-[380px]:mt-4">

                      {/* Main Number */}
                      <div className="font-serif text-[22px] min-[380px]:text-[27px] font-black leading-tight tracking-tight text-[#92102B] transition-all duration-500 group-hover:translate-x-1 group-hover:text-[#B17A32] sm:text-[34px] lg:text-[38px]">

                        {stat.value}

                      </div>

                      {/* Gold underline */}
                      <div className="mt-1.5 h-[3px] w-10 origin-left rounded-full bg-gradient-to-r from-[#A30D2D] to-[#C5A15B] transition-all duration-500 group-hover:w-20" />

                      {/* Label */}
                      <h3 className="mt-3 text-[11px] font-extrabold leading-snug text-[#292128] transition-colors duration-300 group-hover:text-[#8A0A22] sm:text-sm">

                        {stat.label}

                      </h3>

                      {/* Detail */}
                      <p className="mt-1.5 text-[10px] leading-relaxed text-[#817B80] sm:text-xs">

                        {stat.detail}

                      </p>

                    </div>

                    {/* Bottom Decorative Accent */}
                    <div className="absolute bottom-0 right-0 h-1 w-12 rounded-tl-full bg-gradient-to-l from-[#C5A15B]/60 to-transparent transition-all duration-500 group-hover:w-28" />

                  </article>

                </div>

              </Reveal>
            );
          })}

        </div>

        {/* BOTTOM BRAND ACCENT */}
        <Reveal delay={300}>
          <div className="mt-10 flex items-center justify-center gap-3 sm:mt-12">

            <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#D8C39B]" />

            <span className="rounded-full border border-[#D9BD86]/50 bg-white/80 px-4 py-1.5 text-[9px] font-bold uppercase tracking-[0.25em] text-[#A18A66] shadow-sm backdrop-blur">
              Excellence Since 2009
            </span>

            <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#D8C39B]" />

          </div>
        </Reveal>

      </div>

      {/* Bottom gold accent line */}
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#C5A15B]/70 to-transparent" />
    </section>
  );
}