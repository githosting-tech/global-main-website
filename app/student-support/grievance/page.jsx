"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  AlertTriangle,
  Send,
  CheckCircle2,
  Phone,
  Mail,
  Lock,
  HeartHandshake,
  UserCheck,
  Sparkles,
  Home,
  ChevronRight,
  ArrowRight,
} from "lucide-react";

export default function GrievancePage() {
  const [formData, setFormData] = useState({
    studentName: "",
    enrollmentNo: "",
    branch: "B.Tech Computer Science & Engineering",
    semester: "Semester 3",
    category: "Academic & Evaluation Concern",
    description: "",
    contactNumber: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [refId, setRefId] = useState("");

  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/student-grievances", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        const validationMessages = result.errors
          ? Object.values(result.errors).filter(Boolean).join(" ")
          : "";

        throw new Error(
          validationMessages ||
            result.message ||
            "Unable to submit grievance. Please try again."
        );
      }

      setRefId(result.referenceId);
      setSubmitted(true);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const stats = [
    { value: "24x7", label: "Anti-Ragging Helpline", Icon: Phone },
    { value: "3 Days", label: "Resolution SLA", Icon: ShieldCheck },
    { value: "100%", label: "Confidential", Icon: Lock },
  ];

  const spotlight = [
    { title: "National Helpline", sub: "1800-180-5522" },
    { title: "Flying Squad", sub: "+91-9575300122" },
    { title: "Ombudsman Cell", sub: "3-Day Resolution" },
  ];

  return (
    <>
      <style>{`
        @keyframes floaty { 0%,100% { transform: translateY(0) rotate(var(--r,0deg)); } 50% { transform: translateY(-10px) rotate(var(--r,0deg)); } }
        @keyframes spinSlow { to { transform: rotate(360deg); } }
        @keyframes shine { from { transform: translateX(-120%) skewX(-20deg); } to { transform: translateX(300%) skewX(-20deg); } }
        @keyframes riseIn { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
        .shine-card:hover .shine-bar { animation: shine 1.2s ease; }
        .rise { animation: riseIn .8s ease both; }
        @media (prefers-reduced-motion: reduce) {
          .shine-card:hover .shine-bar, .float-card, .spin-ring, .rise { animation: none !important; }
        }
      `}</style>

      {/* ═════════════ COMPACT PREMIUM HERO ═════════════ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#2A050F] via-[#5E0A1F] to-[#A30D2D]">
        {/* Grid texture */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        {/* Glows */}
        <div className="pointer-events-none absolute -top-36 right-[-6rem] h-[420px] w-[420px] rounded-full bg-[#C5A15B]/30 blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-40 -left-24 h-[360px] w-[360px] rounded-full bg-[#E6C677]/15 blur-[110px]" />
        {/* Gold hairline */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E6C677] to-transparent" />

        <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-8 sm:px-6 lg:px-8 lg:pt-10">
          {/* Breadcrumbs */}
          <nav className="rise mb-6 flex items-center gap-2 text-xs text-white/70">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 transition hover:text-white"
            >
              <Home className="h-3.5 w-3.5" /> Home
            </Link>
            <ChevronRight className="h-3 w-3 text-white/40" />
            <span className="text-white/70">Student Support</span>
            <ChevronRight className="h-3 w-3 text-white/40" />
            <span className="font-semibold text-[#E6C677]">
              Grievance Redressal
            </span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* LEFT: content */}
            <div className="space-y-5 lg:col-span-7">
              <span className="rise inline-flex items-center gap-2 rounded-full border border-[#E6C677]/40 bg-[#E6C677]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#E6C677] backdrop-blur">
                <Sparkles className="h-3.5 w-3.5" />
                Student Welfare
              </span>

              <h1
                className="rise font-serif text-3xl font-extrabold leading-[1.12] text-white sm:text-4xl lg:text-5xl"
                style={{ animationDelay: "0.1s" }}
              >
                Student Grievance &{" "}
                <span className="bg-gradient-to-r from-[#F7E3A8] via-[#E6C677] to-[#C5A15B] bg-clip-text italic text-transparent">
                  Redressal Portal
                </span>
              </h1>

              <p
                className="rise max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base"
                style={{ animationDelay: "0.2s" }}
              >
                Confidential, transparent mechanism for prompt resolution of
                academic concerns, campus facilities, and anti-ragging
                protection.
              </p>

              <div
                className="rise flex flex-wrap items-center gap-4 pt-1"
                style={{ animationDelay: "0.3s" }}
              >
                <a
                  href="#grievance-form"
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F7E3A8] to-[#C5A15B] px-6 py-3 text-sm font-extrabold text-[#2A050F] shadow-xl shadow-black/30 transition-all hover:-translate-y-0.5 hover:shadow-2xl"
                >
                  Submit Grievance
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href="#anti-ragging"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition-all hover:bg-white/20"
                >
                  Anti-Ragging Helpline
                </a>
              </div>

              {/* Stats */}
              <div
                className="rise grid max-w-lg grid-cols-1 min-[380px]:grid-cols-3 gap-3 pt-2"
                style={{ animationDelay: "0.4s" }}
              >
                {stats.map(({ value, label, Icon }) => (
                  <div
                    key={label}
                    className="rounded-2xl border border-white/15 bg-white/10 p-3.5 backdrop-blur-md"
                  >
                    <Icon className="mb-1.5 h-4 w-4 text-[#E6C677]" />
                    <div className="font-serif text-xl font-black text-white sm:text-2xl">
                      {value}
                    </div>
                    <div className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-white/65">
                      {label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT: compact visual composition */}
            <div className="relative hidden h-[330px] lg:col-span-5 lg:block">
              <div
                className="spin-ring absolute left-1/2 top-1/2 h-[290px] w-[290px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#E6C677]/40"
                style={{ animation: "spinSlow 40s linear infinite" }}
              />
              <div className="absolute left-1/2 top-1/2 h-[200px] w-[200px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#E6C677]/20" />
              <div className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E6C677]/25 blur-3xl" />

              {/* Center emblem */}
              <div className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-3xl border border-[#E6C677]/50 bg-gradient-to-br from-[#F7E3A8] to-[#C5A15B] text-[#2A050F] shadow-2xl shadow-black/40">
                <HeartHandshake className="h-9 w-9" />
              </div>

              {/* Floating cards */}
              {spotlight[0] && (
                <div
                  className="float-card absolute left-0 top-4 w-52 rounded-2xl border border-white/20 bg-white/15 p-3.5 shadow-2xl backdrop-blur-xl"
                  style={{ "--r": "-4deg", animation: "floaty 6s ease-in-out infinite" }}
                >
                  <div className="truncate text-xs font-bold text-white">
                    {spotlight[0].title}
                  </div>
                  <div className="truncate text-[11px] font-semibold text-[#E6C677]">
                    {spotlight[0].sub}
                  </div>
                </div>
              )}
              {spotlight[1] && (
                <div
                  className="float-card absolute right-0 top-24 w-52 rounded-2xl border border-white/20 bg-white/15 p-3.5 shadow-2xl backdrop-blur-xl"
                  style={{ "--r": "3deg", animation: "floaty 7s ease-in-out 1s infinite" }}
                >
                  <div className="truncate text-xs font-bold text-white">
                    {spotlight[1].title}
                  </div>
                  <div className="truncate text-[11px] font-semibold text-[#E6C677]">
                    {spotlight[1].sub}
                  </div>
                </div>
              )}
              {spotlight[2] && (
                <div
                  className="float-card absolute bottom-2 left-8 w-52 rounded-2xl border border-white/20 bg-white/15 p-3.5 shadow-2xl backdrop-blur-xl"
                  style={{ "--r": "-2deg", animation: "floaty 5.5s ease-in-out 0.5s infinite" }}
                >
                  <div className="truncate text-xs font-bold text-white">
                    {spotlight[2].title}
                  </div>
                  <div className="truncate text-[11px] font-semibold text-[#E6C677]">
                    {spotlight[2].sub}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom gold edge */}
        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-transparent via-[#E6C677] to-transparent" />
      </section>

      {/* ═════════════ MAIN GRIEVANCE CONTENT ═════════════ */}
      <section className="relative overflow-hidden border-b border-[#C5A15B]/20 bg-[#FFFCF7] py-20">
        <div className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-[#C5A15B]/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-[-8rem] h-[380px] w-[380px] rounded-full bg-[#A30D2D]/5 blur-3xl" />

        <div className="relative mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
          {/* Anti-Ragging Strict Policy Warning Card */}
          <div
            id="anti-ragging"
            className="shine-card group relative scroll-mt-6 overflow-hidden rounded-[2rem] bg-gradient-to-br from-red-500/50 via-[#C5A15B]/40 to-red-500/50 p-[1.5px] shadow-[0_20px_50px_-20px_rgba(163,13,45,0.25)]"
          >
            <div className="relative space-y-5 overflow-hidden rounded-[calc(2rem-1.5px)] bg-gradient-to-br from-white via-[#FFFCF7] to-[#FDF2F4] p-7 sm:p-9">
              <div className="shine-bar pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/70 to-transparent" />

              <div className="relative flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-red-100 text-red-600 ring-1 ring-red-200">
                  <AlertTriangle className="h-6 w-6" />
                </div>
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-red-600">
                    Strict Zero-Tolerance Protocol
                  </span>
                  <h2 className="font-serif text-xl font-bold text-[#12395B] sm:text-2xl">
                    Anti-Ragging Committee & Flying Squad
                  </h2>
                </div>
              </div>

              <p className="relative text-xs leading-relaxed text-[#6B665F] sm:text-sm">
                Ragging in any form (physical, verbal, psychological, or
                electronic) inside the campus, in college buses, or in student
                hostels is strictly prohibited by law as per Supreme Court of
                India directives and UGC/AICTE regulations. Anyone found guilty
                faces immediate suspension, FIR registration, and rustication
                from the university.
              </p>

              <div className="relative grid grid-cols-1 gap-4 pt-2 text-xs sm:grid-cols-3">
                <div className="rounded-2xl border border-[#C5A15B]/30 bg-white p-4 shadow-sm">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[#B08A3E]">
                    Campus Flying Squad
                  </span>
                  <span className="mt-1 block font-serif text-sm font-bold text-[#A30D2D]">
                    +91-9575300122 / 123
                  </span>
                </div>
                <div className="rounded-2xl border border-[#C5A15B]/30 bg-white p-4 shadow-sm">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[#B08A3E]">
                    National 24x7 Toll-Free
                  </span>
                  <span className="mt-1 block font-serif text-sm font-bold text-[#A30D2D]">
                    1800-180-5522
                  </span>
                </div>
                <div className="rounded-2xl border border-[#C5A15B]/30 bg-white p-4 shadow-sm">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[#B08A3E]">
                    Confidential Email
                  </span>
                  <span className="mt-1 block font-serif text-sm font-bold text-[#A30D2D]">
                    antiragging@global.org.in
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Grievance Submission Form & Committees */}
          <div
            id="grievance-form"
            className="grid scroll-mt-6 grid-cols-1 items-start gap-10 lg:grid-cols-12"
          >
            {/* Form Column (Span 7) */}
            <div className="relative overflow-hidden rounded-[2rem] border border-[#C5A15B]/30 bg-white p-6 shadow-[0_18px_45px_-20px_rgba(18,57,91,0.2)] sm:p-9 lg:col-span-7">
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#C5A15B] to-transparent" />

              <div className="mb-6 space-y-1.5">
                <div className="flex items-center gap-2.5">
                  <span className="h-px w-6 bg-[#C5A15B]" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#B08A3E]">
                    Online Redressal Submission
                  </span>
                </div>
                <h3 className="font-serif text-2xl font-bold text-[#12395B]">
                  Submit a Student Grievance
                </h3>
                <p className="text-xs text-[#6B665F]">
                  Submissions are reviewed directly by the Ombudsman Committee
                  in strict confidentiality.
                </p>
              </div>

              {submitted ? (
                <div className="space-y-4 rounded-2xl border-2 border-green-500/30 bg-[#FFFCF7] p-8 text-center shadow-sm">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-green-600">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h4 className="font-serif text-lg font-bold text-[#12395B]">
                    Grievance Registered Successfully
                  </h4>
                  <p className="text-xs leading-relaxed text-[#6B665F] sm:text-sm">
                    Your grievance has been logged with reference ID:{" "}
                    <strong className="text-[#A30D2D]">
                      {refId || "GRV-2026-4819"}
                    </strong>
                    . The committee will examine your request and follow up
                    within 3 working days.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setError("");
                      setRefId("");
                      setFormData({
                        studentName: "",
                        enrollmentNo: "",
                        branch: "B.Tech Computer Science & Engineering",
                        semester: "Semester 3",
                        category: "Academic & Evaluation Concern",
                        description: "",
                        contactNumber: "",
                      });
                    }}
                    className="mx-auto block pt-2 text-xs font-bold text-[#A30D2D] hover:underline"
                  >
                    Submit Another Query
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block font-bold text-[#12395B]">
                        Student Full Name{" "}
                        <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.studentName}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            studentName: e.target.value,
                          })
                        }
                        placeholder="Enter full name"
                        className="w-full rounded-xl border border-[#C5A15B]/40 bg-[#FFFCF7] px-3.5 py-2.5 text-xs text-[#12395B] transition-colors focus:border-[#A30D2D] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block font-bold text-[#12395B]">
                        Enrollment Number / Roll No.{" "}
                        <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.enrollmentNo}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            enrollmentNo: e.target.value,
                          })
                        }
                        placeholder="e.g. 0188CS241001"
                        className="w-full rounded-xl border border-[#C5A15B]/40 bg-[#FFFCF7] px-3.5 py-2.5 text-xs text-[#12395B] transition-colors focus:border-[#A30D2D] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block font-bold text-[#12395B]">
                        Department / Branch{" "}
                        <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={formData.branch}
                        onChange={(e) =>
                          setFormData({ ...formData, branch: e.target.value })
                        }
                        className="w-full rounded-xl border border-[#C5A15B]/40 bg-[#FFFCF7] px-3.5 py-2.5 text-xs text-[#12395B] transition-colors focus:border-[#A30D2D] focus:bg-white focus:outline-none"
                      >
                        <option>B.Tech Computer Science &amp; Engineering</option>
                          <option>B.Tech CSE (AI &amp; Machine Learning)</option>
                          <option>B.Tech CSE (IoT &amp; Cyber Security including Blockchain)</option>
                          <option>B.Tech CSE (Data Science)</option>
                          <option>B.Tech Civil Engineering</option>
                          <option>B.Tech Mechanical Engineering</option>
                          <option>B.Tech Electronics &amp; Communication Engineering</option>

                          <option>MBA (Dual Specialization: Mkt, Fin, HR)</option>
                          <option>MBA (Hospital Administration)</option>

                          <option>M.Tech Computer Science &amp; Engineering</option>
                          <option>M.Tech Structural Engineering</option>
                          <option>M.Tech Embedded Systems</option>
                          <option>M.Tech Data Sciences</option>

                          <option>Polytechnic Diploma in Computer Science</option>
                          <option>Polytechnic Diploma in Mechanical Engineering</option>
                      </select>
                    </div>

                    <div>
                      <label className="mb-1.5 block font-bold text-[#12395B]">
                        Grievance Category{" "}
                        <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={formData.category}
                        onChange={(e) =>
                          setFormData({ ...formData, category: e.target.value })
                        }
                        className="w-full rounded-xl border border-[#C5A15B]/40 bg-[#FFFCF7] px-3.5 py-2.5 text-xs text-[#12395B] transition-colors focus:border-[#A30D2D] focus:bg-white focus:outline-none"
                      >
                        <option>Academic & Evaluation Concern</option>
                        <option>Library & Laboratory Amenities</option>
                        <option>Bus Transit / Transportation Issue</option>
                        <option>Canteen & Food Quality</option>
                        <option>Hostel / Accommodation Matter</option>
                        <option>Anti-Ragging / Discipline Concern</option>
                        <option>General Administrative Query</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block font-bold text-[#12395B]">
                      Contact Mobile Number{" "}
                      <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.contactNumber}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          contactNumber: e.target.value,
                        })
                      }
                      placeholder="+91 98765 43210"
                      className="w-full rounded-xl border border-[#C5A15B]/40 bg-[#FFFCF7] px-3.5 py-2.5 text-xs text-[#12395B] transition-colors focus:border-[#A30D2D] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block font-bold text-[#12395B]">
                      Detailed Description of Grievance{" "}
                      <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={formData.description}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          description: e.target.value,
                        })
                      }
                      placeholder="Please provide specific dates, details, and factual information..."
                      className="w-full rounded-xl border border-[#C5A15B]/40 bg-[#FFFCF7] px-3.5 py-2.5 text-xs text-[#12395B] transition-colors focus:border-[#A30D2D] focus:bg-white focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#2A050F] via-[#5E0A1F] to-[#A30D2D] px-6 py-3.5 text-xs font-extrabold uppercase tracking-wider text-white shadow-lg shadow-[#A30D2D]/25 transition-all hover:-translate-y-0.5 hover:shadow-xl disabled:opacity-60"
                  >
                    <Send className="h-3.5 w-3.5 text-[#E6C677]" />
                    <span>
                      {loading
                        ? "Registering Grievance..."
                        : "Submit Grievance to Ombudsman"}
                    </span>
                  </button>
                </form>
              )}
            </div>

            {/* Redressal Committees (Span 5) */}
            <div className="space-y-6 lg:col-span-5">
              <div className="shine-card group relative overflow-hidden rounded-3xl border border-[#C5A15B]/30 bg-white p-6 shadow-[0_12px_40px_-20px_rgba(0,0,0,0.2)] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#A30D2D]/40">
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#C5A15B] to-transparent opacity-60 transition-opacity group-hover:opacity-100" />
                <div className="shine-bar pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/60 to-transparent" />

                <div className="relative space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-[#F9EDEF] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#A30D2D]">
                      Women's Safety
                    </span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#FBF3E2] to-[#F2E3BE] text-[#8C6A22] ring-1 ring-[#C5A15B]/40">
                      <ShieldCheck className="h-4 w-4" />
                    </div>
                  </div>
                  <h4 className="font-serif text-lg font-bold text-[#12395B] transition-colors group-hover:text-[#A30D2D]">
                    Internal Complaints Committee (ICC)
                  </h4>
                  <p className="text-xs leading-relaxed text-[#6B665F]">
                    Constituted under the POSH Act 2013 to protect and support
                    female students, staff, and faculty members with absolute
                    confidentiality.
                  </p>
                  <div className="border-t border-dashed border-[#C5A15B]/40 pt-3 text-xs text-[#6B665F]">
                    <strong className="text-[#12395B]">
                      Presiding Officer:
                    </strong>{" "}
                    Dr. Meenakshi Soni (
                    <span className="font-semibold text-[#A30D2D]">
                      icc@global.org.in
                    </span>
                    )
                  </div>
                </div>
              </div>

              <div className="shine-card group relative overflow-hidden rounded-3xl border border-[#C5A15B]/30 bg-white p-6 shadow-[0_12px_40px_-20px_rgba(0,0,0,0.2)] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#A30D2D]/40">
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#C5A15B] to-transparent opacity-60 transition-opacity group-hover:opacity-100" />
                <div className="shine-bar pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/60 to-transparent" />

                <div className="relative space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-[#F9EDEF] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#A30D2D]">
                      Equal Opportunity
                    </span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#FBF3E2] to-[#F2E3BE] text-[#8C6A22] ring-1 ring-[#C5A15B]/40">
                      <UserCheck className="h-4 w-4" />
                    </div>
                  </div>
                  <h4 className="font-serif text-lg font-bold text-[#12395B] transition-colors group-hover:text-[#A30D2D]">
                    SC / ST / OBC Welfare Cell
                  </h4>
                  <p className="text-xs leading-relaxed text-[#6B665F]">
                    Monitors effective implementation of post-matric
                    scholarships, remedial coaching classes, book bank quotas,
                    and grievance handling for reserved categories.
                  </p>
                  <div className="border-t border-dashed border-[#C5A15B]/40 pt-3 text-xs text-[#6B665F]">
                    <strong className="text-[#12395B]">Liaison Officer:</strong>{" "}
                    Prof. Manish Sen (
                    <span className="font-semibold text-[#A30D2D]">
                      scstcell@global.org.in
                    </span>
                    )
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}