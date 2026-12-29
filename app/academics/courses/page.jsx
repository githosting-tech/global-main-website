"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  GraduationCap, Clock, Users, ArrowRight, 
  CheckCircle2, Search, Sparkles, Filter,
  BookOpen, Award, Home, ChevronRight, Cpu, Landmark, FileText
} from "lucide-react";
import { getPrograms } from "@/services/contentService";
import { useApiData } from "@/services/useApiData";

/* Decorative patterns (pure CSS) */
const gridPattern = {
  backgroundImage:
    "linear-gradient(rgba(197,161,91,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(197,161,91,0.12) 1px, transparent 1px)",
  backgroundSize: "44px 44px",
  maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
  WebkitMaskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)"
};

const dotPattern = {
  backgroundImage: "radial-gradient(rgba(163,13,45,0.10) 1px, transparent 1px)",
  backgroundSize: "22px 22px"
};

const EMPTY_PROGRAMS = [];

export default function CoursesCatalogPage() {
  const { data: programsData } = useApiData(getPrograms, EMPTY_PROGRAMS);
  const [filter, setFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const filtered = programsData.filter((item) => {
    const matchesFilter = 
      filter === "all" ? true :
      filter === "btech" ? (item.level || "").includes("B.Tech") :
      filter === "pg" ? (item.category === "Management" || (item.level || "").includes("M.Tech")) :
      filter === "diploma" ? item.category === "Diploma" : true;

    const matchesSearch = 
      (item.name || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.department || "").toLowerCase().includes(searchTerm.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  return (
    <>
      {/* Hero animation (one gentle float, respects reduced motion) */}
      <style>{`
        @keyframes heroFloat {
          0%, 100% { transform: translateY(0px) rotate(var(--r, 0deg)); }
          50% { transform: translateY(-14px) rotate(var(--r, 0deg)); }
        }
        @keyframes heroSpin { to { transform: rotate(360deg); } }
        .hero-float { animation: heroFloat 7s ease-in-out infinite; }
        .hero-spin { animation: heroSpin 60s linear infinite; }
        @media (prefers-reduced-motion: reduce) {
          .hero-float, .hero-spin { animation: none; }
        }
      `}</style>

      {/* ================= PREMIUM HERO ================= */}
      <header className="relative isolate overflow-hidden bg-[#1B0A10] text-white">
        {/* Layered background */}
        <div className="absolute inset-0 -z-10" aria-hidden="true">
          <div className="absolute inset-0 bg-gradient-to-br from-[#3B0615] via-[#A30D2D] to-[#2A0610]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(197,161,91,0.35),transparent_55%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(0,0,0,0.55),transparent_60%)]" />
          <div className="absolute inset-0" style={gridPattern} />
          <div className="absolute -top-24 left-1/3 w-[420px] h-[420px] rounded-full bg-[#C5A15B]/20 blur-3xl" />
          <div className="absolute -bottom-32 -left-20 w-[380px] h-[380px] rounded-full bg-black/40 blur-3xl" />

          {/* Rotating gold ring */}
          <svg
            className="hero-spin absolute -right-40 top-1/2 -translate-y-1/2 w-[640px] h-[640px] opacity-40 hidden md:block"
            viewBox="0 0 400 400"
            fill="none"
          >
            <circle cx="200" cy="200" r="190" stroke="#C5A15B" strokeWidth="1" strokeDasharray="3 9" />
            <circle cx="200" cy="200" r="150" stroke="#C5A15B" strokeWidth="0.8" strokeDasharray="1 7" />
            <circle cx="200" cy="200" r="110" stroke="#fff" strokeOpacity="0.25" strokeWidth="0.8" />
          </svg>

          <GraduationCap
            className="absolute right-[6%] top-1/2 -translate-y-1/2 w-72 h-72 text-white/[0.05] hidden lg:block"
            strokeWidth={0.8}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-28 sm:pt-20 sm:pb-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left content */}
            <div className="lg:col-span-8 space-y-7">
              {/* Breadcrumbs */}
              <nav aria-label="Breadcrumb" className="inline-flex flex-wrap items-center gap-1.5 text-xs font-medium text-white/70 bg-white/10 backdrop-blur-md border border-white/15 rounded-full px-4 py-2">
                <Link href="/" className="flex items-center gap-1 hover:text-[#C5A15B] transition-colors">
                  <Home className="w-3.5 h-3.5" /> Home
                </Link>
                <ChevronRight className="w-3.5 h-3.5 text-white/40" />
                <Link href="/academics" className="hover:text-[#C5A15B] transition-colors">
                  Academics
                </Link>
                <ChevronRight className="w-3.5 h-3.5 text-white/40" />
                <span className="text-[#E7C987] font-semibold">All Programmes</span>
              </nav>

              {/* Badge */}
              <div>
                <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#1B0A10] bg-gradient-to-r from-[#E7C987] via-[#C5A15B] to-[#E7C987] px-4 py-1.5 rounded-full shadow-lg shadow-[#C5A15B]/30">
                  <Sparkles className="w-3.5 h-3.5" />
                  Degree Programs
                </span>
              </div>

              {/* Title */}
              <h1 className="font-serif font-extrabold leading-[1.08] tracking-tight text-4xl sm:text-5xl lg:text-6xl">
                <span className="bg-gradient-to-b from-white via-white to-[#F3DDE2] bg-clip-text text-transparent">
                  Complete Course Catalog &amp; Specializations
                </span>
              </h1>

              {/* Gold divider */}
              <div className="flex items-center gap-2" aria-hidden="true">
                <span className="h-[3px] w-20 rounded-full bg-gradient-to-r from-[#C5A15B] to-[#E7C987]" />
                <span className="h-[3px] w-4 rounded-full bg-[#C5A15B]/70" />
                <span className="h-[3px] w-1.5 rounded-full bg-[#C5A15B]/40" />
              </div>

              {/* Subtitle */}
              <p className="max-w-2xl text-sm sm:text-base leading-[1.9] text-white/80 border-l-2 border-[#C5A15B]/70 pl-5">
                Explore all verified undergraduate B.Tech programs, postgraduate master degrees, and polytechnic diplomas affiliated with RGPV Bhopal &amp; RDVV Jabalpur.
              </p>
            </div>

            {/* Right floating icon cluster (decorative) */}
            <div className="lg:col-span-4 relative hidden lg:block h-[340px]" aria-hidden="true">
              <div
                className="hero-float absolute top-2 left-10 w-28 h-28 rounded-3xl bg-white/10 backdrop-blur-xl border border-white/25 shadow-2xl shadow-black/30 flex items-center justify-center"
                style={{ "--r": "-8deg" }}
              >
                <GraduationCap className="w-12 h-12 text-[#E7C987]" strokeWidth={1.5} />
              </div>
              <div
                className="hero-float absolute top-24 right-0 w-24 h-24 rounded-3xl bg-gradient-to-br from-[#E7C987] to-[#B8903F] shadow-2xl shadow-black/40 flex items-center justify-center"
                style={{ "--r": "10deg", animationDelay: "1.2s" }}
              >
                <Award className="w-10 h-10 text-[#2A0610]" strokeWidth={1.7} />
              </div>
              <div
                className="hero-float absolute bottom-10 left-0 w-24 h-24 rounded-3xl bg-white/10 backdrop-blur-xl border border-white/25 shadow-2xl shadow-black/30 flex items-center justify-center"
                style={{ "--r": "6deg", animationDelay: "2.4s" }}
              >
                <BookOpen className="w-10 h-10 text-white" strokeWidth={1.5} />
              </div>
              <div
                className="hero-float absolute bottom-0 right-12 w-20 h-20 rounded-2xl bg-[#A30D2D]/70 backdrop-blur-xl border border-[#C5A15B]/50 shadow-2xl shadow-black/30 flex items-center justify-center"
                style={{ "--r": "-6deg", animationDelay: "3.4s" }}
              >
                <Cpu className="w-8 h-8 text-[#E7C987]" strokeWidth={1.5} />
              </div>
            </div>
          </div>
        </div>

        {/* Curved bottom edge + gold line */}
        <div className="absolute bottom-0 inset-x-0" aria-hidden="true">
          <div className="h-[3px] bg-gradient-to-r from-transparent via-[#C5A15B] to-transparent" />
          <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="block w-full h-10 sm:h-14 text-white">
            <path fill="currentColor" d="M0,60 L0,30 C240,0 480,0 720,20 C960,40 1200,40 1440,10 L1440,60 Z" />
          </svg>
        </div>
      </header>

      {/* ================= CATALOG ================= */}
      <section className="relative overflow-hidden py-16 bg-gradient-to-b from-white via-[#FDFBFB] to-white border-b border-gray-200">
        {/* Background decoration */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute inset-x-0 top-0 h-[420px] opacity-70" style={dotPattern} />
          <div className="absolute -top-24 -left-24 w-[360px] h-[360px] rounded-full bg-[#A30D2D]/10 blur-3xl" />
          <div className="absolute top-1/2 -right-32 w-[400px] h-[400px] rounded-full bg-[#C5A15B]/15 blur-3xl" />
          <BookOpen className="absolute bottom-20 left-4 w-56 h-56 text-[#C5A15B]/[0.07] rotate-12 hidden lg:block" strokeWidth={1} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          {/* Filter and Search Bar */}
          <div className="relative overflow-hidden flex flex-col sm:flex-row items-center justify-between gap-4 bg-white/90 backdrop-blur p-4 rounded-2xl border border-[#C5A15B]/40 shadow-xl shadow-[#A30D2D]/5">
            <span className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#A30D2D] via-[#C5A15B] to-[#A30D2D]" />

            <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto pt-1">
              <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#A30D2D] to-[#6E081E] text-white flex items-center justify-center shadow-md shadow-[#A30D2D]/30 mr-1">
                <Filter className="w-4 h-4" />
              </span>
              {[
                { id: "all", label: "All Degrees" },
                { id: "btech", label: "B.Tech Engineering" },
                { id: "pg", label: "Postgraduate & MBA" },
                { id: "diploma", label: "Polytechnic Diploma" }
              ].map((btn) => (
                <button
                  key={btn.id}
                  onClick={() => setFilter(btn.id)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-300 ${
                    filter === btn.id
                      ? "bg-gradient-to-r from-[#A30D2D] to-[#7A0A22] text-white shadow-lg shadow-[#A30D2D]/30 scale-[1.03]"
                      : "bg-white text-gray-700 hover:bg-[#F9EDEF] hover:text-[#A30D2D] hover:border-[#A30D2D]/30 border border-gray-200"
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-80 pt-1">
              <input
                type="text"
                placeholder="Search branches, AI, Civil, MBA..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-11 pr-3 py-2.5 rounded-full border border-gray-300 focus:outline-none focus:border-[#A30D2D] focus:ring-4 focus:ring-[#A30D2D]/10 bg-[#FAF8F8] focus:bg-white text-xs transition-all"
              />
              <Search className="w-4 h-4 text-[#A30D2D] absolute left-4 top-1/2 -translate-y-[40%]" />
            </div>
          </div>

          {/* Courses List */}
          <div className="space-y-7">
            {filtered.map((course) => (
              <div
                key={course.id}
                id={course.id}
                className="group relative overflow-hidden bg-gradient-to-br from-white via-[#FAF8F8] to-[#F9EDEF]/60 p-6 sm:p-8 rounded-3xl border border-gray-200/90 hover:border-[#A30D2D]/40 shadow-sm hover:shadow-2xl hover:shadow-[#A30D2D]/10 transition-all duration-500 space-y-5"
              >
                {/* Left accent bar */}
                <span className="absolute left-0 top-0 h-full w-1.5 bg-gradient-to-b from-[#A30D2D] via-[#C5A15B] to-[#A30D2D]" />
                {/* Watermark */}
                <GraduationCap
                  className="pointer-events-none absolute -right-8 -top-8 w-48 h-48 text-[#A30D2D]/[0.04] group-hover:text-[#A30D2D]/[0.08] group-hover:rotate-6 transition-all duration-700"
                  strokeWidth={1}
                />

                <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-200 pb-4">
                  <div className="flex items-start gap-4">
                    <span className="hidden sm:flex w-14 h-14 shrink-0 rounded-2xl bg-gradient-to-br from-[#A30D2D] to-[#6E081E] text-white items-center justify-center shadow-lg shadow-[#A30D2D]/30 ring-4 ring-white group-hover:rotate-3 group-hover:scale-105 transition-transform duration-500">
                      <GraduationCap className="w-6 h-6" />
                    </span>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-[#F9EDEF] text-[#A30D2D] border border-[#A30D2D]/15 px-3 py-1 rounded-full inline-flex items-center gap-1 mb-1.5">
                        <Sparkles className="w-3 h-3 text-[#C5A15B]" />
                        {course.level}
                      </span>
                      <h2 className="text-xl sm:text-2xl font-bold text-[#242126] font-serif group-hover:text-[#A30D2D] transition-colors">
                        {course.name}
                      </h2>
                      <span className="text-xs text-gray-500 font-medium flex items-center gap-1.5 mt-1">
                        <Landmark className="w-3.5 h-3.5 text-[#C5A15B]" />
                        Department: {course.department}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-xs text-gray-700 font-semibold">
                    <span className="flex items-center gap-1.5 bg-white border border-gray-200 rounded-full px-3.5 py-1.5 shadow-sm">
                      <Clock className="w-3.5 h-3.5 text-[#A30D2D]" />
                      {course.duration}
                    </span>
                    <span className="text-[#C5A15B]">•</span>
                    <span className="flex items-center gap-1.5 bg-white border border-gray-200 rounded-full px-3.5 py-1.5 shadow-sm">
                      <Users className="w-3.5 h-3.5 text-[#C5A15B]" />
                      {course.intake}
                    </span>
                  </div>
                </div>

                <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6">
                  <div className="lg:col-span-8 space-y-4">
                    <p className="text-xs sm:text-[13px] text-[#77727A] leading-[1.9]">
                      {course.overview}
                    </p>

                    <div className="space-y-2 pt-1">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#A30D2D] flex items-center gap-1.5">
                        <Award className="w-3.5 h-3.5 text-[#C5A15B]" />
                        Course Highlights:
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2">
                        {course.highlights.map((hl, hIdx) => (
                          <div key={hIdx} className="flex items-start gap-2 text-xs text-gray-700 bg-white/80 border border-gray-100 rounded-xl px-3 py-2">
                            <CheckCircle2 className="w-4 h-4 text-[#A30D2D] shrink-0 mt-px" />
                            <span>{hl}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-4 relative overflow-hidden bg-white p-5 rounded-2xl border border-[#C5A15B]/40 shadow-lg shadow-[#A30D2D]/5 space-y-4">
                    <span className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#A30D2D] to-[#C5A15B]" />
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#A30D2D] flex items-center gap-1.5">
                        <FileText className="w-3.5 h-3.5 text-[#C5A15B]" />
                        Eligibility Summary
                      </span>
                      <p className="text-[11px] text-gray-600 leading-relaxed mt-1.5">
                        {course.eligibility}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-gray-100 flex flex-col gap-2.5">
                      <Link
                        href="/admissions/apply"
                        className="group/btn w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#A30D2D] to-[#7A0A22] hover:from-[#8C0B26] hover:to-[#650819] text-white text-xs font-bold py-2.5 px-3 rounded-xl text-center transition-all shadow-lg shadow-[#A30D2D]/25 hover:shadow-xl"
                      >
                        Apply for this Degree
                        <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                      </Link>
                      <Link
                        href="/admissions"
                        className="group/btn w-full inline-flex items-center justify-center gap-2 bg-[#FAF8F8] hover:bg-[#F9EDEF] hover:border-[#A30D2D]/30 text-[#242126] text-xs font-semibold py-2.5 px-3 rounded-xl text-center border border-gray-200 transition-all"
                      >
                        <BookOpen className="w-3.5 h-3.5 text-[#C5A15B]" />
                        Admission Procedure
                      </Link>
                    </div>
                  </div>
                </div>

              </div>
            ))}

            {filtered.length === 0 && (
              <div className="relative overflow-hidden p-14 text-center bg-gradient-to-br from-[#FAF8F8] to-[#F9EDEF] rounded-3xl border border-[#C5A15B]/40 text-gray-500">
                <Search className="absolute -right-6 -bottom-6 w-40 h-40 text-[#A30D2D]/[0.05]" strokeWidth={1} />
                <span className="relative mx-auto mb-4 w-14 h-14 rounded-2xl bg-gradient-to-br from-[#A30D2D] to-[#6E081E] text-white flex items-center justify-center shadow-lg shadow-[#A30D2D]/30">
                  <Search className="w-6 h-6" />
                </span>
                <p className="relative text-sm font-semibold">No courses matched your search criteria.</p>
                <button
                  onClick={() => { setFilter("all"); setSearchTerm(""); }}
                  className="relative mt-3 text-xs font-bold text-[#A30D2D] underline underline-offset-4 hover:text-[#7A0A22]"
                >
                  Reset all filters
                </button>
              </div>
            )}
          </div>

        </div>
      </section>
    </>
  );
}