"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  Send, CheckCircle2, Phone, Mail, 
  MapPin, Sparkles, ShieldCheck, Home, 
  ChevronRight, GraduationCap, FileCheck2, Clock, Award
} from "lucide-react";
import { useSiteData } from "@/components/providers/SiteDataProvider";

/* Decorative patterns (pure CSS matching your design system) */
const gridPattern = {
  backgroundImage:
    "linear-gradient(rgba(197,161,91,0.13) 1px, transparent 1px), linear-gradient(90deg, rgba(197,161,91,0.13) 1px, transparent 1px)",
  backgroundSize: "48px 48px",
  maskImage: "radial-gradient(ellipse at 70% 40%, black 20%, transparent 70%)",
  WebkitMaskImage: "radial-gradient(ellipse at 70% 40%, black 20%, transparent 70%)"
};

const dotPattern = {
  backgroundImage: "radial-gradient(rgba(163,13,45,0.10) 1px, transparent 1px)",
  backgroundSize: "22px 22px"
};

const smallGrid = {
  backgroundImage:
    "linear-gradient(rgba(197,161,91,0.10) 1px, transparent 1px), linear-gradient(90deg, rgba(197,161,91,0.10) 1px, transparent 1px)",
  backgroundSize: "34px 34px"
};

const outlineText = {
  WebkitTextStroke: "1.5px rgba(231,201,135,0.30)",
  color: "transparent"
};

