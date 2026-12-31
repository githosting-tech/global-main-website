"use client";

import { useState } from "react";
import { Turnstile } from "@marsidev/react-turnstile";
import {
  ShieldCheck,
  FileCheck2,
  Upload,
  CheckCircle2,
  AlertCircle,
  Phone,
  Mail,
  Send,
  ClipboardList,
  FileText,
} from "lucide-react";
import { tcsInvigilatorData } from "@/lib/data/extraPagesData";
import CompactPageHero from "@/components/common/CompactPageHero";

/* ---------- Label ---------- */
function Label({ children, required }) {
  return (
    <label className="mb-2 block text-[11px] font-extrabold uppercase tracking-wider text-[#12395B]">
      {children} {required && <span className="text-[#A30D2D]">*</span>}
    </label>
  );
}

/* ---------- Segmented radio group (same radio inputs & names) ---------- */
function Segmented({ name, options, value, onPick }) {
  return (
    <div className="grid grid-flow-col auto-cols-fr gap-2 rounded-2xl border-2 border-gray-200 bg-[#F3F6FA] p-1.5">
      {options.map((opt) => {
        const active = value === opt;
        return (
          <label
            key={opt}
            className={`relative flex cursor-pointer items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs font-extrabold transition-all duration-300 ${active
                ? "bg-gradient-to-r from-[#12395B] to-[#1c527f] text-[#F7E3A8] shadow-lg"
                : "text-gray-600 hover:bg-white hover:shadow"
              }`}
          >
            <input
              type="radio"
              name={name}
              checked={active}
              onChange={() => onPick(opt)}
              className="sr-only"
            />
            <span
              className={`flex h-4 w-4 items-center justify-center rounded-full border-2 ${active ? "border-[#F7E3A8]" : "border-gray-300"
                }`}
            >
              {active && <span className="h-2 w-2 rounded-full bg-[#F7E3A8]" />}
            </span>
            <span>{opt}</span>
          </label>
        );
      })}
    </div>
  );
}

