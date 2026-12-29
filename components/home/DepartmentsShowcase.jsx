"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { 
  Laptop, Building2, Cog, Radio, Briefcase, 
  Atom, ArrowRight, Sparkles, CheckCircle2, ChevronRight, UserCheck 
} from "lucide-react";
import { getDepartments } from "@/services/contentService";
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

const EMPTY_DEPARTMENTS = [];

export default function DepartmentsShowcase({
  departmentsData: initialDepartmentsData,
}) {
  const { data: departmentsData } = useApiData(
    getDepartments,
    EMPTY_DEPARTMENTS,
    initialDepartmentsData
  );
  const iconMap = {
    Laptop: <Laptop className="w-6 h-6 text-[#A30D2D]" />,
    Building2: <Building2 className="w-6 h-6 text-[#A30D2D]" />,
    Cog: <Cog className="w-6 h-6 text-[#A30D2D]" />,
    Radio: <Radio className="w-6 h-6 text-[#A30D2D]" />,
    Briefcase: <Briefcase className="w-6 h-6 text-[#A30D2D]" />,
    Atom: <Atom className="w-6 h-6 text-[#A30D2D]" />
  };

  return (
    <section className="relative py-20 lg:py-28 bg-gradient-to-b from-white via-[#FBF9F9] to-[#F6EFF0] border-b border-gray-200 overflow-hidden">
      {/* Custom animations */}
      <style>{`
        @keyframes floatSlow { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-20px) } }
        @keyframes shimmer { 0% { transform: translateX(-150%) skewX(-20deg) } 100% { transform: translateX(300%) skewX(-20deg) } }
        @keyframes gradientMove { 0% { background-position: 0% 50% } 50% { background-position: 100% 50% } 100% { background-position: 0% 50% } }
        @keyframes pulseRing { 0% { box-shadow: 0 0 0 0 rgba(197,161,91,.55) } 70% { box-shadow: 0 0 0 16px rgba(197,161,91,0) } 100% { box-shadow: 0 0 0 0 rgba(197,161,91,0) } }
        @keyframes spinSlow { to { transform: rotate(360deg) } }
        @keyframes spinReverse { to { transform: rotate(-360deg) } }
        @keyframes iconFloat { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-4px) } }
        .animate-float-slow { animation: floatSlow 9s ease-in-out infinite; }
        .animate-float-slower { animation: floatSlow 14s ease-in-out infinite reverse; }
        .animate-gradient-text { background-size: 200% 200%; animation: gradientMove 6s ease infinite; }
        .animate-spin-slow { animation: spinSlow 18s linear infinite; }
        .animate-pulse-ring { animation: pulseRing 2.6s ease-out infinite; }
        .animate-icon-float { animation: iconFloat 3.4s ease-in-out infinite; }
        .btn-shine::after {
          content: ""; position: absolute; top: 0; left: 0; width: 40%; height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,.5), transparent);
          transform: translateX(-120%) skewX(-20deg);
        }
        .btn-shine:hover::after { animation: shimmer 0.9s ease; }
        .card-shine::before {
          content: ""; position: absolute; top: 0; left: 0; width: 35%; height: 100%; z-index: 5; pointer-events: none;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,.7), transparent);
          transform: translateX(-160%) skewX(-20deg);
        }
        .card-shine:hover::before { animation: shimmer 1.2s ease; }
        .orbit-ring { background: conic-gradient(from 0deg, #C5A15B, #E8C9CF, #A30D2D, #E8C9CF, #C5A15B); }
        .group:hover .orbit-ring { animation: spinSlow 6s linear infinite; }
      `}</style>

      {/* Decorative background layers */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 -right-32 w-[30rem] h-[30rem] rounded-full bg-[#A30D2D]/10 blur-3xl animate-float-slow" />
        <div className="absolute top-1/2 -left-40 w-[34rem] h-[34rem] rounded-full bg-[#C5A15B]/15 blur-3xl animate-float-slower" />
        <div className="absolute -bottom-40 right-1/3 w-[26rem] h-[26rem] rounded-full bg-[#720D27]/10 blur-3xl animate-float-slow" />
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
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#F9EDEF] to-[#FBF3E3] text-[#A30D2D] text-xs font-bold uppercase tracking-[0.18em] px-4 py-1.5 rounded-full border border-[#C5A15B]/40 shadow-sm mb-4">
                <Sparkles className="w-3.5 h-3.5 text-[#C5A15B]" />
                Academic Centres
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#242126] font-serif tracking-tight leading-[1.15]">
                <span className="animate-gradient-text bg-gradient-to-r from-[#720D27] via-[#A30D2D] to-[#C5A15B] bg-clip-text text-transparent">
                  Distinguished Academic Departments
                </span>
              </h2>
              <div className="flex items-center gap-3 pt-4">
                <span className="h-1 w-16 rounded-full bg-gradient-to-r from-[#A30D2D] to-[#C5A15B]" />
                <span className="h-2.5 w-2.5 rotate-45 border border-[#C5A15B] bg-[#A30D2D] animate-spin-slow" />
                <span className="h-1 w-6 rounded-full bg-[#C5A15B]/60" />
              </div>
              <p className="mt-4 text-sm sm:text-base text-[#77727A] leading-relaxed pl-4 border-l-2 border-[#C5A15B]/60">
                Led by seasoned educators, accredited research faculties, and equipped with industry-caliber laboratories.
              </p>
            </div>

            <Link
              href="/academics"
              className="btn-shine group relative overflow-hidden inline-flex items-center gap-2 text-xs font-bold text-white bg-gradient-to-r from-[#A30D2D] via-[#8C0B26] to-[#720D27] px-6 py-3.5 rounded-xl shadow-lg shadow-[#A30D2D]/30 ring-1 ring-[#C5A15B]/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#A30D2D]/40 shrink-0"
            >
              <span className="relative z-10">Explore All Faculty &amp; Labs</span>
              <ArrowRight className="relative z-10 w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
            </Link>
          </div>
        </Reveal>

        {/* 6 Departments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-20 pt-12">
          {departmentsData.map((dept, idx) => {
            const detailHref = 
              dept.id === "computer-science" ? "/departments/computer-science" :
              dept.id === "civil-engineering" ? "/departments/civil-engineering" :
              dept.id === "mechanical-engineering" ? "/departments/mechanical-engineering" :
              dept.id === "electronics-communication" ? "/departments/electronics-communication" :
              dept.id === "mba" ? "/departments/mba" :
              "/departments/applied-science";

            return (
              <Reveal key={dept.id} delay={(idx % 3) * 120 + Math.floor(idx / 3) * 120} className="h-full">
                <div className="group relative h-full pt-14">

                  {/* Floating circular emblem (overlaps card top, like the reference) */}
                  <div className="absolute left-1/2 top-0 z-20 -translate-x-1/2 transition-transform duration-500 group-hover:-translate-y-2">
                    <div className="relative h-28 w-28">
                      {/* Spinning conic ring */}
                      <div className="orbit-ring absolute inset-0 rounded-full p-[3px] shadow-[0_18px_40px_-10px_rgba(163,13,45,0.45)]">
                        <div className="h-full w-full rounded-full bg-white" />
                      </div>
                      {/* Inner soft disc */}
                      <div className="absolute inset-[7px] rounded-full bg-gradient-to-br from-[#FFF6F7] via-[#F9E4E8] to-[#F1CED5] shadow-inner flex items-center justify-center transition-all duration-500 group-hover:from-[#A30D2D] group-hover:via-[#8C0B26] group-hover:to-[#65091D]">
                        <div className="absolute inset-[10px] rounded-full bg-gradient-to-br from-white to-[#FDF1F3] shadow-[0_4px_14px_rgba(163,13,45,0.15)] flex items-center justify-center transition-all duration-500 group-hover:from-[#FFF9EC] group-hover:to-[#F0E2C7]">
                          <div className="animate-icon-float flex flex-col items-center gap-1.5 scale-125">
                            {iconMap[dept.iconName] || <Laptop className="w-6 h-6 text-[#A30D2D]" />}
                            <span className="h-[3px] w-6 rounded-full bg-gradient-to-r from-[#C5A15B] to-[#E8A6B2]" />
                          </div>
                        </div>
                      </div>
                      {/* Pulse ring on hover */}
                      <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-pulse-ring" />
                    </div>

                    {/* Floating badge pill under the emblem */}
                    <div className="absolute left-1/2 -bottom-3 -translate-x-1/2 whitespace-nowrap">
                      <span className="inline-block text-[10px] font-extrabold uppercase tracking-[0.18em] bg-white text-[#A30D2D] px-3.5 py-1.5 rounded-full border border-[#C5A15B]/50 shadow-md transition-all duration-500 group-hover:bg-gradient-to-r group-hover:from-[#A30D2D] group-hover:to-[#720D27] group-hover:text-white group-hover:border-[#C5A15B]">
                        {dept.shortName}
                      </span>
                    </div>
                  </div>

                  {/* Gradient border wrapper */}
                  <div className="h-full rounded-[28px] bg-gradient-to-br from-[#EBDDDF] via-[#F3E8EA] to-[#EBDDDF] p-[1.5px] shadow-[0_12px_35px_-16px_rgba(36,33,38,0.3)] transition-all duration-500 group-hover:-translate-y-3 group-hover:from-[#C5A15B] group-hover:via-[#A30D2D] group-hover:to-[#C5A15B] group-hover:shadow-[0_40px_80px_-22px_rgba(163,13,45,0.5)]">
                    <div className="card-shine relative h-full overflow-hidden rounded-[26px] bg-gradient-to-b from-[#FFFAFB] via-[#FDF3F5] to-[#FAE9ED] px-6 pb-6 pt-20 flex flex-col justify-between">

                      {/* Decorative glows */}
                      <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[#C5A15B]/10 blur-3xl transition-all duration-700 group-hover:scale-150 group-hover:bg-[#C5A15B]/25" />
                      <div className="absolute -bottom-20 -left-16 w-44 h-44 rounded-full bg-[#A30D2D]/0 blur-3xl transition-all duration-700 group-hover:bg-[#A30D2D]/15" />
                      <div className="absolute top-0 left-0 h-1 w-0 bg-gradient-to-r from-[#A30D2D] via-[#C5A15B] to-[#720D27] transition-all duration-700 group-hover:w-full" />
                      <span className="pointer-events-none absolute -bottom-6 -right-2 font-serif text-[120px] font-black leading-none text-[#A30D2D]/[0.05] select-none">
                        {String(idx + 1).padStart(2, "0")}
                      </span>

                      <div className="relative space-y-4">

                        {/* Title & Tagline */}
                        <div className="text-center">
                          <h3 className="font-serif text-xl font-black text-[#242126] group-hover:text-[#A30D2D] transition-colors duration-300 leading-snug">
                            {dept.name}
                          </h3>
                          <p className="text-xs text-[#A30D2D] font-semibold mt-1.5">
                            {dept.tagline}
                          </p>
                          <div className="mx-auto mt-3 flex items-center justify-center gap-1.5">
                            <span className="h-[3px] w-10 rounded-full bg-gradient-to-r from-[#A30D2D] to-[#C5A15B] transition-all duration-500 group-hover:w-16" />
                            <span className="h-[3px] w-2 rounded-full bg-[#C5A15B]/70" />
                          </div>
                        </div>

                        {/* HOD Quote / Info */}
                        <div className="p-3.5 bg-white/90 group-hover:bg-white rounded-2xl border border-[#C5A15B]/25 text-xs text-gray-600 space-y-1 shadow-sm transition-all duration-500 group-hover:border-[#C5A15B]/60 group-hover:shadow-md">
                          <div className="flex items-center gap-2 font-bold text-[#242126]">
                            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-[#FFF9EC] to-[#F0E2C7] border border-[#C5A15B]/40">
                              <UserCheck className="w-3.5 h-3.5 text-[#A30D2D]" />
                            </span>
                            <span>{dept.hod.name}</span>
                          </div>
                          <span className="text-[11px] text-gray-500 block leading-tight pl-8">
                            {dept.hod.designation}
                          </span>
                        </div>

                        {/* Top 2 Labs */}
                        <div className="space-y-1.5 pt-1">
                          <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#A18A66] block">
                            Key Laboratories:
                          </span>
                          {dept.laboratories.slice(0, 2).map((lab, lIdx) => (
                            <div
                              key={lIdx}
                              className="flex items-start gap-2 text-xs text-gray-700 bg-white/70 border border-[#EBDDDF] rounded-lg px-2.5 py-1.5 transition-all duration-300 group-hover:border-[#C5A15B]/50 group-hover:translate-x-1"
                              style={{ transitionDelay: `${lIdx * 70}ms` }}
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#A30D2D] shrink-0 mt-px" />
                              <span className="line-clamp-1">{lab.name}</span>
                            </div>
                          ))}
                        </div>

                      </div>

                      {/* Bottom link */}
                      <div className="relative pt-5 mt-5 border-t border-[#C5A15B]/30 flex items-center justify-between">
                        <Link
                          href={detailHref}
                          className="group/link text-xs font-bold text-[#A30D2D] flex items-center gap-1"
                        >
                          <span className="bg-gradient-to-r from-[#A30D2D] to-[#A30D2D] bg-[length:0%_1.5px] bg-left-bottom bg-no-repeat transition-all duration-300 group-hover/link:bg-[length:100%_1.5px] pb-0.5">
                            View Department, Labs &amp; Faculty
                          </span>
                          <ChevronRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/link:translate-x-1.5" />
                        </Link>
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#C5A15B]/50 bg-white text-[#A30D2D] shadow-sm transition-all duration-500 group-hover:bg-gradient-to-br group-hover:from-[#A30D2D] group-hover:to-[#720D27] group-hover:text-[#F8D990] group-hover:rotate-[-45deg]">
                          {/* <ArrowRight className="w-3.5 h-3.5" /> */}
                        </span>
                      </div>

                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

      </div>

      {/* Bottom gold accent line */}
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#C5A15B]/70 to-transparent" />
    </section>
  );
}