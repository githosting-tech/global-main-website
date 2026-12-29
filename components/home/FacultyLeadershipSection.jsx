"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  UserCheck,
  Award,
  GraduationCap,
  Mail,
  ArrowRight,
  Sparkles,
  BookOpen,
  Quote,
} from "lucide-react";
import { useSiteData } from "@/components/providers/SiteDataProvider";
import { getDepartments } from "@/services/contentService";
import { useApiData } from "@/services/useApiData";
import Image from "next/image";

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
      { threshold: 0.1 },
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

export default function FacultyLeadershipSection({
  collegeData: propCollegeData,
  departmentsData: initialDepartmentsData,
}) {
  const { collegeData: ctxCollegeData } = useSiteData();
  const collegeData = propCollegeData || ctxCollegeData;
  const { data: departmentsData } = useApiData(
    getDepartments,
    EMPTY_DEPARTMENTS,
    initialDepartmentsData
  );
  return (
    <section className="relative py-20 lg:py-28 bg-gradient-to-br from-[#FFFFFF] via-[#FCF8F3] to-[#F8ECEE] border-b border-gray-200 overflow-hidden">
      {/* Custom animations */}
      <style>{`
        @keyframes floatSlow { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-20px) } }
        @keyframes shimmer { 0% { transform: translateX(-150%) skewX(-20deg) } 100% { transform: translateX(300%) skewX(-20deg) } }
        @keyframes gradientMove { 0% { background-position: 0% 50% } 50% { background-position: 100% 50% } 100% { background-position: 0% 50% } }
        @keyframes pulseRing { 0% { box-shadow: 0 0 0 0 rgba(197,161,91,.55) } 70% { box-shadow: 0 0 0 16px rgba(197,161,91,0) } 100% { box-shadow: 0 0 0 0 rgba(197,161,91,0) } }
        @keyframes spinSlow { to { transform: rotate(360deg) } }
        @keyframes iconFloat { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-4px) } }
        .animate-float-slow { animation: floatSlow 9s ease-in-out infinite; }
        .animate-float-slower { animation: floatSlow 14s ease-in-out infinite reverse; }
        .animate-gradient-text { background-size: 200% 200%; animation: gradientMove 6s ease infinite; }
        .animate-gradient-border { background-size: 250% 250%; animation: gradientMove 5s ease infinite; }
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
          background: linear-gradient(90deg, transparent, rgba(197,161,91,.25), transparent);
          transform: translateX(-160%) skewX(-20deg);
        }
        .card-shine:hover::before { animation: shimmer 1.2s ease; }
        .card-shine-light::before {
          content: ""; position: absolute; top: 0; left: 0; width: 35%; height: 100%; z-index: 5; pointer-events: none;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,.3), transparent);
          transform: translateX(-160%) skewX(-20deg);
        }
        .card-shine-light:hover::before { animation: shimmer 1.2s ease; }
      `}</style>

      {/* Decorative background layers */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 -left-32 w-[32rem] h-[32rem] rounded-full bg-[#A30D2D]/10 blur-3xl animate-float-slow" />
        <div className="absolute top-1/2 -right-40 w-[34rem] h-[34rem] rounded-full bg-[#C5A15B]/20 blur-3xl animate-float-slower" />
        <div className="absolute -bottom-40 left-1/3 w-[28rem] h-[28rem] rounded-full bg-[#720D27]/10 blur-3xl animate-float-slow" />
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(114,13,39,0.12) 1px, transparent 1px)",
            backgroundSize: "26px 26px",
            maskImage:
              "radial-gradient(ellipse at center, black 30%, transparent 80%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at center, black 30%, transparent 80%)",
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
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#F9EDEF] to-[#FBF3E3] text-[#A30D2D] text-xs font-bold uppercase tracking-[0.18em] px-4 py-1.5 rounded-full border border-[#C5A15B]/40 shadow-sm mb-4">
                <Sparkles className="w-3.5 h-3.5 text-[#C5A15B]" />
                Academic Leadership
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#242126] font-serif tracking-tight leading-[1.15]">
                <span className="animate-gradient-text bg-gradient-to-r from-[#720D27] via-[#A30D2D] to-[#C5A15B] bg-clip-text text-transparent">
                  Mentored by Distinguished Faculty &amp; Researchers
                </span>
              </h2>
              <div className="flex items-center gap-3 pt-4">
                <span className="h-1 w-16 rounded-full bg-gradient-to-r from-[#A30D2D] to-[#C5A15B]" />
                <span className="h-2.5 w-2.5 rotate-45 border border-[#C5A15B] bg-[#A30D2D] animate-spin-slow" />
                <span className="h-1 w-6 rounded-full bg-[#C5A15B]/60" />
              </div>
              <p className="mt-4 text-sm sm:text-base text-[#77727A] leading-relaxed pl-4 border-l-2 border-[#C5A15B]/60">
                Our academic faculties combine deep doctoral research with
                decades of teaching excellence and industrial consultancy.
              </p>
            </div>

            <Link
              href="/faculty"
              className="btn-shine group relative overflow-hidden inline-flex items-center gap-2 text-xs font-bold text-white bg-gradient-to-r from-[#A30D2D] via-[#8C0B26] to-[#720D27] px-6 py-3.5 rounded-xl shadow-lg shadow-[#A30D2D]/30 ring-1 ring-[#C5A15B]/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#A30D2D]/40 shrink-0"
            >
              <span className="relative z-10">View All Department Faculty</span>
              <ArrowRight className="relative z-10 w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
            </Link>
          </div>
        </Reveal>

        {/* Leadership Highlight Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mb-14">
          {/* Chairman Card */}
          <Reveal delay={0} className="h-full">
            <div className="group h-full rounded-[26px] p-[1.5px] bg-gradient-to-br from-[#C5A15B]/60 via-[#EBDDDF] to-[#C5A15B]/40 shadow-[0_14px_35px_-16px_rgba(50,25,25,0.3)] transition-all duration-500 hover:-translate-y-3 hover:from-[#C5A15B] hover:via-[#A30D2D] hover:to-[#C5A15B] hover:shadow-[0_40px_80px_-22px_rgba(163,13,45,0.5)]">
              <div className="card-shine relative h-full overflow-hidden rounded-[24px] bg-gradient-to-br from-white via-[#FFFEFC] to-[#FBF2E4] p-6 sm:p-7 flex flex-col justify-between">
                <div className="absolute top-0 left-0 h-1 w-0 bg-gradient-to-r from-[#A30D2D] via-[#C5A15B] to-[#720D27] transition-all duration-700 group-hover:w-full" />
                <div className="pointer-events-none absolute -top-14 -right-14 h-44 w-44 rounded-full bg-[#C5A15B]/15 blur-3xl transition-all duration-700 group-hover:scale-150 group-hover:bg-[#C5A15B]/30" />
                <Quote className="pointer-events-none absolute right-4 bottom-20 h-24 w-24 text-[#A30D2D]/[0.05] transition-all duration-700 group-hover:rotate-12 group-hover:scale-125 group-hover:text-[#C5A15B]/[0.15]" />

                <div className="relative space-y-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-extrabold uppercase tracking-[0.15em] bg-gradient-to-r from-[#F9EDEF] to-[#FBF3E3] text-[#A30D2D] px-3 py-1.5 rounded-full border border-[#C5A15B]/40 shadow-sm">
                      Institutional Leadership
                    </span>
                    <span className="text-xs font-extrabold text-[#C5A15B]">
                      Chairman
                    </span>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="animate-pulse-ring relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl border-2 border-[#C5A15B]/70 bg-white shadow-[0_4px_0_#3a0610,0_12px_22px_rgba(163,13,45,0.25)] transition-all duration-500 group-hover:-rotate-3 group-hover:scale-105">
                      <Image
                        src="/images/Sourabhsir.png"
                        alt="Mr. Saurabh Baderia"
                        width={112}
                        height={112}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <div>
                      <h3 className="font-serif text-lg font-black text-[#242126] transition-colors duration-300 group-hover:text-[#A30D2D]">
                        {collegeData.leadership.chairman.name}
                      </h3>
                      <span className="text-xs text-[#A30D2D] font-semibold block mt-0.5">
                        {collegeData.leadership.chairman.title}
                      </span>
                      <span className="text-[11px] text-gray-500 block">
                        {collegeData.leadership.chairman.qualification}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <span className="h-[3px] w-10 rounded-full bg-gradient-to-r from-[#A30D2D] to-[#C5A15B] transition-all duration-500 group-hover:w-20" />
                    <span className="h-[3px] w-2 rounded-full bg-[#C5A15B]/70" />
                  </div>

                  <p className="text-xs sm:text-[13px] text-[#77727A] italic leading-relaxed line-clamp-4 pl-3 border-l-2 border-[#C5A15B]/60">
                    &ldquo;{collegeData.leadership.chairman.message}&rdquo;
                  </p>
                </div>

                <div className="relative pt-4 mt-5 border-t border-[#C5A15B]/30">
                  <Link
                    href="/about/leadership"
                    className="group/link text-xs font-bold text-[#A30D2D] inline-flex items-center gap-1"
                  >
                    <span className="bg-gradient-to-r from-[#A30D2D] to-[#A30D2D] bg-[length:0%_1.5px] bg-left-bottom bg-no-repeat transition-all duration-300 group-hover/link:bg-[length:100%_1.5px] pb-0.5">
                      Read Leadership Message
                    </span>
                    <ArrowRight className="w-3 h-3 transition-transform duration-300 group-hover/link:translate-x-1.5" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Director Card */}
          <Reveal delay={130} className="h-full">
            <div className="group h-full rounded-[26px] p-[1.5px] bg-gradient-to-br from-[#C5A15B]/60 via-[#EBDDDF] to-[#C5A15B]/40 shadow-[0_14px_35px_-16px_rgba(50,25,25,0.3)] transition-all duration-500 hover:-translate-y-3 hover:from-[#C5A15B] hover:via-[#A30D2D] hover:to-[#C5A15B] hover:shadow-[0_40px_80px_-22px_rgba(163,13,45,0.5)]">
              <div className="card-shine relative h-full overflow-hidden rounded-[24px] bg-gradient-to-br from-white via-[#FFFEFC] to-[#FBF2E4] p-6 sm:p-7 flex flex-col justify-between">
                <div className="absolute top-0 left-0 h-1 w-0 bg-gradient-to-r from-[#A30D2D] via-[#C5A15B] to-[#720D27] transition-all duration-700 group-hover:w-full" />
                <div className="pointer-events-none absolute -top-14 -right-14 h-44 w-44 rounded-full bg-[#C5A15B]/15 blur-3xl transition-all duration-700 group-hover:scale-150 group-hover:bg-[#C5A15B]/30" />
                <Quote className="pointer-events-none absolute right-4 bottom-20 h-24 w-24 text-[#A30D2D]/[0.05] transition-all duration-700 group-hover:rotate-12 group-hover:scale-125 group-hover:text-[#C5A15B]/[0.15]" />

                <div className="relative space-y-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-extrabold uppercase tracking-[0.15em] bg-gradient-to-r from-[#F9EDEF] to-[#FBF3E3] text-[#A30D2D] px-3 py-1.5 rounded-full border border-[#C5A15B]/40 shadow-sm">
                      Principal &amp; Director
                    </span>
                    <span className="text-xs font-extrabold text-[#C5A15B]">
                      Head of Institution
                    </span>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="animate-pulse-ring relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl border-2 border-[#C5A15B]/70 bg-white shadow-[0_4px_0_#3a0610,0_12px_22px_rgba(163,13,45,0.25)] transition-all duration-500 group-hover:-rotate-3 group-hover:scale-105">
                      <Image
                        src="/images/director-sir.webp"
                        alt="Director"
                        width={112}
                        height={112}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="font-serif text-lg font-black text-[#242126] transition-colors duration-300 group-hover:text-[#A30D2D]">
                        {collegeData.leadership.director.name}
                      </h3>
                      <span className="text-xs text-[#A30D2D] font-semibold block mt-0.5">
                        {collegeData.leadership.director.title}
                      </span>
                      <span className="text-[11px] text-gray-500 block">
                        {collegeData.leadership.director.qualification}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <span className="h-[3px] w-10 rounded-full bg-gradient-to-r from-[#A30D2D] to-[#C5A15B] transition-all duration-500 group-hover:w-20" />
                    <span className="h-[3px] w-2 rounded-full bg-[#C5A15B]/70" />
                  </div>

                  <p className="text-xs sm:text-[13px] text-[#77727A] italic leading-relaxed line-clamp-4 pl-3 border-l-2 border-[#C5A15B]/60">
                    &ldquo;{collegeData.leadership.director.message}&rdquo;
                  </p>
                </div>

                <div className="relative pt-4 mt-5 border-t border-[#C5A15B]/30">
                  <Link
                    href="/about/leadership"
                    className="group/link text-xs font-bold text-[#A30D2D] inline-flex items-center gap-1"
                  >
                    <span className="bg-gradient-to-r from-[#A30D2D] to-[#A30D2D] bg-[length:0%_1.5px] bg-left-bottom bg-no-repeat transition-all duration-300 group-hover/link:bg-[length:100%_1.5px] pb-0.5">
                      Read Director&apos;s Address
                    </span>
                    <ArrowRight className="w-3 h-3 transition-transform duration-300 group-hover/link:translate-x-1.5" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Founder Tribute Card */}
          <Reveal delay={260} className="h-full md:col-span-2 lg:col-span-1">
            <div className="group h-full rounded-[26px] p-[2px] bg-gradient-to-br from-[#C5A15B] via-[#720D27] to-[#C5A15B] animate-gradient-border shadow-[0_35px_70px_-22px_rgba(114,13,39,0.6)] transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_45px_90px_-22px_rgba(163,13,45,0.7)]">
              <div className="card-shine-light relative h-full overflow-hidden rounded-[24px] bg-gradient-to-br from-[#720D27] via-[#8C0B26] to-[#A30D2D] text-white p-6 sm:p-7 flex flex-col justify-between">
                <div className="pointer-events-none absolute -top-16 -right-16 h-52 w-52 rounded-full bg-[#C5A15B]/25 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-20 -left-16 h-52 w-52 rounded-full bg-white/10 blur-3xl" />
                <div
                  className="pointer-events-none absolute inset-0 opacity-[0.07]"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 1px, transparent 14px)",
                  }}
                />
                <Quote className="pointer-events-none absolute right-4 top-14 h-20 w-20 text-[#C5A15B]/25 transition-transform duration-700 group-hover:rotate-12 group-hover:scale-110" />

                <div className="relative space-y-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-extrabold uppercase tracking-[0.15em] bg-gradient-to-r from-[#C5A15B] to-[#E6C984] text-[#242126] px-3 py-1.5 rounded-full shadow-md">
                      In Memoriam &amp; Tribute
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#C5A15B]/60 bg-white/10 backdrop-blur animate-pulse-ring">
                      <Award className="w-4 h-4 text-[#E6C984]" />
                    </span>
                  </div>

                  <div>
                    <h3 className="font-serif text-xl font-black text-white tracking-wide">
                      {collegeData.leadership.founderDirector.name}
                    </h3>
                    <span className="text-xs text-[#DFC285] font-semibold block mt-1">
                      {collegeData.leadership.founderDirector.title}
                    </span>
                    <div className="mt-3 flex items-center gap-1.5">
                      <span className="h-[3px] w-10 rounded-full bg-gradient-to-r from-[#C5A15B] to-[#E6C984] transition-all duration-500 group-hover:w-20" />
                      <span className="h-[3px] w-2 rounded-full bg-[#C5A15B]/70" />
                    </div>
                  </div>

                  <p className="text-xs sm:text-[13px] text-white/90 italic leading-relaxed font-serif first-letter:text-3xl first-letter:font-bold first-letter:text-[#E6C984] first-letter:mr-1 first-letter:float-left first-letter:leading-none">
                    &ldquo;{collegeData.leadership.founderDirector.message}
                    &rdquo;
                  </p>
                </div>

                <div className="relative pt-4 mt-5 border-t border-white/20">
                  <Link
                    href="/about"
                    className="group/link text-xs font-bold text-[#DFC285] hover:text-white inline-flex items-center gap-1 transition-colors"
                  >
                    <span className="bg-gradient-to-r from-[#E6C984] to-[#E6C984] bg-[length:0%_1.5px] bg-left-bottom bg-no-repeat transition-all duration-300 group-hover/link:bg-[length:100%_1.5px] pb-0.5">
                      Discover Founder&apos;s Legacy
                    </span>
                    <ArrowRight className="w-3 h-3 transition-transform duration-300 group-hover/link:translate-x-1.5" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Department Heads (HODs) Quick Bar */}
        <Reveal delay={150}>
          <div className="relative overflow-hidden rounded-[28px] p-[2px] bg-gradient-to-br from-[#C5A15B]/70 via-[#EBDDDF] to-[#C5A15B]/50 shadow-[0_25px_60px_-25px_rgba(163,13,45,0.35)]">
            <div className="relative overflow-hidden rounded-[26px] bg-gradient-to-br from-white via-[#FDF6F7] to-[#FAEBEE] p-6 sm:p-8">
              <div className="pointer-events-none absolute -top-16 -right-16 h-52 w-52 rounded-full bg-[#C5A15B]/20 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-20 -left-16 h-52 w-52 rounded-full bg-[#A30D2D]/10 blur-3xl" />
              <BookOpen className="pointer-events-none absolute right-6 top-4 h-24 w-24 text-[#C5A15B]/15" />

              <h4 className="relative flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.2em] text-[#A30D2D] mb-6 pb-4 border-b border-[#C5A15B]/30">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#A30D2D] to-[#65091D] border border-[#C5A15B]/60 shadow-md">
                  <UserCheck className="w-4 h-4 text-[#F8D990]" />
                </span>
                Respected Heads of Departments (HODs)
              </h4>

              <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {departmentsData.slice(0, 5).map((dept, dIdx) => (
                  <div
                    key={dept.id}
                    className="group card-shine relative overflow-hidden rounded-2xl border border-[#C5A15B]/30 bg-white/90 p-4 space-y-1.5 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-[#C5A15B] hover:bg-white hover:shadow-[0_22px_45px_-18px_rgba(163,13,45,0.4)]"
                    style={{ transitionDelay: `${dIdx * 30}ms` }}
                  >
                    <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-[#A30D2D] via-[#C5A15B] to-[#720D27]" />
                    <div className="pl-2 space-y-1.5">
                      <span className="inline-block text-[10px] font-extrabold text-[#A30D2D] uppercase tracking-wider bg-gradient-to-r from-[#F9EDEF] to-[#FBF3E3] px-2 py-0.5 rounded-full border border-[#C5A15B]/30">
                        {dept.shortName} Department
                      </span>
                      <div className="text-xs font-extrabold text-[#242126] leading-tight transition-colors duration-300 group-hover:text-[#A30D2D]">
                        {dept.hod.name}
                      </div>
                      <div className="h-[3px] w-6 rounded-full bg-gradient-to-r from-[#A30D2D] to-[#C5A15B] transition-all duration-500 group-hover:w-12" />
                      <div className="text-[10px] text-gray-500 line-clamp-1">
                        {dept.hod.experience}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Bottom gold accent line */}
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#C5A15B]/80 to-transparent" />
    </section>
  );
}
