"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { 
  Trophy, TrendingUp, Building2, Users, 
  ArrowRight, Sparkles, CheckCircle2, ChevronRight, Award,
  GraduationCap, Target, Code, Briefcase
} from "lucide-react";
import {
  EMPTY_PLACEMENTS_DATA,
  getPlacementsData,
} from "@/services/contentService";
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

export default function PlacementsSection({
  placementsData: initialPlacementsData,
}) {
  const { data: placementsData } = useApiData(
    getPlacementsData,
    EMPTY_PLACEMENTS_DATA,
    initialPlacementsData
  );
  const statIcons = [Trophy, TrendingUp, Users, Building2];
  const crtIcons = [Target, Code, Users, Briefcase];
  const recruiters = (placementsData?.topRecruiters || []).slice(0, 10);
  const topHighlight = placementsData?.highlights?.[0] || { value: "", label: "" };

  return (
    <section className="relative py-20 lg:py-28 bg-gradient-to-br from-[#FFFFFF] via-[#FCF8F3] to-[#F8ECEE] border-b border-gray-200 overflow-hidden">
      {/* Custom animations */}
      <style>{`
        @keyframes floatSlow { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-20px) } }
        @keyframes floatBubble { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-6px) } }
        @keyframes shimmer { 0% { transform: translateX(-150%) skewX(-20deg) } 100% { transform: translateX(300%) skewX(-20deg) } }
        @keyframes gradientMove { 0% { background-position: 0% 50% } 50% { background-position: 100% 50% } 100% { background-position: 0% 50% } }
        @keyframes pulseRing { 0% { box-shadow: 0 0 0 0 rgba(197,161,91,.55) } 70% { box-shadow: 0 0 0 22px rgba(197,161,91,0) } 100% { box-shadow: 0 0 0 0 rgba(197,161,91,0) } }
        @keyframes spinSlow { to { transform: rotate(360deg) } }
        @keyframes spinReverse { to { transform: rotate(-360deg) } }
        @keyframes lineFlow { 0% { background-position: 0 0 } 100% { background-position: 0 40px } }
        .animate-float-slow { animation: floatSlow 9s ease-in-out infinite; }
        .animate-float-slower { animation: floatSlow 14s ease-in-out infinite reverse; }
        .animate-bubble { animation: floatBubble 4.5s ease-in-out infinite; }
        .animate-gradient-text { background-size: 200% 200%; animation: gradientMove 6s ease infinite; }
        .animate-spin-slow { animation: spinSlow 22s linear infinite; }
        .animate-spin-slower { animation: spinReverse 36s linear infinite; }
        .animate-pulse-ring { animation: pulseRing 2.8s ease-out infinite; }
        .btn-shine::after {
          content: ""; position: absolute; top: 0; left: 0; width: 40%; height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,.55), transparent);
          transform: translateX(-120%) skewX(-20deg);
        }
        .btn-shine:hover::after { animation: shimmer 0.9s ease; }
        .card-shine::before {
          content: ""; position: absolute; top: 0; left: 0; width: 35%; height: 100%; z-index: 5; pointer-events: none;
          background: linear-gradient(90deg, transparent, rgba(197,161,91,.22), transparent);
          transform: translateX(-160%) skewX(-20deg);
        }
        .card-shine:hover::before { animation: shimmer 1.2s ease; }
        .timeline-line {
          background-image: linear-gradient(to bottom, #C5A15B 50%, transparent 50%);
          background-size: 2px 14px;
        }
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
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#F9EDEF] to-[#FBF3E3] text-[#A30D2D] text-xs font-bold uppercase tracking-[0.18em] px-4 py-1.5 rounded-full border border-[#C5A15B]/60 shadow-sm mb-5">
                <Sparkles className="w-3.5 h-3.5 text-[#C5A15B]" />
                Corporate Resource Centre
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#242126] font-serif tracking-tight leading-[1.15]">
                Unrivaled Placements &amp;{" "}
                <span className="animate-gradient-text bg-gradient-to-r from-[#720D27] via-[#A30D2D] to-[#C5A15B] bg-clip-text text-transparent">
                  Corporate Alliances
                </span>
              </h2>
              <div className="flex items-center gap-3 pt-4">
                <span className="h-1 w-16 rounded-full bg-gradient-to-r from-[#A30D2D] to-[#C5A15B]" />
                <span className="h-2.5 w-2.5 rotate-45 border border-[#C5A15B] bg-[#A30D2D] animate-spin-slow" />
                <span className="h-1 w-6 rounded-full bg-[#C5A15B]/60" />
              </div>
              <p className="mt-4 text-sm sm:text-base text-[#77727A] leading-relaxed pl-4 border-l-2 border-[#C5A15B]/70">
                Connecting student intellect to Fortune 500 conglomerates, high-growth tech startups, and core EPC giants.
              </p>
            </div>

            <Link
              href="/placements"
              className="btn-shine group relative overflow-hidden inline-flex items-center gap-2 text-xs font-bold text-white bg-gradient-to-r from-[#A30D2D] via-[#8C0B26] to-[#720D27] px-6 py-3.5 rounded-xl shadow-lg shadow-[#A30D2D]/30 ring-1 ring-[#C5A15B]/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#A30D2D]/40 shrink-0"
            >
              <span className="relative z-10">View Complete Placement Report</span>
              <ArrowRight className="relative z-10 w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
            </Link>
          </div>
        </Reveal>

        {/* 4 Stats Banners */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-16">
          {placementsData.highlights.slice(0, 4).map((item, idx) => {
            const Icon = statIcons[idx % statIcons.length];
            return (
              <Reveal key={idx} delay={idx * 110} className="h-full">
                <div className="group h-full rounded-[22px] p-[1.5px] bg-gradient-to-br from-[#C5A15B]/60 via-[#EBDDDF] to-[#C5A15B]/40 shadow-[0_14px_35px_-16px_rgba(50,25,25,0.3)] transition-all duration-500 hover:-translate-y-2.5 hover:from-[#C5A15B] hover:via-[#A30D2D] hover:to-[#C5A15B] hover:shadow-[0_35px_70px_-20px_rgba(163,13,45,0.45)]">
                  <div className="card-shine relative h-full overflow-hidden rounded-[20px] bg-gradient-to-br from-white via-[#FFFEFC] to-[#FBF2E4] p-4 sm:p-5">
                    <div className="absolute top-0 left-0 h-[3px] w-0 bg-gradient-to-r from-[#A30D2D] via-[#C5A15B] to-[#F1D79A] transition-all duration-700 group-hover:w-full" />
                    <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#C5A15B]/15 blur-3xl transition-all duration-700 group-hover:scale-150 group-hover:bg-[#C5A15B]/30" />
                    <Icon className="pointer-events-none absolute -bottom-4 -right-4 h-24 w-24 text-[#A30D2D]/[0.05] transition-all duration-700 group-hover:rotate-12 group-hover:scale-125 group-hover:text-[#C5A15B]/[0.15]" />

                    <div className="relative flex items-center gap-3 sm:gap-4">
                      <div className="flex h-11 w-11 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-xl sm:rounded-2xl border border-[#C5A15B]/60 bg-gradient-to-br from-[#A30D2D] to-[#65091D] shadow-[0_4px_0_#3a0610,0_12px_22px_rgba(163,13,45,0.35)] transition-all duration-500 group-hover:-translate-y-1 group-hover:-rotate-6 group-hover:scale-105">
                        <Icon className="h-5 w-5 sm:h-6 sm:w-6 text-[#F8D990]" />
                      </div>
                      <span className="hidden sm:block h-12 w-px bg-gradient-to-b from-transparent via-[#C5A15B]/60 to-transparent" />
                      <div className="min-w-0">
                        <span className="text-xl sm:text-2xl lg:text-3xl font-black text-[#92102B] font-serif block leading-tight transition-all duration-500 group-hover:text-[#B17A32] group-hover:translate-x-1">
                          {item.value}
                        </span>
                      </div>
                    </div>

                    <div className="relative mt-4">
                      <span className="text-xs sm:text-sm font-bold text-[#242126] block">
                        {item.label}
                      </span>
                      <div className="mt-2 h-[3px] w-8 rounded-full bg-gradient-to-r from-[#A30D2D] to-[#C5A15B] transition-all duration-500 group-hover:w-16" />
                      <span className="text-[11px] text-[#77727A] block mt-2 leading-relaxed">
                        {item.detail}
                      </span>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Recruiters + CRT split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-10 items-start">

          {/* Recruiters Orbit */}
          <Reveal>
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
                <h3 className="text-lg sm:text-xl font-bold text-[#242126] flex items-center gap-2.5 font-serif">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#A30D2D] to-[#65091D] border border-[#C5A15B]/60 shadow-md">
                    <Building2 className="w-4 h-4 text-[#F8D990]" />
                  </span>
                  Prominent Corporate Recruiters
                </h3>
                <Link 
                  href="/placements/recruiters" 
                  className="group/link text-xs font-semibold text-[#A30D2D] flex items-center gap-1"
                >
                  <span className="bg-gradient-to-r from-[#A30D2D] to-[#A30D2D] bg-[length:0%_1.5px] bg-left-bottom bg-no-repeat transition-all duration-300 group-hover/link:bg-[length:100%_1.5px] pb-0.5">
                    See All 250+ Companies
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/link:translate-x-1.5" />
                </Link>
              </div>

              {/* Orbit (md and up) */}
              <div className="hidden md:block">
                <div className="relative mx-auto aspect-square w-full max-w-[540px]">
                  {/* Rings */}
                  <div className="absolute inset-[8%] rounded-full border border-[#C5A15B]/60 shadow-[0_0_60px_rgba(197,161,91,0.2)]" />
                  <div className="absolute inset-[8%] rounded-full border border-dashed border-[#C5A15B]/40 animate-spin-slow" />
                  <div className="absolute inset-[22%] rounded-full border border-[#C5A15B]/50" />
                  <div className="absolute inset-[22%] rounded-full border border-dashed border-[#A30D2D]/20 animate-spin-slower" />
                  <div className="absolute inset-[30%] rounded-full bg-[#C5A15B]/20 blur-2xl" />

                  {/* Center medallion */}
                  <div className="absolute left-1/2 top-1/2 z-10 flex h-[38%] w-[38%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-br from-[#E6C984] via-[#C5A15B] to-[#E6C984] p-[3px] shadow-[0_25px_60px_-15px_rgba(114,13,39,0.55)] animate-pulse-ring">
                    <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-gradient-to-br from-[#A30D2D] via-[#8C0B26] to-[#4a0615] px-2 text-center">
                      <GraduationCap className="h-6 w-6 lg:h-7 lg:w-7 text-[#F8D990]" />
                      <span className="mt-1 font-serif text-xl lg:text-2xl xl:text-[28px] font-black leading-tight text-[#F8D990]">
                        {topHighlight.value}
                      </span>
                      <span className="mt-2 rounded-sm bg-gradient-to-r from-[#C5A15B] to-[#E6C984] px-2.5 py-0.5 text-[8px] lg:text-[9px] font-extrabold uppercase tracking-wider text-[#242126] shadow-md">
                        {topHighlight.label}
                      </span>
                      <span className="mt-1.5 flex gap-0.5 text-[#F8D990]">
                        <Sparkles className="h-2.5 w-2.5" />
                        <Sparkles className="h-2.5 w-2.5" />
                        <Sparkles className="h-2.5 w-2.5" />
                      </span>
                    </div>
                  </div>

                  {/* Recruiter bubbles */}
                  {recruiters.map((rec, rIdx) => {
                    const angle = (rIdx / recruiters.length) * Math.PI * 2 - Math.PI / 2;
                    const left = (50 + 42 * Math.cos(angle)).toFixed(3);
                    const top = (50 + 42 * Math.sin(angle)).toFixed(3);
                    return (
                      <div
                        key={rIdx}
                        className="group/rec absolute z-20 w-[17%] hover:z-40"
                        style={{
                          left: `${left}%`,
                          top: `${top}%`,
                          transform: "translate(-50%, -50%)",
                        }}
                      >
                        <div
                          className="animate-bubble"
                          style={{ animationDelay: `${rIdx * 280}ms` }}
                        >
                          <div className="relative aspect-square w-full rounded-full bg-gradient-to-br from-[#C5A15B] via-[#F1D79A] to-[#C5A15B] p-[2px] shadow-[0_12px_28px_-8px_rgba(114,13,39,0.35)] transition-all duration-500 group-hover/rec:scale-125 group-hover/rec:shadow-[0_20px_40px_-8px_rgba(163,13,45,0.5)]">
                            <div className="flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-white to-[#FBF3E3] px-1 text-center transition-all duration-500 group-hover/rec:from-[#A30D2D] group-hover/rec:to-[#720D27]">
                              <span className="text-[9px] lg:text-[11px] font-extrabold leading-tight text-[#242126] transition-colors duration-500 group-hover/rec:text-white">
                                {rec.name}
                              </span>
                            </div>
                          </div>

                          {/* Tooltip */}
                          <div className="pointer-events-none absolute left-1/2 top-full z-50 mt-3 w-36 -translate-x-1/2 translate-y-2 rounded-xl border border-[#C5A15B]/60 bg-white p-2.5 opacity-0 shadow-xl transition-all duration-300 group-hover/rec:translate-y-0 group-hover/rec:opacity-100">
                            <span className="block text-[11px] font-extrabold leading-tight text-[#242126]">
                              {rec.name}
                            </span>
                            <span className="mt-0.5 block text-[10px] text-gray-500">
                              {rec.category}
                            </span>
                            <div className="mt-1.5 flex items-center justify-between border-t border-gray-100 pt-1.5">
                              <span className="text-[11px] font-bold text-[#A30D2D]">
                                {rec.package}
                              </span>
                              <span className="rounded bg-[#F9EDEF] px-1.5 py-0.5 text-[9px] font-semibold text-[#720D27]">
                                CTC
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Grid fallback (mobile) */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 md:hidden">
                {recruiters.map((rec, rIdx) => (
                  <div
                    key={rIdx}
                    className="group rounded-xl p-[1.5px] bg-gradient-to-br from-[#C5A15B]/60 to-[#C5A15B]/20 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-[#C5A15B]/20"
                  >
                    <div className="flex h-full flex-col justify-between rounded-[10px] bg-gradient-to-br from-white to-[#FBF3E3] p-3.5">
                      <div>
                        <span className="text-xs font-extrabold text-[#242126] block leading-tight">
                          {rec.name}
                        </span>
                        <span className="text-[10px] text-gray-500 block mt-0.5">
                          {rec.category}
                        </span>
                      </div>
                      <div className="pt-2 mt-2 border-t border-[#C5A15B]/30 flex items-center justify-between">
                        <span className="text-[11px] font-bold text-[#A30D2D]">
                          {rec.package}
                        </span>
                        <span className="text-[9px] bg-[#F9EDEF] text-[#720D27] px-1.5 py-0.5 rounded font-semibold">
                          CTC
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* CRT (Campus Recruitment Training) 4-Phase Roadmap */}
          <Reveal delay={200}>
            <div className="relative overflow-hidden rounded-[28px] p-[2px] bg-gradient-to-br from-[#C5A15B] via-[#A30D2D] to-[#C5A15B] shadow-[0_35px_70px_-25px_rgba(163,13,45,0.45)]">
              <div className="relative overflow-hidden rounded-[26px] bg-gradient-to-br from-white via-[#FDF6F7] to-[#FAEBEE] p-6 sm:p-8">
                <div className="pointer-events-none absolute -top-16 -right-16 h-52 w-52 rounded-full bg-[#C5A15B]/25 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-20 -left-16 h-52 w-52 rounded-full bg-[#A30D2D]/10 blur-3xl" />
                <Award className="pointer-events-none absolute right-4 top-4 h-24 w-24 text-[#C5A15B]/15" />

                <div className="relative max-w-2xl mb-8">
                  <span className="inline-flex items-center gap-2 text-xs font-bold text-[#A30D2D] uppercase tracking-[0.2em]">
                    <span className="h-px w-8 bg-[#C5A15B]" />
                    Structured Skill Ecosystem
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-[#242126] mt-2 font-serif leading-tight">
                    4-Phase Campus Recruitment Training (CRT)
                  </h3>
                  <p className="text-xs sm:text-sm text-[#77727A] mt-2 leading-relaxed">
                    Every student undergoes mandatory technical and soft skills coaching from the second year onwards.
                  </p>
                </div>

                <div className="relative space-y-4">
                  {/* Vertical timeline line */}
                  <div className="timeline-line absolute left-[19px] top-6 bottom-6 w-[2px] opacity-60" />

                  {placementsData.crtModules.map((mod, mIdx) => {
                    const Icon = crtIcons[mIdx % crtIcons.length];
                    return (
                      <div key={mIdx} className="group relative flex gap-4">
                        {/* Node */}
                        <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-[#C5A15B] bg-gradient-to-br from-[#A30D2D] to-[#65091D] font-serif text-sm font-black text-[#F8D990] shadow-[0_0_0_4px_rgba(253,246,247,1)] transition-all duration-500 group-hover:scale-110 group-hover:shadow-[0_0_0_4px_rgba(253,246,247,1),0_0_24px_rgba(197,161,91,0.6)]">
                          {String(mIdx + 1).padStart(2, "0")}
                        </div>

                        {/* Card */}
                        <div className="card-shine relative flex-1 overflow-hidden rounded-2xl border border-[#C5A15B]/40 bg-white/80 p-4 shadow-sm backdrop-blur-sm transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:border-[#C5A15B] group-hover:bg-white group-hover:shadow-[0_20px_40px_-15px_rgba(163,13,45,0.3)]">
                          <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-[#A30D2D] via-[#C5A15B] to-[#720D27]" />
                          <div className="flex items-start gap-3 pl-1">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#C5A15B]/50 bg-gradient-to-br from-[#FFF9EC] to-[#F0E2C7] shadow-[0_3px_0_#DDC89F] transition-all duration-500 group-hover:-rotate-6 group-hover:scale-110">
                              <Icon className="h-4 w-4 text-[#A30D2D]" />
                            </div>
                            <div className="min-w-0 space-y-1.5">
                              <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider bg-gradient-to-r from-[#C5A15B] to-[#E6C984] text-[#242126] px-2.5 py-0.5 rounded-full shadow-sm">
                                {mod.duration}
                              </span>
                              <h4 className="text-sm font-bold text-[#242126] leading-snug transition-colors duration-300 group-hover:text-[#A30D2D]">
                                {mod.title}
                              </h4>
                              <p className="text-[11px] sm:text-xs text-[#77727A] leading-relaxed">
                                {mod.desc}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </Reveal>

        </div>

      </div>

      {/* Bottom gold accent line */}
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#C5A15B]/80 to-transparent" />
    </section>
  );
}