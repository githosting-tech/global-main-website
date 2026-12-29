"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { 
  GraduationCap, Clock, Users, ArrowRight, 
  Sparkles, CheckCircle2, ChevronRight, BookOpen 
} from "lucide-react";
import { getPrograms } from "@/services/contentService";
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
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      } ${className}`}
    >
      {children}
    </div>
  );
}

const EMPTY_PROGRAMS = [];

export default function ProgramsSection({ programsData: initialProgramsData }) {
  const { data: programsData } = useApiData(
    getPrograms,
    EMPTY_PROGRAMS,
    initialProgramsData
  );
  const [activeTab, setActiveTab] = useState("all");

  const filteredPrograms = programsData.filter((prog) => {
    if (activeTab === "all") return true;
    if (activeTab === "btech") return (prog.level || "").includes("B.Tech");
    if (activeTab === "pg") return prog.category === "Management" || (prog.level || "").includes("M.Tech");
    if (activeTab === "diploma") return prog.category === "Diploma";
    return true;
  });

  return (
    <section className="relative py-20 lg:py-28 bg-gradient-to-b from-white via-[#FBF9F9] to-[#F6EFF0] border-b border-gray-200 overflow-hidden">
      {/* Custom animations */}
      <style>{`
        @keyframes floatSlow { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-18px) } }
        @keyframes shimmer { 0% { transform: translateX(-120%) skewX(-20deg) } 100% { transform: translateX(220%) skewX(-20deg) } }
        @keyframes gradientMove { 0% { background-position: 0% 50% } 50% { background-position: 100% 50% } 100% { background-position: 0% 50% } }
        @keyframes cardIn { 0% { opacity: 0; transform: translateY(24px) scale(.97) } 100% { opacity: 1; transform: translateY(0) scale(1) } }
        .animate-float-slow { animation: floatSlow 9s ease-in-out infinite; }
        .animate-float-slower { animation: floatSlow 13s ease-in-out infinite reverse; }
        .animate-gradient-text { background-size: 200% 200%; animation: gradientMove 6s ease infinite; }
        .card-in { animation: cardIn .6s ease-out both; }
        .btn-shine::after {
          content: ""; position: absolute; top: 0; left: 0; width: 40%; height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,.45), transparent);
          transform: translateX(-120%) skewX(-20deg);
        }
        .btn-shine:hover::after { animation: shimmer 0.9s ease; }
        .card-shine::before {
          content: ""; position: absolute; top: 0; left: 0; width: 35%; height: 100%; z-index: 5; pointer-events: none;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,.55), transparent);
          transform: translateX(-150%) skewX(-20deg);
        }
        .card-shine:hover::before { animation: shimmer 1.1s ease; }
      `}</style>

      {/* Decorative background layers */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 -right-32 w-[30rem] h-[30rem] rounded-full bg-[#A30D2D]/10 blur-3xl animate-float-slow" />
        <div className="absolute top-1/2 -left-40 w-[32rem] h-[32rem] rounded-full bg-[#C5A15B]/15 blur-3xl animate-float-slower" />
        <div className="absolute -bottom-40 right-1/4 w-[26rem] h-[26rem] rounded-full bg-[#720D27]/10 blur-3xl animate-float-slow" />
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage: "radial-gradient(rgba(114,13,39,0.10) 1px, transparent 1px)",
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
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#F9EDEF] to-[#FBF3E3] text-[#A30D2D] text-xs font-bold uppercase tracking-[0.18em] px-4 py-1.5 rounded-full border border-[#C5A15B]/40 shadow-sm mb-4">
                <Sparkles className="w-3.5 h-3.5 text-[#C5A15B]" />
                Academic Pathways
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#242126] font-serif tracking-tight leading-[1.15]">
                <span className="animate-gradient-text bg-gradient-to-r from-[#720D27] via-[#A30D2D] to-[#C5A15B] bg-clip-text text-transparent">
                  World-Class Engineering &amp; Management Degrees
                </span>
              </h2>
              <div className="flex items-center gap-2 pt-3">
                <span className="h-1 w-16 rounded-full bg-gradient-to-r from-[#A30D2D] to-[#C5A15B]" />
                <span className="h-1 w-3 rounded-full bg-[#C5A15B]" />
                <span className="h-1 w-1.5 rounded-full bg-[#C5A15B]/60" />
              </div>
              <p className="mt-4 text-sm sm:text-base text-[#77727A] leading-relaxed pl-4 border-l-2 border-[#C5A15B]/60">
                Industry-aligned undergraduate, postgraduate, and polytechnic diploma curricula affiliated with RGPV Bhopal &amp; RDVV Jabalpur.
              </p>
            </div>

            <Link
              href="/academics/courses"
              className="btn-shine group relative overflow-hidden inline-flex items-center gap-2 text-xs font-bold text-white bg-gradient-to-r from-[#A30D2D] via-[#8C0B26] to-[#720D27] px-6 py-3.5 rounded-xl shadow-lg shadow-[#A30D2D]/30 ring-1 ring-[#C5A15B]/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#A30D2D]/40 shrink-0"
            >
              <span className="relative z-10">View Complete Course Catalog</span>
              <ArrowRight className="relative z-10 w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
            </Link>
          </div>
        </Reveal>

        {/* Filter Category Tabs */}
        <Reveal delay={150}>
          <div className="inline-flex flex-wrap items-center gap-1.5 mb-10 p-1.5 rounded-2xl bg-white/80 backdrop-blur-md border border-gray-200/80 shadow-[0_8px_30px_-12px_rgba(163,13,45,0.2)]">
            {[
              { id: "all", label: "All Programmes" },
              { id: "btech", label: "Engineering (B.Tech)" },
              { id: "pg", label: "Postgraduate & MBA" },
              { id: "diploma", label: "Polytechnic Diploma" }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-5 py-2.5 rounded-xl text-xs font-bold transition-all duration-300 ${
                  activeTab === tab.id
                    ? "bg-gradient-to-r from-[#A30D2D] to-[#720D27] text-white shadow-lg shadow-[#A30D2D]/30 ring-1 ring-[#C5A15B]/50 -translate-y-0.5"
                    : "bg-transparent text-[#242126] hover:bg-[#F9EDEF] hover:text-[#A30D2D]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Course Cards Grid */}
        <div key={activeTab} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredPrograms.map((program, idx) => (
            <div
              key={program.id}
              className="card-in"
              style={{ animationDelay: `${Math.min(idx, 8) * 90}ms` }}
            >
              {/* Gradient border wrapper */}
              <div className="group h-full rounded-[26px] p-[1.5px] bg-gradient-to-br from-gray-200 via-gray-200 to-gray-200 hover:from-[#C5A15B] hover:via-[#A30D2D] hover:to-[#C5A15B] shadow-[0_10px_35px_-15px_rgba(36,33,38,0.25)] hover:shadow-[0_35px_70px_-20px_rgba(163,13,45,0.5)] transition-all duration-500 hover:-translate-y-3">
                <div className="card-shine relative h-full overflow-hidden rounded-[25px] bg-gradient-to-br from-white via-[#FDFBFB] to-[#FAF3F4] p-6 flex flex-col justify-between">

                  {/* Decorative corner glows */}
                  <div className="absolute -top-14 -right-14 w-40 h-40 rounded-full bg-[#A30D2D]/5 transition-transform duration-700 group-hover:scale-[2.4] group-hover:bg-[#C5A15B]/10" />
                  <div className="absolute -bottom-16 -left-16 w-36 h-36 rounded-full bg-[#C5A15B]/10 blur-2xl transition-opacity duration-500 opacity-0 group-hover:opacity-100" />
                  <div className="absolute top-0 left-0 h-1 w-0 bg-gradient-to-r from-[#A30D2D] via-[#C5A15B] to-[#720D27] transition-all duration-700 group-hover:w-full" />
                  <BookOpen className="absolute bottom-24 right-4 w-24 h-24 text-[#A30D2D]/[0.04] transition-all duration-700 group-hover:rotate-12 group-hover:scale-125 group-hover:text-[#A30D2D]/[0.07]" />

                  <div className="relative space-y-4">
                    
                    {/* Level & Intake header */}
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-extrabold uppercase tracking-[0.15em] bg-gradient-to-r from-[#F9EDEF] to-[#FBF3E3] text-[#A30D2D] px-3 py-1.5 rounded-full border border-[#C5A15B]/40 shadow-sm">
                        {program.level}
                      </span>
                      <span className="text-[11px] font-semibold text-gray-600 flex items-center gap-1.5 bg-white/90 px-2.5 py-1 rounded-full border border-gray-200 shadow-sm">
                        <Users className="w-3 h-3 text-[#C5A15B]" />
                        {program.intake}
                      </span>
                    </div>

                    {/* Course Name */}
                    <div className="flex items-start gap-3">
                      <div className="w-11 h-11 shrink-0 rounded-2xl bg-gradient-to-br from-[#F9EDEF] to-white ring-1 ring-[#A30D2D]/15 shadow-inner flex items-center justify-center transition-all duration-500 group-hover:bg-gradient-to-br group-hover:from-[#A30D2D] group-hover:to-[#720D27] group-hover:rotate-6 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-[#A30D2D]/30">
                        <GraduationCap className="w-5 h-5 text-[#A30D2D] transition-colors duration-500 group-hover:text-[#E6C984]" />
                      </div>
                      <div>
                        <h3 className="text-lg font-extrabold text-[#242126] group-hover:text-[#A30D2D] transition-colors duration-300 leading-snug">
                          {program.name}
                        </h3>
                        <span className="text-xs text-gray-500 font-medium block mt-1">
                          Dept: {program.department}
                        </span>
                      </div>
                    </div>

                    {/* Gold divider */}
                    <div className="h-px w-full bg-gradient-to-r from-[#C5A15B]/60 via-gray-200 to-transparent" />

                    {/* Duration & Affiliation */}
                    <div className="flex items-center gap-3 text-xs text-gray-600">
                      <span className="inline-flex items-center gap-1.5 font-semibold bg-[#F9EDEF]/70 text-[#720D27] px-3 py-1.5 rounded-lg border border-[#A30D2D]/10">
                        <Clock className="w-3.5 h-3.5 text-[#A30D2D]" />
                        {program.duration}
                      </span>
                    </div>

                    {/* Short Overview */}
                    <p className="text-xs text-[#77727A] leading-relaxed line-clamp-3">
                      {program.overview}
                    </p>

                    {/* Highlights tags */}
                    <div className="space-y-1.5 pt-1">
                      {program.highlights.slice(0, 2).map((hl, hIdx) => (
                        <div
                          key={hIdx}
                          className="flex items-start gap-2 text-[11px] text-gray-700 bg-white/80 border border-gray-100 rounded-lg px-2.5 py-1.5 transition-all duration-300 group-hover:border-[#C5A15B]/40 group-hover:translate-x-1"
                          style={{ transitionDelay: `${hIdx * 60}ms` }}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#A30D2D] shrink-0 mt-px" />
                          <span className="line-clamp-1">{hl}</span>
                        </div>
                      ))}
                    </div>

                  </div>

                  {/* Bottom Card Actions */}
                  <div className="relative pt-5 mt-5 border-t border-gray-200/70 flex items-center justify-between">
                    <Link
                      href={
                        program.department.includes("Computer") ? "/departments/computer-science" :
                        program.department.includes("Civil") ? "/departments/civil-engineering" :
                        program.department.includes("Mechanical") ? "/departments/mechanical-engineering" :
                        program.department.includes("Electronics") ? "/departments/electronics-communication" :
                        program.department.includes("Management") ? "/departments/mba" :
                        "/academics/courses"
                      }
                      className="group/link text-xs font-bold text-[#A30D2D] flex items-center gap-1"
                    >
                      <span className="bg-gradient-to-r from-[#A30D2D] to-[#A30D2D] bg-[length:0%_1.5px] bg-left-bottom bg-no-repeat transition-all duration-300 group-hover/link:bg-[length:100%_1.5px] pb-0.5">
                        Explore Details
                      </span>
                      <ChevronRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/link:translate-x-1.5" />
                    </Link>

                    <Link
                      href="/admissions/apply"
                      className="btn-shine relative overflow-hidden text-xs font-bold text-[#242126] group-hover:text-white bg-white group-hover:bg-gradient-to-r group-hover:from-[#A30D2D] group-hover:to-[#720D27] border border-gray-200 group-hover:border-[#C5A15B]/50 px-4 py-2 rounded-xl transition-all duration-300 shadow-sm hover:shadow-lg hover:shadow-[#A30D2D]/30 hover:-translate-y-0.5"
                    >
                      <span className="relative z-10">Apply Now</span>
                    </Link>
                  </div>

                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Bottom gold accent line */}
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#C5A15B]/70 to-transparent" />
    </section>
  );
}