"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Users,
  Sparkles,
  Search,
  Building2,
  GraduationCap,
  Award,
  HeartHandshake,
  X,
  Home,
  ChevronRight,
  CheckCircle2,
} from "lucide-react";
import { alumniData } from "@/lib/data/extraPagesData";

/* Decorative patterns matching the hero design system */
const gridPattern = {
  backgroundImage:
    "linear-gradient(rgba(197,161,91,0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(197,161,91,0.14) 1px, transparent 1px)",
  backgroundSize: "44px 44px",
  maskImage: "radial-gradient(ellipse at 70% 40%, black 25%, transparent 75%)",
  WebkitMaskImage:
    "radial-gradient(ellipse at 70% 40%, black 25%, transparent 75%)",
};

const outlineText = {
  WebkitTextStroke: "1.5px rgba(231,201,135,0.30)",
  color: "transparent",
};

/* ---------- Scroll reveal wrapper ---------- */
function Reveal({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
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

/* ---------- Section heading ---------- */
function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <div className="text-center max-w-2xl mx-auto">
      <p className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.25em] text-[#A30D2D]">
        <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#C5A15B]" />
        {eyebrow}
        <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#C5A15B]" />
      </p>
      <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-black tracking-tight bg-gradient-to-r from-[#12395B] via-[#1c527f] to-[#A30D2D] bg-clip-text text-transparent">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-sm sm:text-base text-[#77727A] leading-relaxed">
          {subtitle}
        </p>
      )}
      <div className="mx-auto mt-5 h-1 w-24 rounded-full bg-gradient-to-r from-[#A30D2D] via-[#E6C677] to-[#12395B]" />
    </div>
  );
}