export default function TcsInvigilatorClient() {
  const [form, setForm] = useState({
    name: "",
    dob: "",
    phone: "",
    address: "",
    qualification: "",
    currentEmployment: "",
    gender: "",
    maritalStatus: "",
    hasExperience: "No",
    experienceMonths: "",
    panFile: null,
    aadharFile: null,
    bankStatementFile: null,
  });
  const [error, setError] = useState("");
  const [validatedSummary, setValidatedSummary] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [captchaKey, setCaptchaKey] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submission, setSubmission] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (
      !form.name.trim() ||
      !form.dob.trim() ||
      !form.phone.trim() ||
      !form.address.trim() ||
      !form.qualification.trim() ||
      !form.currentEmployment.trim()
    ) {
      setError("Please fill in all required personal, address, qualification, and employment fields.");
      return;
    }
    if (!/^[0-9+\-\s]{10,15}$/.test(form.phone.trim())) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }
    if (!form.gender || !form.maritalStatus) {
      setError("Please select both Gender and Marital Status.");
      return;
    }
    if (form.hasExperience === "Yes" && !String(form.experienceMonths).trim()) {
      setError("Please enter your prior online exam invigilation experience in months.");
      return;
    }
    if ((!form.panFile && !submission?.documents?.pan) ||
        (!form.aadharFile && !submission?.documents?.aadhaar) ||
        (!form.bankStatementFile && !submission?.documents?.bank)) {
      setError("Please attach all 3 required documents: PAN Card, Aadhaar Card, and Bank Statement.");
      return;
    }
    if (!turnstileToken) {
      setError("Please complete the security verification.");
      return;
    }
    if (form.hasExperience === "Yes" &&
        (!/^\d+$/.test(String(form.experienceMonths)) ||
         Number(form.experienceMonths) > 600)) {
      setError("Please enter valid experience months (0–600).");
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = new FormData();
      payload.append("name", form.name.trim());
      payload.append("dob", form.dob);
      payload.append("phone", form.phone.trim());
      payload.append("address", form.address.trim());
      payload.append("qualification", form.qualification.trim());
      payload.append("currentEmployment", form.currentEmployment.trim());
      payload.append("gender", form.gender);
      payload.append("maritalStatus", form.maritalStatus);
      payload.append("hasExperience", form.hasExperience);
      payload.append("experienceMonths", form.hasExperience === "Yes" ? form.experienceMonths : "");
      if (form.panFile) payload.append("panFile", form.panFile);
      if (form.aadharFile) payload.append("aadharFile", form.aadharFile);
      if (form.bankStatementFile) payload.append("bankStatementFile", form.bankStatementFile);
      if (submission?.recordId) {
        payload.append("recordId", String(submission.recordId));
        payload.append("referenceId", submission.referenceId);
        payload.append("editToken", submission.editToken);
      }
      payload.append("token", turnstileToken);

      const response = await fetch("/api/tcs-invigilators/submit", {
        method: "POST",
        body: payload,
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.success) {
        setTurnstileToken("");
        setCaptchaKey((value) => value + 1);
        setError(result.message || "Unable to submit the form. Please try again.");
        return;
      }

      setSubmission(result);
      setValidatedSummary(true);
      setTurnstileToken("");
      setError("");
    } catch (submitError) {
      console.error("TCS invigilator submission error:", submitError);
      setTurnstileToken("");
      setCaptchaKey((value) => value + 1);
      setError(submitError.message || "Unable to submit the form. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  const inputCls =
    "w-full rounded-2xl border-2 border-gray-200 bg-[#F3F6FA] px-4 py-3 text-xs outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-[#12395B] focus:bg-white focus:shadow-[0_0_0_4px_rgba(18,57,91,0.12)] disabled:cursor-not-allowed disabled:opacity-50";

  /* ---------- Question-palette progress (derived from form state) ---------- */
  const filled = (v) =>
    v instanceof File ? Boolean(v.name) : String(v || "").trim() !== "";
  const palette = [
    filled(form.name),
    filled(form.dob),
    filled(form.phone),
    filled(form.qualification),
    filled(form.address),
    filled(form.currentEmployment),
    filled(form.gender),
    filled(form.maritalStatus),
    filled(form.panFile || submission?.documents?.pan?.filename),
    filled(form.aadharFile || submission?.documents?.aadhaar?.filename),
    filled(form.bankStatementFile || submission?.documents?.bank?.filename),
  ];
  const doneCount = palette.filter(Boolean).length;
  const percent = Math.round((doneCount / palette.length) * 100);

  const uploads = [
    { key: "panFile", label: "Upload PAN Card" },
    { key: "aadharFile", label: "Upload Aadhaar Card" },
    { key: "bankStatementFile", label: "Upload Bank Statement" },
  ];

  const summaryRows = [
    ["Candidate Name", form.name],
    ["DOB", form.dob],
    ["Mobile No.", form.phone],
    ["Qualification", form.qualification],
    ["Gender / Marital Status", `${form.gender} • ${form.maritalStatus}`],
    [
      "Global Invigilation Exp.",
      form.hasExperience === "Yes" ? `Yes (${form.experienceMonths} months)` : "No",
    ],
  ];

  return (
    <>
      <CompactPageHero
        breadcrumbs={[
          { label: "Admissions", href: "/admissions" },
          { label: "TCS Invigilator" },
        ]}
        badge="Examination Cell"
        title="TCS iON Invigilator"
        subtitle={tcsInvigilatorData.subtitle}
        watermark="TCS ION"
        pillText="Exam Center"
        cardEyebrow="Authorized Center"
        cardTitle="Invigilator Onboarding"
        iconName="ClipboardList"
        highlights={[
          {
            value: String(tcsInvigilatorData.requiredDocuments.length),
            label: "Documents",
          },
          {
            value: String(tcsInvigilatorData.guidelines.length),
            label: "Guidelines",
          },
          { value: "Jabalpur", label: "Center" },
        ]}
        bottomEdgeColor="text-[#EEF3F8]"
      />
      <section className="relative overflow-hidden bg-[#EEF3F8] py-14 text-[#242126] lg:py-20">
        <style>{`
        @keyframes tcFadeUp { from{opacity:0; transform:translateY(24px)} to{opacity:1; transform:translateY(0)} }
        @keyframes tcZoom { from{opacity:0; transform:scale(.96) translateY(10px)} to{opacity:1; transform:scale(1) translateY(0)} }
        @keyframes tcBlink { 0%,100%{opacity:1} 50%{opacity:.25} }
        @keyframes tcPrint { from{clip-path:inset(0 0 100% 0)} to{clip-path:inset(0 0 0 0)} }
        @keyframes tcSlide { 0%{background-position:0 0} 100%{background-position:40px 0} }
        .tc-fadeup{animation:tcFadeUp .8s ease-out both}
        .tc-zoom{animation:tcZoom .3s ease-out both}
        .tc-blink{animation:tcBlink 1.4s ease-in-out infinite}
        .tc-ticket{animation:tcPrint .9s ease-out both}
        .tc-grid{
          background-image:
            linear-gradient(rgba(18,57,91,.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(18,57,91,.05) 1px, transparent 1px);
          background-size:28px 28px;
        }
        .tc-bar{
          background-image:repeating-linear-gradient(45deg,rgba(255,255,255,.25) 0 10px,transparent 10px 20px);
          background-size:40px 40px; animation:tcSlide 1.2s linear infinite;
        }
        .tc-barcode{
          background-image:repeating-linear-gradient(90deg,#12395B 0 2px,transparent 2px 4px,#12395B 4px 5px,transparent 5px 9px,#12395B 9px 12px,transparent 12px 14px,#12395B 14px 15px,transparent 15px 19px);
        }
      `}</style>

        {/* Background */}
        <div className="tc-grid pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute -left-24 top-10 h-96 w-96 rounded-full bg-[#12395B]/15 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-10 h-96 w-96 rounded-full bg-[#E6C677]/30 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            {/* ================= LEFT SIDEBAR ================= */}
            <aside className="tc-fadeup space-y-7 lg:sticky lg:top-6 lg:col-span-5">
              {/* Checklist */}
              <div className="relative overflow-hidden rounded-[2rem] border-2 border-[#12395B] bg-white shadow-[8px_8px_0_0_#12395B]">
                <div className="flex items-center gap-2 bg-gradient-to-r from-[#07162a] via-[#12395B] to-[#07162a] px-6 py-3">
                  <span className="h-3 w-3 rounded-full bg-[#A30D2D]" />
                  <span className="h-3 w-3 rounded-full bg-[#E6C677]" />
                  <span className="h-3 w-3 rounded-full bg-emerald-400" />
                  <span className="ml-3 text-[10px] font-extrabold uppercase tracking-[0.25em] text-white/70">
                    Checklist
                  </span>
                </div>

                <div className="space-y-5 p-6 sm:p-7">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#A30D2D]/20 bg-[#F9EDEF] px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#A30D2D]">
                    <ClipboardList className="h-3.5 w-3.5" />
                    Required Documents
                  </div>
                  <h2 className="font-serif text-2xl font-black text-[#12395B]">
                    Document Upload Checklist
                  </h2>
                  <div className="h-1 w-20 rounded-full bg-gradient-to-r from-[#A30D2D] to-[#E6C677]" />

                  <div className="space-y-3">
                    {tcsInvigilatorData.requiredDocuments.map((doc, i) => (
                      <div
                        key={doc.name}
                        className="group relative flex items-start gap-4 overflow-hidden rounded-2xl border border-gray-100 bg-[#F3F6FA] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#C5A15B] hover:bg-white hover:shadow-lg"
                      >
                        <span className="absolute left-0 top-0 h-full w-1 origin-top scale-y-0 bg-gradient-to-b from-[#A30D2D] to-[#E6C677] transition-transform duration-300 group-hover:scale-y-100" />
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#12395B] to-[#1c527f] text-[#F7E3A8] shadow-md transition-transform duration-300 group-hover:rotate-6">
                          <FileCheck2 className="h-5 w-5" />
                        </span>
                        <div>
                          <p className="text-xs font-black text-[#242126]">
                            <span className="mr-1.5 font-serif text-[#A30D2D]">
                              {String(i + 1).padStart(2, "0")}
                            </span>
                            {doc.name}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-[#77727A]">
                            {doc.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Guidelines */}
              <div className="relative overflow-hidden rounded-[2rem] border-2 border-[#E6C677]/60 bg-gradient-to-br from-[#2A050F] via-[#720D27] to-[#8A0A22] p-6 text-white shadow-[0_30px_70px_-25px_rgba(114,13,39,0.8)] sm:p-7">
                <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-[#E6C677]/30 blur-3xl" />

                <h3 className="relative flex items-center gap-3 font-serif text-lg font-black text-[#F7E3A8]">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E6C677]/50 bg-[#E6C677]/15 shadow-[0_0_30px_-5px_rgba(230,198,119,0.6)]">
                    <ShieldCheck className="h-5 w-5" />
                  </span>
                  Invigilation Reporting Guidelines
                </h3>

                <ul className="relative mt-5 space-y-2.5 text-xs leading-relaxed text-white/90">
                  {tcsInvigilatorData.guidelines.map((g, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/10 p-3 backdrop-blur-md transition-colors hover:bg-white/20"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F7E3A8] text-[10px] font-black text-[#640619]">
                        {i + 1}
                      </span>
                      <span>{g}</span>
                    </li>
                  ))}
                </ul>

                <div className="relative mt-5 space-y-2.5 border-t border-white/15 pt-5 text-xs">
                  <p className="flex items-center gap-3 rounded-2xl border border-white/15 bg-black/20 p-3">
                    <Phone className="h-4 w-4 shrink-0 text-[#F7E3A8]" />
                    <span>Exam Center Helpline: +91-9575300122</span>
                  </p>
                  <p className="flex items-center gap-3 rounded-2xl border border-white/15 bg-black/20 p-3">
                    <Mail className="h-4 w-4 shrink-0 text-[#F7E3A8]" />
                    <span>mail@global.org.in</span>
                  </p>
                </div>
              </div>
            </aside>

            {/* ================= RIGHT PANEL ================= */}
            <div className="tc-fadeup lg:col-span-7" style={{ animationDelay: "0.15s" }}>
              <div className="relative">
                <div className="absolute -inset-1 rounded-[2.4rem] bg-gradient-to-br from-[#E6C677] via-[#A30D2D]/50 to-[#12395B] opacity-30 blur-xl" />

                <div className="relative overflow-hidden rounded-[2rem] border-2 border-[#12395B] bg-white shadow-[10px_10px_0_0_#C5A15B]">
                  {validatedSummary ? (
                    /* ============ ADMIT-CARD STYLE SUMMARY ============ */
                    <div className="space-y-7 p-6 sm:p-10">
                      <div className="flex items-start gap-4 rounded-2xl border border-amber-300 bg-gradient-to-r from-amber-50 to-yellow-50 p-5 text-xs text-amber-950 shadow-sm">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-amber-100">
                          <CheckCircle2 className="h-6 w-6 text-amber-600" />
                        </span>
                        <div>
                          <p className="text-sm font-black">
                            {submission?.emailStatus === "sent"
                              ? "Application Submitted Successfully"
                              : "Application Saved Successfully"}
                          </p>
                          <p className="mt-1 leading-relaxed">
                            Your TCS iON Invigilator application has been received.
                            Reference ID: <strong>{submission?.referenceId}</strong>.
                            {submission?.emailStatus === "sent"
                              ? " The Examination Cell notification has been sent."
                              : " Your application is saved, but the notification email could not be sent. The Examination Cell can still process your application."}
                          </p>
                        </div>
                      </div>

                      {/* Ticket */}
                      <div className="tc-ticket relative">
                        <div className="relative overflow-hidden rounded-3xl border-2 border-[#12395B]/25 bg-gradient-to-br from-white via-[#FFFCF7] to-[#FFF6DD] shadow-xl">
                          {/* ticket header */}
                          <div className="relative flex items-center justify-between gap-3 bg-gradient-to-r from-[#07162a] via-[#12395B] to-[#07162a] px-6 py-4 text-white">
                            <div className="flex items-center gap-3">
                              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E6C677]/50 bg-[#E6C677]/15 text-[#F7E3A8]">
                                <FileText className="h-5 w-5" />
                              </span>
                              <span className="font-serif text-lg font-black text-[#F7E3A8] sm:text-xl">
                                {form.name}
                              </span>
                            </div>
                            <span className="inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-wider text-emerald-300">
                              <span className="tc-blink h-2 w-2 rounded-full bg-emerald-400" />
                              <CheckCircle2 className="h-4 w-4" />
                            </span>
                          </div>

                          {/* notches */}
                          <span className="absolute -left-3 top-[calc(100%-5.5rem)] h-6 w-6 rounded-full border-2 border-[#12395B]/25 bg-white" />
                          <span className="absolute -right-3 top-[calc(100%-5.5rem)] h-6 w-6 rounded-full border-2 border-[#12395B]/25 bg-white" />

                          <dl className="grid grid-cols-1 gap-3 p-6 text-xs sm:grid-cols-2">
                            {summaryRows.map(([k, v]) => (
                              <div
                                key={k}
                                className="rounded-2xl border border-gray-100 bg-white p-3.5 shadow-sm"
                              >
                                <dt className="text-[10px] font-extrabold uppercase tracking-wider text-[#A30D2D]">
                                  {k}
                                </dt>
                                <dd className="mt-1 break-words font-bold text-[#242126]">
                                  {v}
                                </dd>
                              </div>
                            ))}
                            <div className="rounded-2xl border border-gray-100 bg-white p-3.5 shadow-sm sm:col-span-2">
                              <dt className="text-[10px] font-extrabold uppercase tracking-wider text-[#A30D2D]">
                                Attached Documents
                              </dt>
                              <dd className="mt-1 break-words font-bold text-[#242126]">
                                PAN: {form.panFile?.name || submission?.documents?.pan?.filename} • Aadhaar: {form.aadharFile?.name || submission?.documents?.aadhaar?.filename} •
                                Bank: {form.bankStatementFile?.name || submission?.documents?.bank?.filename}
                              </dd>
                            </div>
                          </dl>

                          {/* tear line + barcode */}
                          <div className="border-t-2 border-dashed border-[#12395B]/25 px-6 py-5">
                            <div className="tc-barcode h-12 w-full rounded-sm opacity-80" />
                          </div>
                        </div>
                      </div>

                      {submission?.editToken && !submission?.isUpdate && (
                        <button
                          type="button"
                          onClick={() => { setValidatedSummary(false); setTurnstileToken(""); setCaptchaKey((value) => value + 1); }}
                          className="cursor-pointer rounded-2xl border-2 border-[#12395B] bg-[#F7E3A8] px-6 py-3 text-xs font-extrabold text-[#12395B] shadow-[4px_4px_0_0_#12395B] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_#12395B]"
                        >
                          Edit Form Details
                        </button>
                      )}
                    </div>
                  ) : (
                    /* ============ FORM ============ */
                    <form onSubmit={handleSubmit} noValidate>
                      {/* Exam console top bar */}
                      <div className="flex flex-wrap items-center justify-between gap-3 bg-gradient-to-r from-[#07162a] via-[#12395B] to-[#07162a] px-6 py-4 text-white sm:px-10">
                        <div className="flex items-center gap-3">
                          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E6C677]/50 bg-[#E6C677]/15 text-[#F7E3A8]">
                            <ClipboardList className="h-5 w-5" />
                          </span>
                          <span className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-[#F7E3A8]">
                            TCS iON
                          </span>
                        </div>
                        <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[11px] font-bold">
                          <span className="tc-blink h-2 w-2 rounded-full bg-emerald-400" />
                          {doneCount}/{palette.length}
                        </span>
                      </div>

                      <div className="space-y-8 p-6 sm:p-10">
                        <div>
                          <h2 className="font-serif text-3xl font-black text-[#12395B]">
                            TCS iON Invigilator Form
                          </h2>
                          <div className="mt-3 h-1 w-24 rounded-full bg-gradient-to-r from-[#A30D2D] via-[#E6C677] to-[#12395B]" />
                          <p className="mt-3 text-xs text-[#77727A] sm:text-sm">
                            Complete all fields accurately as per government
                            identity documents.
                          </p>
                        </div>

                        {/* Question palette */}
                        <div className="space-y-4 rounded-3xl border-2 border-[#12395B]/15 bg-gradient-to-br from-[#F3F6FA] to-[#FFF9EC] p-5">
                          <div className="flex flex-wrap gap-2">
                            {palette.map((ok, i) => (
                              <span
                                key={i}
                                className={`flex h-9 w-9 items-center justify-center rounded-lg text-xs font-black transition-all duration-500 ${ok
                                    ? "scale-100 bg-emerald-500 text-white shadow-md"
                                    : "scale-95 border-2 border-gray-200 bg-white text-gray-400"
                                  }`}
                                style={{
                                  clipPath:
                                    "polygon(0 0,100% 0,100% 75%,75% 100%,0 100%)",
                                }}
                              >
                                {i + 1}
                              </span>
                            ))}
                          </div>
                          <div>
                            <div className="mb-1.5 flex items-center justify-between text-[10px] font-extrabold uppercase tracking-wider text-[#12395B]">
                              <span>Required fields completed</span>
                              <span className="text-[#A30D2D]">{percent}%</span>
                            </div>
                            <div className="h-2.5 w-full overflow-hidden rounded-full bg-gray-200">
                              <div
                                className="tc-bar h-full rounded-full bg-gradient-to-r from-[#A30D2D] via-[#E6C677] to-emerald-500 transition-all duration-700"
                                style={{ width: `${percent}%` }}
                              />
                            </div>
                          </div>
                        </div>

                        {error && (
                          <div
                            role="alert"
                            className="tc-zoom flex items-start gap-3 rounded-2xl border border-rose-200 bg-gradient-to-r from-rose-50 to-red-50 px-4 py-3.5 text-xs text-rose-800 shadow-sm"
                          >
                            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                            <span>{error}</span>
                          </div>
                        )}

                        <div className="grid grid-cols-1 gap-5 text-xs sm:grid-cols-2">
                          <div>
                            <Label required>Name</Label>
                            <input
                              type="text"
                              required
                              value={form.name}
                              onChange={(e) => setForm({ ...form, name: e.target.value })}
                              placeholder="Enter Name"
                              className={inputCls}
                            />
                          </div>

                          <div>
                            <Label required>DOB</Label>
                            <input
                              type="date"
                              required
                              value={form.dob}
                              onChange={(e) => setForm({ ...form, dob: e.target.value })}
                              className={inputCls}
                            />
                          </div>

                          <div>
                            <Label required>Contact No.</Label>
                            <input
                              type="tel"
                              required
                              value={form.phone}
                              onChange={(e) => setForm({ ...form, phone: e.target.value })}
                              placeholder="Mobile No*"
                              className={inputCls}
                            />
                          </div>

                          <div>
                            <Label required>
                              Highest Qualification (HSC/UG/PG/Diploma)
                            </Label>
                            <input
                              type="text"
                              required
                              value={form.qualification}
                              onChange={(e) =>
                                setForm({ ...form, qualification: e.target.value })
                              }
                              placeholder="Enter Qualification"
                              className={inputCls}
                            />
                          </div>

                          <div className="sm:col-span-2">
                            <Label required>Address</Label>
                            <input
                              type="text"
                              required
                              value={form.address}
                              onChange={(e) =>
                                setForm({ ...form, address: e.target.value })
                              }
                              placeholder="Enter Address"
                              className={inputCls}
                            />
                          </div>

                          <div className="sm:col-span-2">
                            <Label required>Current Employment</Label>
                            <input
                              type="text"
                              required
                              value={form.currentEmployment}
                              onChange={(e) =>
                                setForm({ ...form, currentEmployment: e.target.value })
                              }
                              placeholder="Enter Current Employment / Student / Unemployed"
                              className={inputCls}
                            />
                          </div>

                          {/* Gender */}
                          <div>
                            <Label required>Gender</Label>
                            <Segmented
                              name="gender"
                              options={["Male", "Female"]}
                              value={form.gender}
                              onPick={(g) => setForm({ ...form, gender: g })}
                            />
                          </div>

                          {/* Marital Status */}
                          <div>
                            <Label required>Marital Status</Label>
                            <Segmented
                              name="maritalStatus"
                              options={["Married", "Unmarried"]}
                              value={form.maritalStatus}
                              onPick={(m) => setForm({ ...form, maritalStatus: m })}
                            />
                          </div>

                          {/* Experience */}
                          <div>
                            <Label>Online Exam Invigilator experience at Global?</Label>
                            <Segmented
                              name="hasExperience"
                              options={["Yes", "No"]}
                              value={form.hasExperience}
                              onPick={(opt) => setForm({ ...form, hasExperience: opt })}
                            />
                          </div>

                          <div>
                            <Label>If yes, then for how many months?</Label>
                            <input
                              type="number"
                              min="0"
                              disabled={form.hasExperience !== "Yes"}
                              value={form.experienceMonths}
                              onChange={(e) =>
                                setForm({ ...form, experienceMonths: e.target.value })
                              }
                              placeholder="Enter Experience Months"
                              className={inputCls}
                            />
                          </div>

                          {/* File Uploads */}
                          {uploads.map((f) => (
                            <div key={f.key} className="sm:col-span-2">
                              <Label required>{f.label}</Label>
                              <label className="group flex cursor-pointer items-center justify-between gap-3 rounded-2xl border-2 border-dashed border-[#C5A15B] bg-gradient-to-r from-[#FFFCF7] to-[#FFF6DD] px-5 py-4 transition-all duration-300 hover:border-[#12395B] hover:bg-[#EEF3F8] hover:shadow-lg">
                                <span className="inline-flex min-w-0 items-center gap-3 text-gray-600">
                                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#12395B]/10 transition-transform duration-300 group-hover:-translate-y-1">
                                    {form[f.key] ? (
                                      <FileText className="h-5 w-5 text-emerald-600" />
                                    ) : (
                                      <Upload className="h-5 w-5 text-[#A30D2D]" />
                                    )}
                                  </span>
                                  <span
                                    className={`truncate text-xs font-semibold ${form[f.key] ? "text-emerald-700" : "text-gray-500"
                                      }`}
                                  >
                                    {form[f.key]?.name || (f.key === "panFile" ? submission?.documents?.pan?.filename : f.key === "aadharFile" ? submission?.documents?.aadhaar?.filename : submission?.documents?.bank?.filename) || "Choose file (.pdf, .jpg, .png)"}
                                  </span>
                                </span>
                                <span className="shrink-0 rounded-xl bg-gradient-to-r from-[#12395B] to-[#1c527f] px-4 py-2 text-[11px] font-bold text-white shadow-md">
                                  Select File
                                </span>
                                <input
                                  type="file"
                                  accept=".pdf,.jpg,.jpeg,.png"
                                  className="sr-only"
                                  onChange={(e) =>
                                    setForm({
                                      ...form,
                                      [f.key]: e.target.files?.[0] || null,
                                    })
                                  }
                                />
                              </label>
                            </div>
                          ))}
                        </div>

                        <div className="pt-2">
                          <Turnstile
                            key={captchaKey}
                            siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || ""}
                            onSuccess={(token) => {
                              setTurnstileToken(token);
                              setError("");
                            }}
                            onExpire={() => setTurnstileToken("")}
                            onError={() => setTurnstileToken("")}
                          />
                        </div>

                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="group inline-flex w-full cursor-pointer items-center justify-center gap-3 rounded-2xl border-2 border-[#12395B] bg-gradient-to-r from-[#8A0A22] via-[#A30D2D] to-[#640619] px-6 py-4 text-xs font-extrabold uppercase tracking-wider text-white shadow-[6px_6px_0_0_#12395B] transition-all duration-200 hover:-translate-y-1 hover:shadow-[9px_9px_0_0_#C5A15B] disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          <Send className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                          {isSubmitting ? (submission?.recordId ? "Updating Application..." : "Submitting Application...") : (submission?.recordId ? "Update Invigilator Form" : "Submit Invigilator Form")}
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}