export default function ApplyPage() {
  const { collegeData } = useSiteData();
  const [formData, setFormData] = useState({
    fullName: "",
    fatherName: "",
    phone: "",
    email: "",
    qualifyingExam: "Class 12th (PCM)",
    percentage: "",
    jeeScore: "",
    category: "General (UR)",
    preferredBranch: "B.Tech Computer Science & Engineering",
    city: "",
    state: "Madhya Pradesh",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [refId, setRefId] = useState("");

  
const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);

  try {
    const response = await fetch("/api/admissions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || "Application submission failed.");
    }

    setRefId(result.applicationNo);
    setSubmitted(true);

  } catch (error) {
    console.error("Admission submission error:", error);
    alert(error.message || "Something went wrong. Please try again.");
  } finally {
    setLoading(false);
  }
};


  const heroBadges = [
    { icon: Award, label: "DTE Code: 0188" },
    { icon: Clock, label: "24h Callback" },
    { icon: FileCheck2, label: "Free Guidance" }
  ];

  return (
    <>
      {/* Hero animations (respect reduced motion) */}
      <style>{`
        @keyframes heroFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-7px); }
        }
        @keyframes heroSpin { to { transform: rotate(360deg); } }
        @keyframes heroSweep {
          0% { transform: translateX(-120%) skewX(-20deg); }
          60%, 100% { transform: translateX(320%) skewX(-20deg); }
        }
        .hero-float { animation: heroFloat 5s ease-in-out infinite; }
        .hero-spin { animation: heroSpin 70s linear infinite; }
        .hero-sweep { animation: heroSweep 4.5s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .hero-float, .hero-spin, .hero-sweep { animation: none; }
        }
      `}</style>

      {/* ================= COMPACT & FIXED-HEIGHT PREMIUM HERO ================= */}
      <header className="relative isolate overflow-hidden bg-[#1B0A10] text-white min-h-[350px] sm:min-h-[380px] lg:h-[380px] flex items-center py-8 lg:py-0">
        {/* Layered background */}
        <div className="absolute inset-0 -z-10" aria-hidden="true">
          <div className="absolute inset-0 bg-gradient-to-br from-[#2A0610] via-[#8C0B26] to-[#2A0610]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(197,161,91,0.40),transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_10%_100%,rgba(0,0,0,0.65),transparent_55%)]" />
          <div className="absolute inset-0" style={gridPattern} />

          {/* Diagonal gold light beams */}
          <div className="absolute -top-20 left-[42%] h-[150%] w-20 rotate-[18deg] bg-gradient-to-b from-[#E7C987]/25 via-[#E7C987]/5 to-transparent blur-xl" />
          <div className="absolute -top-20 left-[50%] h-[150%] w-8 rotate-[18deg] bg-gradient-to-b from-white/15 via-white/5 to-transparent blur-lg" />

          {/* Aurora blobs */}
          <div className="absolute -top-24 right-8 w-[360px] h-[360px] rounded-full bg-[#C5A15B]/25 blur-3xl" />
          <div className="absolute -bottom-32 -left-20 w-[340px] h-[340px] rounded-full bg-[#A30D2D]/50 blur-3xl" />

          {/* Rotating gold orbit */}
          <svg
            className="hero-spin absolute -right-40 top-1/2 -translate-y-1/2 w-[520px] h-[520px] opacity-35 hidden md:block"
            viewBox="0 0 400 400"
            fill="none"
          >
            <circle cx="200" cy="200" r="195" stroke="#E7C987" strokeWidth="1" strokeDasharray="2 10" />
            <circle cx="200" cy="200" r="150" stroke="#C5A15B" strokeWidth="0.8" strokeDasharray="1 7" />
            <circle cx="395" cy="200" r="4" fill="#E7C987" />
          </svg>

          {/* Outlined year watermark */}
          <span
            className="absolute -bottom-6 left-4 sm:left-10 font-serif font-black leading-none select-none text-[85px] sm:text-[140px] lg:text-[175px] whitespace-nowrap"
            style={outlineText}
          >
            APPLY 2026
          </span>
        </div>

        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left content */}
            <div className="lg:col-span-8 space-y-4">
              {/* Top Row: Breadcrumbs + Gold Sweep Pill */}
              <div className="flex flex-wrap items-center gap-3">
                <nav
                  aria-label="Breadcrumb"
                  className="inline-flex items-center gap-1.5 text-[11px] font-medium text-white/75 bg-white/10 backdrop-blur-md border border-white/15 rounded-full px-3.5 py-1.5"
                >
                  <Link href="/" className="flex items-center gap-1 hover:text-[#E7C987] transition-colors">
                    <Home className="w-3 h-3" /> Home
                  </Link>
                  <ChevronRight className="w-3 h-3 text-white/40" />
                  <Link href="/admissions" className="hover:text-[#E7C987] transition-colors">
                    Admissions
                  </Link>
                  <ChevronRight className="w-3 h-3 text-white/40" />
                  <span className="text-[#E7C987] font-semibold">Apply Online</span>
                </nav>

                <span className="relative overflow-hidden inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#1B0A10] bg-gradient-to-r from-[#E7C987] via-[#C5A15B] to-[#E7C987] px-4 py-1.5 rounded-full shadow-lg shadow-[#C5A15B]/30">
                  <span className="hero-sweep absolute inset-y-0 left-0 w-10 bg-white/60 blur-sm" aria-hidden="true" />
                  <Sparkles className="relative w-3 h-3" />
                  <span className="relative">Admissions 2026-27</span>
                </span>
              </div>

              {/* Title */}
              <h1 className="font-serif font-extrabold leading-[1.08] tracking-tight text-2xl sm:text-4xl lg:text-[2.75rem]">
                <span className="bg-gradient-to-b from-white via-white to-[#F3DDE2] bg-clip-text text-transparent">
                  Online Admission & Counseling Form
                </span>
              </h1>

              {/* Gold divider */}
              <div className="flex items-center gap-2" aria-hidden="true">
                <span className="h-[3px] w-20 rounded-full bg-gradient-to-r from-[#E7C987] to-[#C5A15B]" />
                <span className="h-[3px] w-4 rounded-full bg-[#C5A15B]/70" />
                <span className="h-[3px] w-1.5 rounded-full bg-[#C5A15B]/40" />
              </div>

              {/* Compact Subtitle */}
              <p className="max-w-2xl text-xs sm:text-sm leading-relaxed text-white/85 border-l-2 border-[#E7C987]/70 pl-4 line-clamp-2">
                Submit your details to reserve your counseling slot, verify eligibility, and receive priority branch preference guidance from our admission officers.
              </p>
            </div>

            {/* Right: Compact Glassmorphic Status Card */}
            <div className="lg:col-span-4 hidden lg:block" aria-hidden="true">
              <div className="hero-float relative ml-auto w-[300px] rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 p-4 shadow-2xl shadow-black/40 space-y-3">
                <div className="flex items-center justify-between border-b border-white/15 pb-2.5">
                  <div className="flex items-center gap-2.5">
                    <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#E7C987] to-[#B8903F] text-[#2A0610] flex items-center justify-center shadow-md">
                      <GraduationCap className="w-5 h-5" />
                    </span>
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-[#E7C987] font-bold">
                        Official Desk
                      </p>
                      <p className="text-xs font-serif font-bold text-white">
                        Priority Slot Booking
                      </p>
                    </div>
                  </div>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                </div>

                <div className="grid grid-cols-3 gap-2 pt-0.5">
                  {heroBadges.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={idx}
                        className="rounded-xl bg-black/25 border border-white/10 p-2 text-center space-y-1"
                      >
                        <Icon className="w-3.5 h-3.5 text-[#E7C987] mx-auto" />
                        <p className="text-[9px] font-semibold text-white/85 leading-tight">
                          {item.label}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Slanted bottom edge + gold hairline */}
        <div className="absolute bottom-0 inset-x-0" aria-hidden="true">
          <div className="h-[2.5px] bg-gradient-to-r from-transparent via-[#E7C987] to-transparent" />
          <svg viewBox="0 0 1440 50" preserveAspectRatio="none" className="block w-full h-8 sm:h-11 text-white">
            <path fill="currentColor" d="M0,50 L0,30 L1440,0 L1440,50 Z" />
          </svg>
        </div>
      </header>

      {/* ================= FORM CONTENT SECTION ================= */}
      <section className="relative overflow-hidden py-16 sm:py-20 bg-gradient-to-b from-white via-[#FDFBFB] to-white border-b border-gray-200">
        {/* Background decoration matching AdmissionsPage */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute inset-x-0 top-0 h-[440px] opacity-70" style={dotPattern} />
          <div className="absolute -top-32 -left-32 w-[400px] h-[400px] rounded-full bg-[#A30D2D]/10 blur-3xl" />
          <div className="absolute top-1/3 -right-40 w-[440px] h-[440px] rounded-full bg-[#C5A15B]/15 blur-3xl" />
          <GraduationCap
            className="absolute top-28 right-8 w-56 h-56 text-[#A30D2D]/[0.04] -rotate-12 hidden lg:block"
            strokeWidth={1}
          />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {submitted ? (
            /* ================= SUCCESS CONFIRMATION CARD ================= */
            <div className="relative overflow-hidden rounded-[32px] border border-[#C5A15B]/50 bg-gradient-to-br from-[#FAF8F8] via-white to-[#F9EDEF] p-8 sm:p-12 text-center space-y-5 shadow-2xl shadow-[#A30D2D]/10">
              <div className="pointer-events-none absolute inset-0 opacity-50" style={smallGrid} aria-hidden="true" />
              <span className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#A30D2D] via-[#E7C987] to-[#A30D2D]" />

              <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-[#A30D2D] to-[#6E081E] text-[#E7C987] flex items-center justify-center mx-auto shadow-lg shadow-[#A30D2D]/30 ring-4 ring-white">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="relative space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#A30D2D] block">
                  Registration Confirmed
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-[#242126] font-serif">
                  Admission Application Received!
                </h2>
              </div>

              <div className="relative inline-flex items-center gap-2 bg-gradient-to-r from-[#2A0610] to-[#8C0B26] text-[#E7C987] border border-[#C5A15B]/40 px-5 py-2 rounded-full text-xs font-mono font-bold shadow-md">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Application Ref: {refId || "BGIEM-2026-849102"}</span>
              </div>

              <p className="relative text-xs sm:text-sm text-[#77727A] leading-[1.8] max-w-lg mx-auto">
                Dear <strong className="text-[#242126]">{formData.fullName}</strong>, thank you for choosing Baderia Global Engineering College. Your preference for <strong className="text-[#A30D2D]">{formData.preferredBranch}</strong> has been logged. Our Senior Counselor will call you at <strong className="text-[#242126]">{formData.phone}</strong> with counseling and choice-filling guidelines.
              </p>

              <div className="relative pt-5 border-t border-[#C5A15B]/25 flex flex-wrap items-center justify-center gap-3.5">
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      fullName: "",
                      fatherName: "",
                      phone: "",
                      email: "",
                      qualifyingExam: "Class 12th (PCM)",
                      percentage: "",
                      jeeScore: "",
                      category: "General (UR)",
                      preferredBranch: "B.Tech Computer Science & Engineering",
                      city: "",
                      state: "Madhya Pradesh",
                      message: ""
                    });
                  }}
                  className="bg-gradient-to-r from-[#E7C987] to-[#C5A15B] hover:from-[#F0D699] hover:to-[#D1AE68] text-[#2A0610] text-xs font-extrabold py-3.5 px-6 rounded-xl shadow-lg shadow-[#C5A15B]/30 transition-all hover:-translate-y-0.5 cursor-pointer"
                >
                  Submit Another Application
                </button>
                <Link
                  href="/"
                  className="bg-white border border-gray-300 hover:border-[#A30D2D]/50 text-[#242126] hover:text-[#A30D2D] text-xs font-bold py-3.5 px-6 rounded-xl transition-all"
                >
                  Return to Homepage
                </Link>
              </div>
            </div>
          ) : (
            /* ================= APPLICATION FORM CARD ================= */
            <div className="relative overflow-hidden rounded-[32px] border border-[#C5A15B]/40 bg-gradient-to-br from-[#FAF8F8] via-white to-[#F9EDEF]/60 p-7 sm:p-10 shadow-xl shadow-[#A30D2D]/5 space-y-8">
              <div className="pointer-events-none absolute inset-0 opacity-45" style={smallGrid} aria-hidden="true" />
              <span className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#A30D2D] via-[#C5A15B] to-[#A30D2D]" />

              {/* Form Header */}
              <div className="relative border-b border-[#C5A15B]/30 pb-5">
                <div className="flex items-center justify-between gap-4 flex-wrap">
                  <div className="flex items-center gap-3.5">
                    <span className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#A30D2D] to-[#6E081E] text-[#E7C987] flex items-center justify-center shadow-md shadow-[#A30D2D]/25 shrink-0">
                      <FileCheck2 className="w-5 h-5" />
                    </span>
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#A30D2D] block">
                        Direct Application Portal
                      </span>
                      <h2 className="text-xl sm:text-2xl font-extrabold text-[#242126] font-serif mt-0.5">
                        Candidate Admission Details
                      </h2>
                    </div>
                  </div>
                  <span className="text-[11px] bg-gradient-to-r from-[#E7C987]/30 to-[#C5A15B]/30 text-[#2A0610] font-bold px-3.5 py-1.5 rounded-full border border-[#C5A15B]/50">
                    Session 2026-27
                  </span>
                </div>
                <p className="text-xs text-[#77727A] mt-3">
                  Fields marked with (<span className="text-[#A30D2D] font-bold">*</span>) are mandatory for DTE online verification.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="relative space-y-7 text-xs">
                {/* 1. Personal Information */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2.5 pb-2 border-b border-[#C5A15B]/25">
                    <span className="w-6 h-6 rounded-lg bg-[#A30D2D] text-white font-serif font-bold text-[11px] flex items-center justify-center">
                      01
                    </span>
                    <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-[#242126]">
                      Personal Details
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold text-[#242126] mb-1.5">
                        Candidate Full Name <span className="text-[#A30D2D]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder="As in 10th / 12th marksheet"
                        className="w-full px-3.5 py-3 rounded-xl border border-gray-300/90 focus:outline-none focus:border-[#A30D2D] focus:ring-2 focus:ring-[#A30D2D]/15 bg-white text-xs transition-all"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-[#242126] mb-1.5">
                        Father's / Guardian's Name <span className="text-[#A30D2D]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.fatherName}
                        onChange={(e) => setFormData({ ...formData, fatherName: e.target.value })}
                        placeholder="Father or Guardian full name"
                        className="w-full px-3.5 py-3 rounded-xl border border-gray-300/90 focus:outline-none focus:border-[#A30D2D] focus:ring-2 focus:ring-[#A30D2D]/15 bg-white text-xs transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block font-bold text-[#242126] mb-1.5">
                        Mobile Phone Number <span className="text-[#A30D2D]">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full px-3.5 py-3 rounded-xl border border-gray-300/90 focus:outline-none focus:border-[#A30D2D] focus:ring-2 focus:ring-[#A30D2D]/15 bg-white text-xs transition-all"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-[#242126] mb-1.5">
                        Email Address <span className="text-[#A30D2D]">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="candidate@email.com"
                        className="w-full px-3.5 py-3 rounded-xl border border-gray-300/90 focus:outline-none focus:border-[#A30D2D] focus:ring-2 focus:ring-[#A30D2D]/15 bg-white text-xs transition-all"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-[#242126] mb-1.5">
                        Social Category <span className="text-[#A30D2D]">*</span>
                      </label>
                      <select
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        className="w-full px-3.5 py-3 rounded-xl border border-gray-300/90 focus:outline-none focus:border-[#A30D2D] focus:ring-2 focus:ring-[#A30D2D]/15 bg-white text-xs transition-all"
                      >
                        <option>General (UR)</option>
                        <option>OBC (Non-Creamy Layer)</option>
                        <option>Scheduled Caste (SC)</option>
                        <option>Scheduled Tribe (ST)</option>
                        <option>EWS (Economically Weaker Section)</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* 2. Academic Qualifications */}
                <div className="space-y-4 pt-1">
                  <div className="flex items-center gap-2.5 pb-2 border-b border-[#C5A15B]/25">
                    <span className="w-6 h-6 rounded-lg bg-[#A30D2D] text-white font-serif font-bold text-[11px] flex items-center justify-center">
                      02
                    </span>
                    <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-[#242126]">
                      Academic Background & Exam Scores
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block font-bold text-[#242126] mb-1.5">
                        Qualifying Examination <span className="text-[#A30D2D]">*</span>
                      </label>
                      <select
                        value={formData.qualifyingExam}
                        onChange={(e) => setFormData({ ...formData, qualifyingExam: e.target.value })}
                        className="w-full px-3.5 py-3 rounded-xl border border-gray-300/90 focus:outline-none focus:border-[#A30D2D] focus:ring-2 focus:ring-[#A30D2D]/15 bg-white text-xs transition-all"
                      >
                        <option>Class 12th (PCM)</option>
                        <option>Engineering Diploma (Polytechnic)</option>
                        <option>Graduation (For MBA / M.Tech)</option>
                        <option>Class 10th (For Diploma)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-bold text-[#242126] mb-1.5">
                        PCM / Qualifying Aggregate (%) <span className="text-[#A30D2D]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.percentage}
                        onChange={(e) => setFormData({ ...formData, percentage: e.target.value })}
                        placeholder="e.g. 78.5%"
                        className="w-full px-3.5 py-3 rounded-xl border border-gray-300/90 focus:outline-none focus:border-[#A30D2D] focus:ring-2 focus:ring-[#A30D2D]/15 bg-white text-xs transition-all"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-[#242126] mb-1.5">
                        JEE Main Roll / Percentile
                      </label>
                      <input
                        type="text"
                        value={formData.jeeScore}
                        onChange={(e) => setFormData({ ...formData, jeeScore: e.target.value })}
                        placeholder="Optional if applying via CLC"
                        className="w-full px-3.5 py-3 rounded-xl border border-gray-300/90 focus:outline-none focus:border-[#A30D2D] focus:ring-2 focus:ring-[#A30D2D]/15 bg-white text-xs transition-all"
                      />
                    </div>
                  </div>
                </div>

                {/* 3. Preferred Branch & Location */}
                <div className="space-y-4 pt-1">
                  <div className="flex items-center gap-2.5 pb-2 border-b border-[#C5A15B]/25">
                    <span className="w-6 h-6 rounded-lg bg-[#A30D2D] text-white font-serif font-bold text-[11px] flex items-center justify-center">
                      03
                    </span>
                    <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-[#242126]">
                      Course Preference & Location
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="sm:col-span-2">
                      <label className="block font-bold text-[#242126] mb-1.5">
                        First Preferred Branch / Degree <span className="text-[#A30D2D]">*</span>
                      </label>
                      <select
                        value={formData.preferredBranch}
                        onChange={(e) => setFormData({ ...formData, preferredBranch: e.target.value })}
                        className="w-full px-3.5 py-3 rounded-xl border border-gray-300/90 focus:outline-none focus:border-[#A30D2D] focus:ring-2 focus:ring-[#A30D2D]/15 bg-white text-xs transition-all"
                      >
                        <option>B.Tech Computer Science & Engineering</option>
                        <option>B.Tech CSE (AI & Machine Learning)</option>
                        <option>B.Tech CSE (IoT & Cyber Security including Blockchain)</option>
                        <option>B.Tech CSE (Data Science)</option>
                        <option>B.Tech Civil Engineering</option>
                        <option>B.Tech Mechanical Engineering</option>
                        <option>B.Tech Electronics & Communication Engineering</option>

                        <option>Master of Business Administration (MBA Dual Specialization)</option>
                        <option>MBA in Hospital Administration</option>

                        <option>M.Tech Computer Science & Engineering</option>
                        <option>M.Tech Structural Engineering</option>
                        <option>M.Tech Data Sciences</option>
                        <option>M.Tech Embedded Systems</option>

                        <option>Polytechnic Diploma in Computer Science</option>
                        <option>Polytechnic Diploma in Mechanical Engineering</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-bold text-[#242126] mb-1.5">
                        Current City / District <span className="text-[#A30D2D]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        placeholder="e.g. Jabalpur, Katni, Mandla"
                        className="w-full px-3.5 py-3 rounded-xl border border-gray-300/90 focus:outline-none focus:border-[#A30D2D] focus:ring-2 focus:ring-[#A30D2D]/15 bg-white text-xs transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-[#242126] mb-1.5">
                      Any Questions for Counselor (Hostel, Bus, Education Loan, Scholarship)
                    </label>
                    <textarea
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Write any specific query you wish to discuss with our counseling team..."
                      className="w-full px-3.5 py-3 rounded-xl border border-gray-300/90 focus:outline-none focus:border-[#A30D2D] focus:ring-2 focus:ring-[#A30D2D]/15 bg-white text-xs transition-all"
                    />
                  </div>
                </div>

                {/* Submit CTA */}
                <button
                  type="submit"
                  disabled={loading}
                  className="group w-full bg-gradient-to-r from-[#3B0615] via-[#A30D2D] to-[#8C0B26] hover:from-[#A30D2D] hover:to-[#6E081E] text-white font-extrabold py-4 px-6 rounded-xl border border-[#C5A15B]/40 shadow-xl shadow-[#A30D2D]/25 transition-all hover:-translate-y-0.5 flex items-center justify-center gap-2.5 text-sm cursor-pointer disabled:opacity-60"
                >
                  <Send className="w-4 h-4 text-[#E7C987] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  <span>{loading ? "Registering Candidate Application..." : "Submit Official Admission Application"}</span>
                </button>

                <div className="flex items-center justify-center gap-2 text-[11px] text-[#77727A] bg-white/80 border border-gray-200/80 rounded-xl py-2.5 px-4 text-center">
                  <ShieldCheck className="w-4 h-4 text-[#A30D2D] shrink-0" />
                  <span>Authorized counseling desk under DTE MP guidelines. Your data is strictly protected.</span>
                </div>
              </form>
            </div>
          )}

          {/* Compact Campus Help Strip */}
          <div className="mt-8 rounded-2xl bg-white border border-[#C5A15B]/35 p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-xl bg-[#F9EDEF] text-[#A30D2D] flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4" />
              </span>
              <div>
                <p className="font-bold text-[#242126]">Need Direct Assistance with Form Filling?</p>
                <p className="text-[#77727A] text-[11px]">Admission Cell, Global Square, Patan Bypass, Jabalpur</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5 shrink-0">
              <a
                href={`tel:${collegeData?.contact?.phones?.[0] || ""}`}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F9EDEF] hover:bg-[#A30D2D] text-[#A30D2D] hover:text-white font-bold transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Desk</span>
              </a>
              <a
                href={`mailto:${collegeData?.contact?.emails?.admissions || collegeData?.contact?.email || "admissions@globalengineeringcollege.com"}`}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-gray-200 hover:border-[#A30D2D]/40 text-[#242126] hover:text-[#A30D2D] font-bold transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Email</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}