export default function AlumniClient({ alumni = alumniData }) {
  const [branchFilter, setBranchFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [lightboxImg, setLightboxImg] = useState(null);

  const activeAlumni = alumni || alumniData;
  const prideList = activeAlumni.prideAlumni || [];
  const objectivesList = activeAlumni.objectives || [];
  const meetGalleryList = activeAlumni.meetGallery || [];
  const branches = [
    "All",
    ...Array.from(new Set(prideList.map((a) => a.branch).filter(Boolean))),
  ];

  const featuredWithPhotos = prideList.filter((a) => a.photo);

  const q = searchQuery.trim().toLowerCase();
  const filteredDirectory = prideList.filter((a) => {
    if (branchFilter !== "All" && a.branch !== branchFilter) return false;
    if (!q) return true;
    return (
      String(a.name || "").toLowerCase().includes(q) ||
      String(a.company || "").toLowerCase().includes(q) ||
      String(a.role || "").toLowerCase().includes(q) ||
      String(a.batch || "").toLowerCase().includes(q)
    );
  });

  // Close lightbox with Escape key
  useEffect(() => {
    if (!lightboxImg) return;
    const onKey = (e) => e.key === "Escape" && setLightboxImg(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxImg]);

  const initials = (name) =>
    String(name || "")
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((n) => n[0])
      .join("")
      .toUpperCase();

  const quickHighlights = [
    { value: String(prideList.length), label: "Pride Alumni" },
    { value: String(objectivesList.length), label: "Objectives" },
    { value: String(meetGalleryList.length), label: "Meet Photos" },
  ];

  return (
    <div className="bg-[#FFFCF7] text-[#242126] overflow-x-hidden">
      {/* Local keyframes */}
      <style>{`
        @keyframes heroFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-7px); }
        }
        @keyframes heroFloatReverse {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(6px); }
        }
        @keyframes heroSpin { to { transform: rotate(360deg); } }
        @keyframes heroSpinReverse { to { transform: rotate(-360deg); } }
        @keyframes heroSweep {
          0% { transform: translateX(-120%) skewX(-20deg); }
          60%, 100% { transform: translateX(320%) skewX(-20deg); }
        }
        @keyframes heroPulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(231,201,135,0.5); }
          50% { box-shadow: 0 0 0 12px rgba(231,201,135,0); }
        }
        @keyframes floaty { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-14px)} }
        @keyframes pulseGlow { 0%,100%{opacity:.35; transform:scale(1)} 50%{opacity:.6; transform:scale(1.12)} }
        @keyframes shimmer { 0%{background-position:-200% 0} 100%{background-position:200% 0} }
        @keyframes fadeUp { from{opacity:0; transform:translateY(24px)} to{opacity:1; transform:translateY(0)} }
        @keyframes zoomIn { from{opacity:0; transform:scale(.94)} to{opacity:1; transform:scale(1)} }

        .hero-float { animation: heroFloat 5s ease-in-out infinite; }
        .hero-float-rev { animation: heroFloatReverse 6s ease-in-out infinite; }
        .hero-spin { animation: heroSpin 65s linear infinite; }
        .hero-spin-rev { animation: heroSpinReverse 45s linear infinite; }
        .hero-sweep { animation: heroSweep 4.5s ease-in-out infinite; }
        .hero-pulse { animation: heroPulse 2.8s ease-out infinite; }
        .anim-floaty{animation:floaty 6s ease-in-out infinite}
        .anim-glow{animation:pulseGlow 7s ease-in-out infinite}
        .anim-fadeup{animation:fadeUp .9s ease-out both}
        .anim-zoom{animation:zoomIn .3s ease-out both}
        .shimmer-text{
          background-image:linear-gradient(90deg,#F7E3A8,#fff,#E6C677,#fff,#F7E3A8);
          background-size:200% auto;
          -webkit-background-clip:text; background-clip:text; color:transparent;
          animation:shimmer 6s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-float, .hero-float-rev, .hero-spin, .hero-spin-rev, .hero-sweep, .hero-pulse { animation: none; }
        }
      `}</style>

      {/* ================= SHOWSTOPPER COMPACT HERO ================= */}
      <header className="relative isolate overflow-hidden bg-[#1B0A10] text-white min-h-[355px] sm:min-h-[385px] lg:h-[385px] flex items-center py-8 lg:py-0">
        {/* Multi-layered luxury background */}
        <div className="absolute inset-0 -z-10" aria-hidden="true">
          <div className="absolute inset-0 bg-gradient-to-br from-[#2A0610] via-[#8C0B26] to-[#1B0A10]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(231,201,135,0.45),transparent_48%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_12%_95%,rgba(0,0,0,0.75),transparent_55%)]" />
          <div className="absolute inset-0" style={gridPattern} />

          {/* Diagonal champagne-gold light beams */}
          <div className="absolute -top-20 left-[36%] h-[155%] w-24 rotate-[20deg] bg-gradient-to-b from-[#E7C987]/28 via-[#E7C987]/5 to-transparent blur-xl" />
          <div className="absolute -top-20 left-[45%] h-[155%] w-7 rotate-[20deg] bg-gradient-to-b from-white/25 via-white/5 to-transparent blur-md" />
          <div className="absolute -top-20 right-[16%] h-[155%] w-16 rotate-[20deg] bg-gradient-to-b from-[#C5A15B]/20 via-transparent to-transparent blur-xl" />

          {/* Aurora glow blobs */}
          <div className="absolute -top-24 right-8 w-[380px] h-[380px] rounded-full bg-[#C5A15B]/25 blur-3xl" />
          <div className="absolute -bottom-32 -left-20 w-[340px] h-[340px] rounded-full bg-[#A30D2D]/55 blur-3xl" />

          {/* Dual counter-rotating gold celestial rings */}
          <svg
            className="hero-spin absolute -right-36 top-1/2 -translate-y-1/2 w-[540px] h-[540px] opacity-40 hidden md:block"
            viewBox="0 0 400 400"
            fill="none"
          >
            <circle cx="200" cy="200" r="195" stroke="#E7C987" strokeWidth="1" strokeDasharray="2 9" />
            <circle cx="200" cy="200" r="165" stroke="#C5A15B" strokeWidth="0.7" strokeDasharray="6 6" />
            <circle cx="395" cy="200" r="4" fill="#E7C987" />
            <circle cx="200" cy="5" r="3" fill="#fff" fillOpacity="0.85" />
          </svg>
          <svg
            className="hero-spin-rev absolute -right-20 top-1/2 -translate-y-1/2 w-[410px] h-[410px] opacity-30 hidden md:block"
            viewBox="0 0 400 400"
            fill="none"
          >
            <circle cx="200" cy="200" r="180" stroke="#E7C987" strokeWidth="0.9" strokeDasharray="1 8" />
            <circle cx="20" cy="200" r="3.5" fill="#C5A15B" />
          </svg>

          {/* Outlined architectural watermark */}
          <span
            className="absolute -bottom-6 left-4 sm:left-10 font-serif font-black leading-none select-none text-[82px] sm:text-[135px] lg:text-[175px] whitespace-nowrap"
            style={outlineText}
          >
            ALUMNI
          </span>
        </div>

        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-4">
              {/* Top Row: Breadcrumbs + Gold Sweep Badge */}
              <div className="flex flex-wrap items-center gap-2.5">
                <nav
                  aria-label="Breadcrumb"
                  className="inline-flex items-center gap-1.5 text-[11px] font-medium text-white/80 bg-white/10 backdrop-blur-md border border-white/15 rounded-full px-3.5 py-1.5"
                >
                  <Link href="/" className="flex items-center gap-1 hover:text-[#E7C987] transition-colors">
                    <Home className="w-3 h-3" /> Home
                  </Link>
                  <ChevronRight className="w-3 h-3 text-white/40" />
                  <Link href="/admissions" className="hover:text-[#E7C987] transition-colors">
                    Admissions
                  </Link>
                  <ChevronRight className="w-3 h-3 text-white/40" />
                  <span className="text-[#E7C987] font-semibold">Alumni</span>
                </nav>

                <span className="relative overflow-hidden inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#1B0A10] bg-gradient-to-r from-[#E7C987] via-[#C5A15B] to-[#E7C987] px-4 py-1.5 rounded-full shadow-lg shadow-[#C5A15B]/35">
                  <span className="hero-sweep absolute inset-y-0 left-0 w-10 bg-white/60 blur-sm" aria-hidden="true" />
                  <Sparkles className="relative w-3 h-3" />
                  <span className="relative">{activeAlumni.shortName}</span>
                </span>
              </div>

              {/* Title */}
              <h1 className="font-serif font-extrabold leading-[1.06] tracking-tight text-2xl sm:text-4xl lg:text-[2.85rem]">
                <span className="bg-gradient-to-b from-white via-white to-[#F3DDE2] bg-clip-text text-transparent">
                  {activeAlumni.associationName}
                </span>
              </h1>

              {/* Gold divider */}
              <div className="flex items-center gap-2" aria-hidden="true">
                <span className="h-[3px] w-24 rounded-full bg-gradient-to-r from-[#E7C987] to-[#C5A15B]" />
                <span className="h-[3px] w-5 rounded-full bg-[#C5A15B]/70" />
                <span className="h-[3px] w-1.5 rounded-full bg-[#C5A15B]/40" />
              </div>

              {/* Subtitle */}
              <p className="max-w-xl text-xs sm:text-sm leading-relaxed text-white/85 border-l-2 border-[#E7C987]/75 pl-4 line-clamp-2">
                {activeAlumni.overview}
              </p>
            </div>

            {/* Right: Floating Glassmorphic Knowledge Hub Card */}
            <div className="lg:col-span-5 hidden lg:block" aria-hidden="true">
              <div className="relative ml-auto w-[340px]">
                {/* Floating top-right mini pill */}
                <div className="hero-float-rev absolute -top-4 -right-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#E7C987] to-[#C5A15B] text-[#1B0A10] px-3 py-1 text-[10px] font-extrabold shadow-lg shadow-black/40">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>Official Network</span>
                </div>

                {/* Main Glassmorphic Card */}
                <div className="hero-float rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 p-4 shadow-2xl shadow-black/45 space-y-3.5">
                  <div className="flex items-center gap-3 border-b border-white/15 pb-3">
                    <span className="hero-pulse w-10 h-10 rounded-xl bg-gradient-to-br from-[#E7C987] to-[#B8903F] text-[#2A0610] flex items-center justify-center shadow-md shrink-0">
                      <Users className="w-5 h-5" />
                    </span>
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-[#E7C987] font-bold">
                        Alumni Association
                      </p>
                      <p className="text-xs font-serif font-bold text-white">
                        Globalians Worldwide
                      </p>
                    </div>
                  </div>

                  {/* Quick Highlight Chips */}
                  <div className="grid grid-cols-3 gap-2">
                    {quickHighlights.map((item, i) => (
                      <div
                        key={i}
                        className="rounded-xl bg-black/30 border border-white/10 px-2.5 py-2 text-center"
                      >
                        <p className="text-[11px] font-extrabold font-serif text-[#E7C987] leading-tight">
                          {item.value}
                        </p>
                        <p className="text-[9px] text-white/75 mt-0.5 font-medium">
                          {item.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Slanted bottom edge + glowing gold hairline */}
        <div className="absolute bottom-0 inset-x-0" aria-hidden="true">
          <div className="h-[2.5px] bg-gradient-to-r from-transparent via-[#E7C987] to-transparent" />
          <svg viewBox="0 0 1440 50" preserveAspectRatio="none" className="block w-full h-8 sm:h-11 text-[#FFFCF7]">
            <path fill="currentColor" d="M0,50 L0,30 L1440,0 L1440,50 Z" />
          </svg>
        </div>
      </header>

      {/* ================= AIM & OBJECTIVES ================= */}
      <section className="relative py-16 lg:py-24 border-b border-[#C5A15B]/20 overflow-hidden">
        <div className="pointer-events-none absolute -top-20 -right-20 h-72 w-72 rounded-full bg-[#E6C677]/20 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 -left-20 h-72 w-72 rounded-full bg-[#A30D2D]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <Reveal className="lg:col-span-5 space-y-5">
              <span className="inline-block rounded-full bg-[#F9EDEF] px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.2em] text-[#A30D2D]">
                About GEMAA / BGEMAA
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-black text-[#12395B] leading-tight">
                Connecting Globalians Worldwide
              </h2>
              <div className="h-1 w-20 rounded-full bg-gradient-to-r from-[#A30D2D] to-[#E6C677]" />
              <p className="text-sm leading-relaxed text-[#77727A]">
                {activeAlumni.meetInfo}
              </p>

              <div className="relative overflow-hidden rounded-3xl border border-[#C5A15B]/50 bg-gradient-to-br from-[#F9EDEF] via-white to-[#FFF6DD] p-6 space-y-3 shadow-lg">
                <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-[#E6C677]/30 blur-2xl" />
                <p className="relative text-xs font-extrabold uppercase tracking-wider text-[#A30D2D] flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#A30D2D] text-white shadow-md">
                    <HeartHandshake className="h-4 w-4" />
                  </span>
                  Association Aim
                </p>
                <p className="relative text-sm leading-relaxed text-[#242126]">
                  {activeAlumni.aim}
                </p>
              </div>
            </Reveal>

            <Reveal delay={150} className="lg:col-span-7">
              <div className="rounded-3xl border border-[#C5A15B]/35 bg-white/80 p-6 sm:p-9 shadow-xl backdrop-blur-sm">
                <h3 className="font-serif text-2xl font-black text-[#12395B] mb-6 flex items-center gap-3">
                  <span className="h-8 w-1.5 rounded-full bg-gradient-to-b from-[#A30D2D] to-[#E6C677]" />
                  Core Objectives of GEMAA
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {objectivesList.map((obj, idx) => (
                    <div
                      key={idx}
                      className="group flex items-start gap-3.5 rounded-2xl border border-transparent bg-[#FAF8F8] p-4 text-xs sm:text-[13px] leading-relaxed transition-all duration-300 hover:-translate-y-1 hover:border-[#C5A15B]/60 hover:bg-white hover:shadow-lg"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#A30D2D] to-[#720D27] text-xs font-bold text-white shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                        {idx + 1}
                      </span>
                      <span className="text-[#242126]">{obj}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================= PRIDE ALUMNI ================= */}
      <section
        id="pride-alumni"
        className="relative py-16 lg:py-24 bg-gradient-to-b from-[#FAF8F8] via-[#F6F1F2] to-[#FAF8F8] border-b border-[#C5A15B]/20 scroll-mt-4"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          <Reveal>
            <SectionHeading
              eyebrow="Global Jewels"
              title="Featured Pride Alumni"
              subtitle="Graduates excelling across global technology corporations, consulting leaders, and creative industries."
            />
          </Reveal>

          {/* Featured cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {featuredWithPhotos.map((alum, i) => (
              <Reveal key={alum.name} delay={(i % 4) * 100}>
                <div className="group relative h-full overflow-hidden rounded-3xl border border-[#C5A15B]/35 bg-white shadow-md transition-all duration-500 hover:-translate-y-2 hover:border-[#C5A15B] hover:shadow-[0_25px_60px_-15px_rgba(163,13,45,0.35)] flex flex-col">
                  <div className="relative h-72 w-full overflow-hidden bg-slate-100">
                    <Image
                      src={alum.photo}
                      alt={`${alum.name} — ${alum.company}`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#2A050F]/80 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95" />
                    <span className="absolute top-3 left-3 rounded-full border border-[#E6C677]/40 bg-[#2A050F]/85 px-3 py-1 text-[10px] font-bold text-[#F7E3A8] backdrop-blur-md">
                      {alum.branch} • {alum.batch}
                    </span>
                    <div className="absolute bottom-3 left-4 right-4 translate-y-2 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                      <p className="text-xs font-bold text-[#F7E3A8] flex items-center gap-1.5">
                        <Building2 className="h-3.5 w-3.5" />
                        {alum.company}
                      </p>
                    </div>
                  </div>

                  <div className="relative p-5 space-y-2 flex-1 flex flex-col justify-between">
                    <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#A30D2D] via-[#E6C677] to-[#12395B] scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100" />
                    <div>
                      <h3 className="font-serif text-xl font-black text-[#242126] group-hover:text-[#A30D2D] transition-colors">
                        {alum.name}
                      </h3>
                      <p className="text-xs font-bold text-[#A30D2D]">
                        {alum.company}
                      </p>
                      <p className="mt-1 text-xs text-[#77727A] leading-relaxed">
                        {alum.role}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-gray-100 flex items-center gap-1.5 text-[11px] font-bold text-[#8C6A22]">
                      <Award className="h-4 w-4 text-[#C5A15B]" />
                      BGIEM Pride Alumni
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Searchable directory */}
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] border border-[#C5A15B]/40 bg-white p-6 sm:p-10 shadow-xl space-y-8">
              <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#E6C677]/20 blur-3xl" />

              <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-black text-[#12395B]">
                    Pride Alumni of CSE &amp; IT Directory
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#77727A]">
                    All {prideList.length} verified alumni profiles
                    featured on Global Engineering College&apos;s GEMAA portal.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex items-center gap-2 rounded-2xl border-2 border-gray-200 bg-[#FAF8F8] px-4 py-2.5 text-xs transition-all focus-within:border-[#A30D2D] focus-within:bg-white focus-within:shadow-[0_0_0_4px_rgba(163,13,45,0.1)]">
                    <Search className="h-4 w-4 text-[#A30D2D]" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search alumni, company..."
                      className="bg-transparent outline-none w-40 sm:w-56 placeholder:text-gray-400"
                    />
                  </div>
                  <div className="flex flex-wrap gap-2 rounded-2xl bg-[#FAF8F8] p-1.5 border border-gray-200">
                    {branches.map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => setBranchFilter(b)}
                        className={`rounded-xl px-4 py-2 text-xs font-bold cursor-pointer transition-all duration-300 ${
                          branchFilter === b
                            ? "bg-gradient-to-r from-[#A30D2D] to-[#720D27] text-white shadow-lg scale-105"
                            : "text-gray-700 hover:bg-white hover:shadow"
                        }`}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredDirectory.map((alum) => (
                  <div
                    key={`${alum.name}-${alum.batch}`}
                    className="group relative overflow-hidden rounded-2xl border border-gray-100 bg-gradient-to-br from-[#FAF8F8] to-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#C5A15B] hover:shadow-lg"
                  >
                    <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-[#A30D2D] to-[#E6C677] scale-y-0 origin-top transition-transform duration-300 group-hover:scale-y-100" />
                    <div className="flex items-start gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#12395B] to-[#1c527f] text-sm font-black text-[#F7E3A8] shadow-md">
                        {initials(alum.name)}
                      </div>
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <h4 className="text-sm font-bold text-[#242126] truncate">
                            {alum.name}
                          </h4>
                          <span className="rounded-full bg-[#F9EDEF] px-2.5 py-0.5 text-[10px] font-bold text-[#A30D2D]">
                            {alum.branch}
                          </span>
                        </div>
                        <p className="text-xs font-semibold text-[#12395B] flex items-center gap-1.5">
                          <Building2 className="h-3.5 w-3.5 text-[#C5A15B] shrink-0" />
                          <span className="truncate">{alum.company}</span>
                        </p>
                        <p className="text-xs text-[#77727A]">{alum.role}</p>
                        <p className="text-[11px] text-gray-500 flex items-center gap-1">
                          <GraduationCap className="h-3 w-3" />
                          Batch {alum.batch}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {filteredDirectory.length === 0 && (
                <p className="relative text-center text-sm text-[#77727A] py-8">
                  No alumni found.
                </p>
              )}
            </div>
          </Reveal>

          {/* Mechanical showcase */}
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] border border-[#C5A15B]/40 bg-gradient-to-br from-white via-[#FFF9EC] to-white p-6 sm:p-10 shadow-xl space-y-7">
              <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#A30D2D]/10 blur-3xl" />
              <h3 className="relative font-serif text-2xl sm:text-3xl font-black text-center bg-gradient-to-r from-[#12395B] to-[#A30D2D] bg-clip-text text-transparent">
                Mechanical Engineering Pride Alumni
              </h3>
              <div className="relative mx-auto max-w-2xl">
                <div className="absolute -inset-2 rounded-3xl bg-gradient-to-br from-[#F7E3A8] via-[#C5A15B] to-[#A30D2D] opacity-40 blur-lg" />
                <div className="relative overflow-hidden rounded-2xl border-2 border-[#C5A15B]/50 bg-white shadow-2xl">
                  <Image
                    src={activeAlumni.mechanicalShowcase}
                    alt="Mechanical Engineering Pride Alumni"
                    width={900}
                    height={600}
                    className="w-full h-auto object-contain transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= GALLERY ================= */}
      <section className="relative py-16 lg:py-24 overflow-hidden">
        <div className="pointer-events-none absolute top-1/3 -right-24 h-80 w-80 rounded-full bg-[#E6C677]/20 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <Reveal>
            <SectionHeading
              eyebrow="Alumni Meet Memories"
              title="GEMAA Reunion &amp; Events Gallery"
            />
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {meetGalleryList.map((item, idx) => (
              <Reveal key={idx} delay={(idx % 4) * 90}>
                <button
                  type="button"
                  onClick={() => setLightboxImg(item)}
                  className="group relative block h-64 w-full overflow-hidden rounded-3xl border-2 border-[#C5A15B]/30 text-left cursor-pointer shadow-md transition-all duration-500 hover:-translate-y-2 hover:rotate-[0.6deg] hover:border-[#C5A15B] hover:shadow-[0_25px_50px_-12px_rgba(163,13,45,0.4)]"
                >
                  <Image
                    src={item.src}
                    alt={item.caption}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2A050F]/90 via-black/10 to-transparent transition-opacity duration-500" />
                  <div className="absolute inset-0 bg-[#A30D2D]/0 transition-colors duration-500 group-hover:bg-[#A30D2D]/10" />
                  <span className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white opacity-0 backdrop-blur-md transition-all duration-500 group-hover:opacity-100 group-hover:scale-110">
                    <Sparkles className="h-4 w-4" />
                  </span>
                  <p className="absolute bottom-4 left-4 right-4 text-xs sm:text-sm font-bold text-white drop-shadow">
                    {item.caption}
                  </p>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= LIGHTBOX ================= */}
      {lightboxImg && (
        <div
          className="fixed inset-0 z-[9999]  flex items-center justify-center bg-[#12020a]/90 p-4 backdrop-blur-md"
          onClick={() => setLightboxImg(null)}
        >
          <div
            className="anim-zoom relative max-w-3xl w-full overflow-hidden rounded-3xl border-2 border-[#E6C677]/60 bg-white shadow-[0_30px_100px_-20px_rgba(230,198,119,0.5)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxImg(null)}
              aria-label="Close lightbox"
              className="absolute right-3 top-3 z-10 rounded-full border border-white/30 bg-black/60 p-2.5 text-white transition-all duration-300 hover:rotate-90 hover:bg-[#A30D2D] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="relative h-[420px] sm:h-[540px] w-full bg-black">
              <Image
                src={lightboxImg.src}
                alt={lightboxImg.caption}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>
            <div className="bg-gradient-to-r from-[#2A050F] via-[#720D27] to-[#2A050F] p-4">
              <p className="text-sm font-bold text-[#F7E3A8]">
                {lightboxImg.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}