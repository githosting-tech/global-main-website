"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  Briefcase,
  MapPin,
  Clock,
  GraduationCap,
  FileText,
  Send,
  CheckCircle2,
  AlertCircle,
  Phone,
  Mail,
  X,
  ArrowRight,
  Download,
  Building2,
  Upload,
} from "lucide-react";
import CompactPageHero from "@/components/common/CompactPageHero";
import { Turnstile } from "@marsidev/react-turnstile";

/* ---------- Scroll reveal ---------- */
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
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}

/* ---------- Shared styles ---------- */
const inputCls =
  "w-full rounded-2xl border-2 border-gray-200 bg-[#FAF8F8] px-4 py-3 text-xs outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-[#A30D2D] focus:bg-white focus:shadow-[0_0_0_4px_rgba(163,13,45,0.1)]";

const labelCls =
  "mb-2 block text-[11px] font-extrabold uppercase tracking-wider text-[#12395B]";

export default function CareerClient({ openings = [], staticCareerData }) {
  const [selectedJob, setSelectedJob] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    dob: "",
    contact: "",
    address: "",
    qualification: "",
    currentEmployment: "",
    experienceMonths: "",
    positionApplied: openings[0]?.title || "Faculty / Academic Position",
    resumeName: "",
  });
  const [resumeFile, setResumeFile] = useState(null);
  const [error, setError] = useState("");
  const [previewReady, setPreviewReady] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [captchaKey, setCaptchaKey] = useState(0);
  const [submissionResult, setSubmissionResult] = useState(null);

  function handleSelectJob(job) {
    setFormData((prev) => ({ ...prev, positionApplied: job.title }));
    setSelectedJob(job);
  }

  function handleApplyFromModal(job) {
    setFormData((prev) => ({ ...prev, positionApplied: job.title }));
    setSelectedJob(null);
    const el = document.getElementById("career-apply-form");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (submitting) return;
    setError("");

    if (!formData.name.trim() || !formData.dob.trim() || !formData.contact.trim()) {
      setError("Please complete Name, Date of Birth, and Contact Number.");
      return;
    }
    if (!/^[0-9+\-\s]{10,15}$/.test(formData.contact.trim())) {
      setError("Please enter a valid contact number.");
      return;
    }
    if (!formData.address.trim() || !formData.qualification.trim()) {
      setError("Please provide your Address and Highest Qualification.");
      return;
    }
    const dob = new Date(`${formData.dob}T00:00:00`);
    if (Number.isNaN(dob.getTime()) || dob > new Date()) {
      setError("Please enter a valid Date of Birth.");
      return;
    }
    const experience = formData.experienceMonths === "" ? 0 : Number(formData.experienceMonths);
    if (!Number.isInteger(experience) || experience < 0 || experience > 600) {
      setError("Experience must be between 0 and 600 months.");
      return;
    }
    if (!resumeFile) {
      setError("Please attach your Resume / CV file before continuing.");
      return;
    }
    if (!turnstileToken) {
      setError("Please complete the security verification.");
      return;
    }

    try {
      setSubmitting(true);
      const payload = new FormData();
      payload.append("name", formData.name.trim());
      payload.append("dob", formData.dob);
      payload.append("contact", formData.contact.trim());
      payload.append("address", formData.address.trim());
      payload.append("qualification", formData.qualification.trim());
      payload.append("currentEmployment", formData.currentEmployment.trim());
      payload.append("experienceMonths", String(experience));
      payload.append("positionApplied", formData.positionApplied);
      payload.append("resume", resumeFile);
      payload.append("token", turnstileToken);

      const response = await fetch("/api/career/submit", { method: "POST", body: payload });
      const result = await response.json();
      if (!response.ok || !result.success) {
        setTurnstileToken("");
        setCaptchaKey((value) => value + 1);
        setError(result.message || "Unable to submit your application. Please try again.");
        return;
      }
      setSubmissionResult(result);
      setPreviewReady(true);
      setTurnstileToken("");
    } catch (submitError) {
      console.error("Career application submission error:", submitError);
      setTurnstileToken("");
      setCaptchaKey((value) => value + 1);
      setError("Unable to submit your application. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  // Close modal with Escape
  useEffect(() => {
    if (!selectedJob) return;
    const onKey = (e) => e.key === "Escape" && setSelectedJob(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedJob]);


  const pad = (n) => String(n).padStart(2, "0");

  return (
    <div className="overflow-x-hidden bg-[#FFFCF7] text-[#242126]">
      <style>{`
        @keyframes aurora { 0%,100%{transform:translate(0,0) scale(1)} 33%{transform:translate(40px,-30px) scale(1.15)} 66%{transform:translate(-30px,25px) scale(.95)} }
        @keyframes floaty { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
        @keyframes fadeUp { from{opacity:0; transform:translateY(26px)} to{opacity:1; transform:translateY(0)} }
        @keyframes zoomIn { from{opacity:0; transform:scale(.94) translateY(10px)} to{opacity:1; transform:scale(1) translateY(0)} }
        @keyframes shimmer { 0%{background-position:-200% 0} 100%{background-position:200% 0} }
        @keyframes ping2 { 0%{transform:scale(1); opacity:.7} 100%{transform:scale(2.4); opacity:0} }
        .c-aurora{animation:aurora 14s ease-in-out infinite}
        .c-floaty{animation:floaty 6s ease-in-out infinite}
        .c-fadeup{animation:fadeUp .9s ease-out both}
        .c-zoom{animation:zoomIn .3s ease-out both}
        .c-ping{animation:ping2 2s ease-out infinite}
        .c-shimmer{
          background-image:linear-gradient(90deg,#F7E3A8,#ffffff,#E6C677,#ffffff,#F7E3A8);
          background-size:200% auto;
          -webkit-background-clip:text; background-clip:text; color:transparent;
          animation:shimmer 7s linear infinite;
        }
        .c-dots{
          background-image:radial-gradient(rgba(18,57,91,.12) 1.2px, transparent 1.2px);
          background-size:24px 24px;
        }
      `}</style>

      {/* ================= HERO ================= */}
      <CompactPageHero
        breadcrumbs={[
          { label: "Admissions", href: "/admissions" },
          { label: "Career" },
        ]}
        badge="Careers at Baderia Global"
        title="Build Your Career With BGIEM Jabalpur"
        subtitle="Join Baderia Global Institute of Engineering & Management — a NAAC B+ Accredited institution nurturing future engineers, technologists, and management leaders since 2009."
        watermark="CAREERS"
        pillText="Hiring Active"
        cardEyebrow="HR & Recruitment"
        cardTitle="Institutional Opportunities"
        iconName="Briefcase"
        highlights={[
          { value: String(openings.length), label: "Openings" },
          { value: String(staticCareerData.policies.length), label: "Policy PDF" },
          { value: "Jabalpur", label: "Campus" },
        ]}
        bottomEdgeColor="text-[#FFFCF7]"
      />

      {/* ================= CURRENT OPENINGS ================= */}
      <section
        id="current-openings"
        className="relative scroll-mt-4 border-b border-[#C5A15B]/20 py-16 lg:py-24"
      >
        <div className="c-dots pointer-events-none absolute inset-0 opacity-70" />
        <div className="pointer-events-none absolute -right-24 top-20 h-80 w-80 rounded-full bg-[#E6C677]/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.25em] text-[#A30D2D]">
                  <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#C5A15B]" />
                  Recruitment &amp; Opportunities
                </p>
                <h2 className="mt-3 bg-gradient-to-r from-[#12395B] via-[#1c527f] to-[#A30D2D] bg-clip-text font-serif text-3xl font-black tracking-tight text-transparent sm:text-5xl">
                  Current Openings
                </h2>
                <div className="mt-4 h-1 w-24 rounded-full bg-gradient-to-r from-[#A30D2D] via-[#E6C677] to-[#12395B]" />
                <p className="mt-4 text-sm text-[#77727A] sm:text-base">
                  Published institutional vacancies from Global Engineering
                  College HR Desk.
                </p>
              </div>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 self-start rounded-full border-2 border-[#A30D2D]/30 bg-white px-5 py-2.5 text-xs font-bold text-[#A30D2D] shadow-sm transition-all duration-300 hover:border-[#A30D2D] hover:bg-[#A30D2D] hover:text-white hover:shadow-lg md:self-auto"
              >
                Contact HR &amp; Campus Desk
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">
            {openings.map((job, i) => (
              <Reveal key={job.id} delay={(i % 2) * 120}>
                <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[2rem] border border-[#C5A15B]/35 bg-white p-7 shadow-md transition-all duration-500 hover:-translate-y-2 hover:border-[#A30D2D]/40 hover:shadow-[0_28px_60px_-18px_rgba(163,13,45,0.4)] sm:p-8">
                  {/* left accent */}
                  <div className="absolute left-0 top-0 h-full w-1.5 bg-gradient-to-b from-[#A30D2D] via-[#E6C677] to-[#12395B]" />
                  {/* glow */}
                  <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[#E6C677]/20 blur-3xl transition-all duration-500 group-hover:scale-150 group-hover:bg-[#A30D2D]/15" />
                  {/* big outlined number */}
                  <span
                    className="pointer-events-none absolute right-6 top-3 select-none font-serif text-7xl font-black leading-none text-transparent"
                    style={{ WebkitTextStroke: "1.5px rgba(18,57,91,0.13)" }}
                  >
                    {pad(i + 1)}
                  </span>

                  <div className="relative space-y-5">
                    <div className="flex flex-wrap items-center gap-2 pr-16">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#F9EDEF] to-[#fde4ea] px-3.5 py-1.5 text-[11px] font-bold text-[#A30D2D]">
                        <Briefcase className="h-3.5 w-3.5" />
                        {job.department}
                      </span>
                      <span className="rounded-full border border-[#C5A15B]/50 bg-gradient-to-r from-[#FFF6DD] to-white px-3.5 py-1.5 text-[11px] font-bold text-[#8C6A22]">
                        Vacancy: {job.vacancies}
                      </span>
                    </div>

                    <h3 className="font-serif text-2xl font-black leading-tight text-[#242126] transition-colors duration-300 group-hover:text-[#A30D2D] sm:text-3xl">
                      {job.title}
                    </h3>

                    <p className="text-xs leading-relaxed text-[#77727A] sm:text-sm">
                      {job.summary}
                    </p>

                    <div className="grid grid-cols-1 gap-3 pt-1 text-xs sm:grid-cols-2">
                      <div className="flex items-center gap-3 rounded-2xl border border-gray-100 bg-[#FAF8F8] px-3.5 py-3 transition-colors duration-300 group-hover:bg-[#FFF9EC]">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#A30D2D]/10">
                          <GraduationCap className="h-4 w-4 text-[#A30D2D]" />
                        </span>
                        <span>
                          <strong>Qualification:</strong> {job.qualification}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 rounded-2xl border border-gray-100 bg-[#FAF8F8] px-3.5 py-3 transition-colors duration-300 group-hover:bg-[#FFF9EC]">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#A30D2D]/10">
                          <Clock className="h-4 w-4 text-[#A30D2D]" />
                        </span>
                        <span>
                          <strong>Experience:</strong> {job.experience}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 rounded-2xl border border-gray-100 bg-[#FAF8F8] px-3.5 py-3 transition-colors duration-300 group-hover:bg-[#FFF9EC] sm:col-span-2">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#C5A15B]/20">
                          <MapPin className="h-4 w-4 text-[#C5A15B]" />
                        </span>
                        <span>{job.location}</span>
                      </div>
                    </div>

                    {job.salary && (
                      <div className="rounded-2xl border border-emerald-200 bg-gradient-to-r from-emerald-50 to-teal-50 px-4 py-3 text-xs text-emerald-900 shadow-inner">
                        <strong>Compensation:</strong> {job.salary} • {job.benefits}
                      </div>
                    )}
                  </div>

                  <div className="relative mt-7 flex flex-wrap items-center justify-between gap-3 border-t-2 border-dashed border-[#C5A15B]/30 pt-5">
                    <button
                      type="button"
                      onClick={() => handleSelectJob(job)}
                      className="cursor-pointer text-xs font-bold text-[#12395B] underline decoration-[#C5A15B] decoration-2 underline-offset-4 transition-colors hover:text-[#A30D2D]"
                    >
                      Read Full Job Description
                    </button>
                    <button
                      type="button"
                      onClick={() => handleApplyFromModal(job)}
                      className="group/btn inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#8A0A22] to-[#640619] py-2 pl-5 pr-2 text-xs font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-8px_rgba(163,13,45,0.7)]"
                    >
                      Apply Now
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F7E3A8] text-[#640619] transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-rotate-45">
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Employment Rules Banner */}
          {staticCareerData.policies.map((doc) => (
            <Reveal key={doc.title}>
              <div className="relative flex flex-col justify-between gap-6 overflow-hidden rounded-[2rem] border border-[#E6C677]/40 bg-gradient-to-br from-[#2A050F] via-[#720D27] to-[#A30D2D] p-7 text-white shadow-2xl sm:flex-row sm:items-center sm:p-9">
                <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-[#E6C677]/25 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-16 left-1/3 h-48 w-48 rounded-full bg-[#ff4d6d]/20 blur-3xl" />
                <div className="relative flex items-start gap-5">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#E6C677]/50 bg-[#E6C677]/15 text-[#F7E3A8] shadow-[0_0_30px_-5px_rgba(230,198,119,0.6)] backdrop-blur-md">
                    <FileText className="h-7 w-7" />
                  </div>
                  <div>
                    <span className="rounded-full bg-[#E6C677]/20 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#F7E3A8]">
                      {doc.tag}
                    </span>
                    <h3 className="mt-2 font-serif text-xl font-black sm:text-2xl">
                      {doc.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-white/80 sm:text-sm">
                      {doc.desc}
                    </p>
                  </div>
                </div>
                <a
                  href={doc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#F7E3A8] via-[#E6C677] to-[#C5A15B] px-6 py-3.5 text-xs font-extrabold text-[#2A050F] shadow-[0_10px_40px_-10px_rgba(230,198,119,0.8)] transition-all duration-300 hover:-translate-y-1"
                >
                  <Download className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                  Open Employment Rules PDF
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ================= APPLICATION FORM ================= */}
      <section
        id="career-apply-form"
        className="relative scroll-mt-4 overflow-hidden bg-gradient-to-b from-[#FAF8F8] via-[#F6F1F2] to-[#FAF8F8] py-16 lg:py-24"
      >
        <div className="pointer-events-none absolute -left-24 top-1/4 h-80 w-80 rounded-full bg-[#A30D2D]/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-[#E6C677]/25 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            {/* Left HR Info */}
            <Reveal className="space-y-7 lg:sticky lg:top-6 lg:col-span-5">
              <div>
                <span className="inline-block rounded-full bg-[#F9EDEF] px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.2em] text-[#A30D2D]">
                  Direct Application
                </span>
                <h2 className="mt-4 font-serif text-3xl font-black leading-tight text-[#12395B] sm:text-4xl">
                  Submit Your Career Profile
                </h2>
                <div className="mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-[#A30D2D] to-[#E6C677]" />
                <p className="mt-4 text-xs leading-relaxed text-[#77727A] sm:text-sm">
                  Complete the application fields below matching BGIEM&apos;s
                  official career intake format. Once validated, you can
                  dispatch your application directly to our HR email or submit
                  in person at the campus office.
                </p>
              </div>

              <div className="relative overflow-hidden rounded-3xl border border-[#C5A15B]/45 bg-gradient-to-br from-white via-[#FFF9EC] to-[#F9EDEF] p-6 text-xs shadow-xl sm:p-7">
                <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-[#E6C677]/30 blur-2xl" />
                <h3 className="relative mb-5 flex items-center gap-3 text-sm font-black text-[#242126]">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#A30D2D] to-[#720D27] text-white shadow-md">
                    <Building2 className="h-5 w-5" />
                  </span>
                  HR &amp; Recruitment Desk
                </h3>
                <div className="relative space-y-4 text-[#77727A]">
                  <p className="flex items-center gap-3 rounded-2xl bg-white/80 p-3 shadow-sm">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#A30D2D]/10">
                      <Phone className="h-4 w-4 text-[#A30D2D]" />
                    </span>
                    <a
                      href={`tel:${staticCareerData.hrContact.phone}`}
                      className="font-bold text-[#242126] transition-colors hover:text-[#A30D2D]"
                    >
                      {staticCareerData.hrContact.phone}
                    </a>
                  </p>
                  <p className="flex items-center gap-3 rounded-2xl bg-white/80 p-3 shadow-sm">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#A30D2D]/10">
                      <Mail className="h-4 w-4 text-[#A30D2D]" />
                    </span>
                    <a
                      href={`mailto:${staticCareerData.hrContact.email}`}
                      className="break-all font-bold text-[#242126] transition-colors hover:text-[#A30D2D]"
                    >
                      {staticCareerData.hrContact.email}
                    </a>
                  </p>
                  <p className="flex items-start gap-3 rounded-2xl bg-white/80 p-3 shadow-sm">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#C5A15B]/20">
                      <MapPin className="h-4 w-4 text-[#C5A15B]" />
                    </span>
                    <span className="pt-1.5">{staticCareerData.hrContact.address}</span>
                  </p>
                  <p className="flex items-center gap-3 rounded-2xl bg-white/80 p-3 shadow-sm">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#C5A15B]/20">
                      <Clock className="h-4 w-4 text-[#C5A15B]" />
                    </span>
                    <span>{staticCareerData.hrContact.hours}</span>
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Right Form */}
            <Reveal delay={150} className="lg:col-span-7">
              <div className="relative">
                <div className="absolute -inset-1 rounded-[2.2rem] bg-gradient-to-br from-[#E6C677] via-[#A30D2D]/60 to-[#12395B] opacity-40 blur-lg" />
                <div className="relative overflow-hidden rounded-[2rem] border border-[#C5A15B]/45 bg-white shadow-2xl">
                  {/* top gradient strip */}
                  <div className="h-2 w-full bg-gradient-to-r from-[#A30D2D] via-[#E6C677] to-[#12395B]" />

                  <div className="p-6 sm:p-10">
                    {previewReady ? (
                      <div className="space-y-6">
                        <div className="flex items-start gap-4 rounded-2xl border border-amber-300 bg-gradient-to-r from-amber-50 to-yellow-50 p-5 text-xs text-amber-950 shadow-sm">
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-100">
                            <CheckCircle2 className="h-6 w-6 text-amber-600" />
                          </span>
                          <div>
                            <p className="text-sm font-black">
                              Application Submitted Successfully
                            </p>
                            <p className="mt-1 leading-relaxed">
                              Your career application has been saved successfully.
                              Our HR team will review your details. Your reference
                              number is <strong>#{submissionResult?.recordId}</strong>.
                            </p>
                          </div>
                        </div>

                        <dl className="grid grid-cols-1 gap-3 rounded-2xl border border-gray-200 bg-gradient-to-br from-[#FAF8F8] to-white p-5 text-xs sm:grid-cols-2">
                          {[
                            ["Position", formData.positionApplied],
                            ["Applicant Name", formData.name],
                            ["Date of Birth", formData.dob],
                            ["Contact No.", formData.contact],
                            ["Address", formData.address],
                            ["Highest Qualification", formData.qualification],
                            ["Current Employment", formData.currentEmployment || "N/A"],
                            ["Experience (Months)", formData.experienceMonths || "0"],
                            ["Resume File", formData.resumeName],
                          ].map(([k, v]) => (
                            <div
                              key={k}
                              className="rounded-xl border border-gray-100 bg-white p-3 shadow-sm"
                            >
                              <dt className="text-[10px] font-extrabold uppercase tracking-wider text-[#A30D2D]">
                                {k}
                              </dt>
                              <dd className="mt-1 break-words font-bold text-[#242126]">
                                {v}
                              </dd>
                            </div>
                          ))}
                        </dl>

                        <button
                          type="button"
                          onClick={() => {
                            setPreviewReady(false);
                            setSubmissionResult(null);
                            setResumeFile(null);
                            setFormData((prev) => ({ ...prev, resumeName: "" }));
                          }}
                          className="cursor-pointer rounded-2xl border-2 border-gray-300 px-5 py-3.5 text-xs font-bold text-[#242126] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#12395B] hover:bg-gray-50"
                        >
                          Submit Another Application
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                        <div className="flex items-center gap-3">
                          <span className="h-9 w-1.5 rounded-full bg-gradient-to-b from-[#A30D2D] to-[#E6C677]" />
                          <h3 className="font-serif text-2xl font-black text-[#242126] sm:text-3xl">
                            Apply Now
                          </h3>
                        </div>

                        {error && (
                          <div
                            role="alert"
                            className="c-zoom flex items-start gap-3 rounded-2xl border border-rose-200 bg-gradient-to-r from-rose-50 to-red-50 px-4 py-3.5 text-xs text-rose-800 shadow-sm"
                          >
                            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                            <span>{error}</span>
                          </div>
                        )}

                        <div className="grid grid-cols-1 gap-5 text-xs sm:grid-cols-2">
                          <div className="sm:col-span-2">
                            <label className={labelCls}>Position Applied For</label>
                            <select
                              value={formData.positionApplied}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  positionApplied: e.target.value,
                                })
                              }
                              className={`${inputCls} cursor-pointer font-bold`}
                            >
                              {openings.map((o) => (
                                <option key={o.id} value={o.title}>
                                  {o.title}
                                </option>
                              ))}
                              <option value="Faculty / Academic Position">
                                Faculty / Academic Position
                              </option>
                            </select>
                          </div>

                          <div>
                            <label className={labelCls}>
                              Full Name <span className="text-[#A30D2D]">*</span>
                            </label>
                            <input
                              type="text"
                              required
                              value={formData.name}
                              onChange={(e) =>
                                setFormData({ ...formData, name: e.target.value })
                              }
                              placeholder="Enter Name"
                              className={inputCls}
                            />
                          </div>

                          <div>
                            <label className={labelCls}>
                              Date of Birth <span className="text-[#A30D2D]">*</span>
                            </label>
                            <input
                              type="date"
                              required
                              value={formData.dob}
                              onChange={(e) =>
                                setFormData({ ...formData, dob: e.target.value })
                              }
                              className={inputCls}
                            />
                          </div>

                          <div>
                            <label className={labelCls}>
                              Contact No. <span className="text-[#A30D2D]">*</span>
                            </label>
                            <input
                              type="tel"
                              required
                              value={formData.contact}
                              onChange={(e) =>
                                setFormData({ ...formData, contact: e.target.value })
                              }
                              placeholder="Enter Contact No."
                              className={inputCls}
                            />
                          </div>

                          <div>
                            <label className={labelCls}>
                              Highest Qualification (HSC/UG/PG/Diploma){" "}
                              <span className="text-[#A30D2D]">*</span>
                            </label>
                            <input
                              type="text"
                              required
                              value={formData.qualification}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  qualification: e.target.value,
                                })
                              }
                              placeholder="e.g. B.Tech CSE / MCA"
                              className={inputCls}
                            />
                          </div>

                          <div className="sm:col-span-2">
                            <label className={labelCls}>
                              Address <span className="text-[#A30D2D]">*</span>
                            </label>
                            <input
                              type="text"
                              required
                              value={formData.address}
                              onChange={(e) =>
                                setFormData({ ...formData, address: e.target.value })
                              }
                              placeholder="Enter Residential Address"
                              className={inputCls}
                            />
                          </div>

                          <div>
                            <label className={labelCls}>Current Employment</label>
                            <input
                              type="text"
                              value={formData.currentEmployment}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  currentEmployment: e.target.value,
                                })
                              }
                              placeholder="e.g. Fresher / Organization Name"
                              className={inputCls}
                            />
                          </div>

                          <div>
                            <label className={labelCls}>
                              If yes, for how many months?
                            </label>
                            <input
                              type="number"
                              min="0"
                              value={formData.experienceMonths}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  experienceMonths: e.target.value,
                                })
                              }
                              placeholder="Experience in Months"
                              className={inputCls}
                            />
                          </div>

                          <div className="sm:col-span-2">
                            <label className={labelCls}>
                              Upload Resume / CV (.pdf, .doc, .docx){" "}
                              <span className="text-[#A30D2D]">*</span>
                            </label>
                            <label className="group flex cursor-pointer items-center justify-between gap-3 rounded-2xl border-2 border-dashed border-[#C5A15B] bg-gradient-to-r from-[#FFFCF7] to-[#FFF6DD] px-5 py-4 transition-all duration-300 hover:border-[#A30D2D] hover:bg-[#F9EDEF]/50 hover:shadow-lg">
                              <span className="inline-flex min-w-0 items-center gap-3 text-gray-600">
                                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#A30D2D]/10 transition-transform duration-300 group-hover:-translate-y-1">
                                  <Upload className="h-5 w-5 text-[#A30D2D]" />
                                </span>
                                <span className="truncate font-semibold">
                                  {formData.resumeName || "Choose Resume File"}
                                </span>
                              </span>
                              <span className="shrink-0 rounded-xl bg-gradient-to-r from-[#A30D2D] to-[#720D27] px-4 py-2 text-[11px] font-bold text-white shadow-md">
                                Browse
                              </span>
                              <input
                                type="file"
                                accept=".pdf,.doc,.docx"
                                className="sr-only"
                                onChange={(e) => {
                                  const file = e.target.files?.[0] || null;
                                  setResumeFile(file);
                                  setFormData({ ...formData, resumeName: file?.name || "" });
                                }}
                              />
                            </label>
                          </div>
                        </div>

                        <div className="pt-2">
                          <Turnstile
                            key={captchaKey}
                            siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || ""}
                            onSuccess={setTurnstileToken}
                            onExpire={() => setTurnstileToken("")}
                            onError={() => setTurnstileToken("")}
                          />
                        </div>

                        <button
                          type="submit"
                          disabled={submitting}
                          className="group mt-3 inline-flex w-full cursor-pointer items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-[#8A0A22] via-[#A30D2D] to-[#640619] px-6 py-4 text-xs font-extrabold uppercase tracking-wider text-white shadow-[0_14px_40px_-12px_rgba(163,13,45,0.8)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_-12px_rgba(163,13,45,0.95)]"
                        >
                          <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                          {submitting ? "Submitting Application..." : "Submit Application"}
                        </button>
                      </form>
                    )}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================= JOB DESCRIPTION MODAL ================= */}
      {selectedJob && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#12020a]/85 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedJob(null)}
        >
          <div
            className="c-zoom relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-[2rem] border-2 border-[#E6C677]/60 bg-white shadow-[0_30px_100px_-20px_rgba(230,198,119,0.5)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* gradient header */}
            <div className="relative overflow-hidden bg-gradient-to-br from-[#2A050F] via-[#720D27] to-[#A30D2D] px-6 pb-7 pt-8 text-white sm:px-8">
              <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#E6C677]/30 blur-3xl" />
              <button
                type="button"
                onClick={() => setSelectedJob(null)}
                aria-label="Close modal"
                className="absolute right-5 top-5 z-10 cursor-pointer rounded-full border border-white/30 bg-black/30 p-2 text-white transition-all duration-300 hover:rotate-90 hover:bg-white/20"
              >
                <X className="h-5 w-5" />
              </button>

              <span className="relative inline-flex items-center gap-1.5 rounded-full border border-[#E6C677]/50 bg-[#E6C677]/15 px-3 py-1 text-[11px] font-bold text-[#F7E3A8] backdrop-blur-md">
                <Briefcase className="h-3 w-3" />
                {selectedJob.department}
              </span>
              <h3 className="relative mt-3 pr-10 font-serif text-2xl font-black sm:text-3xl">
                {selectedJob.title}
              </h3>
              <p className="relative mt-2 text-xs leading-relaxed text-white/85">
                {selectedJob.summary}
              </p>
            </div>

            <div className="p-6 sm:p-8">
              <div className="space-y-3">
                <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#12395B]">
                  <span className="h-4 w-1 rounded-full bg-gradient-to-b from-[#A30D2D] to-[#E6C677]" />
                  Key Responsibilities
                </p>
                <ul className="space-y-2 text-xs leading-relaxed text-gray-700">
                  {(Array.isArray(selectedJob.responsibilities) ? selectedJob.responsibilities : []).map((r, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 rounded-xl bg-[#FAF8F8] p-3"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#A30D2D] text-[10px] font-bold text-white">
                        {idx + 1}
                      </span>
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 space-y-2 rounded-2xl border border-[#C5A15B]/40 bg-gradient-to-br from-[#FFF9EC] to-white p-5 text-xs">
                <p>
                  <strong>Job Type:</strong> {selectedJob.employmentType}
                </p>
                <p>
                  <strong>Qualification:</strong> {selectedJob.qualification}
                </p>
                <p>
                  <strong>Experience:</strong> {selectedJob.experience}
                </p>
                {selectedJob.salary && (
                  <p>
                    <strong>Salary:</strong> {selectedJob.salary}
                  </p>
                )}
                {selectedJob.benefits && (
                  <p>
                    <strong>Benefits &amp; Schedule:</strong> {selectedJob.benefits}
                  </p>
                )}
              </div>

              <div className="mt-7 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedJob(null)}
                  className="cursor-pointer rounded-2xl border-2 border-gray-200 px-5 py-2.5 text-xs font-bold text-gray-700 transition-all duration-300 hover:border-[#12395B] hover:bg-gray-50"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => handleApplyFromModal(selectedJob)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-gradient-to-r from-[#8A0A22] to-[#640619] px-6 py-2.5 text-xs font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-8px_rgba(163,13,45,0.7)]"
                >
                  Apply for this Role <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}