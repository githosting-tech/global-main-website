"use client";


import { useState, useRef, useEffect } from "react";
import {
  ShieldCheck,
  Building2,
  UserCheck,
  FileUp,
  AlertCircle,
  CheckCircle2,
  Phone,
  Mail,
  MapPin,
  Send,
  Printer,
  Upload,
  FileText,
} from "lucide-react";
import { studentVerificationData } from "@/lib/data/extraPagesData";
import CompactPageHero from "@/components/common/CompactPageHero";
import { Turnstile } from "@marsidev/react-turnstile";

/* ---------- Field wrapper (label + control) ---------- */
function Field({ label, required, className = "", children }) {
  return (
    <div className={className}>
      <label className="mb-2 block text-[11px] font-extrabold uppercase tracking-wider text-[#12395B]">
        {label} {required && <span className="text-[#A30D2D]">*</span>}
      </label>
      {children}
    </div>
  );
}

/* ---------- Section header (folder tab) ---------- */
function SectionHead({ icon: Icon, title, done }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b-2 border-dashed border-[#C5A15B]/40 pb-4">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#12395B] to-[#1c527f] text-[#F7E3A8] shadow-lg">
          <Icon className="h-5 w-5" />
        </span>
        <h2 className="font-serif text-xl font-black text-[#12395B] sm:text-2xl">
          {title}
        </h2>
      </div>
      <span
        className={`inline-flex h-8 w-8 items-center justify-center rounded-full border-2 transition-all duration-500 ${
          done
            ? "scale-100 border-emerald-500 bg-emerald-500 text-white"
            : "scale-90 border-gray-200 bg-white text-gray-300"
        }`}
      >
        <CheckCircle2 className="h-4 w-4" />
      </span>
    </div>
  );
}

/* ---------- File drop box (keeps your original onChange logic) ---------- */
function FileDrop({ fileLabel, onChange, multiple = false, required = false }) {
  return (
    <label className="group flex cursor-pointer items-center justify-between gap-3 rounded-2xl border-2 border-dashed border-[#C5A15B] bg-gradient-to-r from-[#FFFCF7] to-[#FFF6DD] px-5 py-4 transition-all duration-300 hover:border-[#A30D2D] hover:bg-[#F9EDEF]/50 hover:shadow-lg">
      <span className="inline-flex min-w-0 items-center gap-3 text-gray-600">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#A30D2D]/10 transition-transform duration-300 group-hover:-translate-y-1">
          {fileLabel ? (
            <FileText className="h-5 w-5 text-emerald-600" />
          ) : (
            <Upload className="h-5 w-5 text-[#A30D2D]" />
          )}
        </span>
        <span
          className={`truncate text-xs font-semibold ${
            fileLabel ? "text-emerald-700" : "text-gray-500"
          }`}
        >
          {fileLabel || (multiple ? "Choose files" : "Choose file")}
        </span>
      </span>
      <span className="shrink-0 rounded-xl bg-gradient-to-r from-[#A30D2D] to-[#720D27] px-4 py-2 text-[11px] font-bold text-white shadow-md">
        Browse
      </span>
      <input
        type="file"
        accept=".pdf,.jpg,.jpeg,.png"
        multiple={multiple}
        required={required}
        onChange={onChange}
        className="sr-only"
      />
    </label>
  );
}

export default function StudentVerificationClient() {
  const [form, setForm] = useState({
    agencyName: "",
    agencyContactNumber: "",
    agencyEmail: "",
    officeAddress: "",
    agencyOtherDetails: "",
    candidateName: "",
    degreeType: "",
    courseName: "",
    studyTenure: "",
    passingYear: "",
    enrollNo: "",
    gradeObtained: "",
    backlog: "",
    studyMode: "",
    contactEmail: "",
    contactNumber: "",
    degreeCertificate: null,
    finalMarksheet: null,
    otherDocuments: [],
  });
  const [error, setError] = useState("");
  const [validated, setValidated] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");

  const [submitting, setSubmitting] = useState(false);
const [submissionResult, setSubmissionResult] = useState(null);
const [captchaKey, setCaptchaKey] = useState(0);

const successSummaryRef = useRef(null);

async function handleSubmit(e) {
  e.preventDefault();
  if (submitting) return;

  setError("");

  const requiredChecks = [
    [form.agencyName, "Company / Agency Name"],
    [form.agencyContactNumber, "Agency Contact Number"],
    [form.agencyEmail, "Agency Email ID"],
    [form.officeAddress, "Office Address"],
    [form.candidateName, "Candidate Name"],
    [form.degreeType, "Degree / Diploma"],
    [form.courseName, "Course Name"],
    [form.studyTenure, "Tenure of Study"],
    [form.passingYear, "Year of Passing"],
    [form.enrollNo, "Reg / Roll / Seat / Enrollment No."],
    [form.gradeObtained, "Class / Grade Obtained"],
    [form.backlog, "Any Backlog?"],
    [form.studyMode, "Study Mode"],
    [form.contactEmail, "Candidate Contact Email"],
    [form.contactNumber, "Candidate Contact Number"],
  ];

  for (const [value, label] of requiredChecks) {
    if (!String(value || "").trim()) {
      setError(`Please complete required field: ${label}.`);
      return;
    }
  }

  if (!form.degreeCertificate) {
    setError("Please upload Degree Certificate.");
    return;
  }

  if (!form.finalMarksheet) {
    setError("Please upload Final Year Marksheet.");
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (
    !emailRegex.test(form.agencyEmail.trim()) ||
    !emailRegex.test(form.contactEmail.trim())
  ) {
    setError("Please provide valid email addresses for both Agency and Contact Email.");
    return;
  }

  if (!turnstileToken) {
    setError("Please complete the security verification.");
    return;
  }

  try {
    setSubmitting(true);

    const formData = new FormData();

    // Text fields
    const textFields = [
      "agencyName",
      "agencyContactNumber",
      "agencyEmail",
      "officeAddress",
      "agencyOtherDetails",
      "candidateName",
      "degreeType",
      "courseName",
      "studyTenure",
      "passingYear",
      "enrollNo",
      "gradeObtained",
      "backlog",
      "studyMode",
      "contactEmail",
      "contactNumber",
    ];

    textFields.forEach((field) => {
      formData.append(field, form[field] || "");
    });

    // CAPTCHA token
    formData.append("token", turnstileToken);

    if (submissionResult?.recordId && submissionResult?.editToken) {
      formData.append("recordId", String(submissionResult.recordId));
      formData.append("editToken", submissionResult.editToken);
    }

    // Required documents
    formData.append("degreeCertificate", form.degreeCertificate);
    formData.append("finalMarksheet", form.finalMarksheet);

    // Optional documents
    form.otherDocuments.forEach((file) => {
      formData.append("otherDocuments", file);
    });

    // Submit everything to one backend API
    const response = await fetch(
      "/api/student-verification/submit",
      {
        method: "POST",
        body: formData,
      }
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
      setTurnstileToken("");
      setCaptchaKey((prev) => prev + 1);

      setError(
        result.message ||
        "Unable to submit verification request. Please try again."
      );

      return;
    }

    // Only show success after backend confirms submission
    setSubmissionResult(result);
    setValidated(true);
    setTurnstileToken("");

  } catch (error) {
    console.error("Student verification submission error:", error);

    setTurnstileToken("");
    setCaptchaKey((prev) => prev + 1);

    setError("Unable to submit your request. Please try again.");

  } finally {
    setSubmitting(false);
  }
}


useEffect(() => {
  if (validated && submissionResult) {
    requestAnimationFrame(() => {
      successSummaryRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  }
}, [validated, submissionResult]);


const handlePrint = () => {
  const printContent = document.getElementById(
    "verification-print-summary"
  );

  if (!printContent) return;

  const printWindow = window.open(
    "",
    "_blank",
    "width=900,height=700"
  );

  if (!printWindow) {
    alert("Please allow pop-ups to print the summary.");
    return;
  }

  // Copy all existing stylesheet links
  const stylesheets = Array.from(
    document.querySelectorAll('link[rel="stylesheet"]')
  )
    .map((link) => `<link rel="stylesheet" href="${link.href}">`)
    .join("");

  // Copy inline styles
  const inlineStyles = Array.from(
    document.querySelectorAll("style")
  )
    .map((style) => style.outerHTML)
    .join("");

  printWindow.document.write(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>Verification Request Summary</title>

        ${stylesheets}
        ${inlineStyles}

        <style>
          @page {
            size: A4;
            margin: 12mm;
          }

          html, body {
            margin: 0;
            padding: 0;
            background: white;
          }

          body {
            font-family: Arial, sans-serif;
          }

          #verification-print-summary {
            width: 100%;
            margin: 0;
          }

          * {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
        </style>
      </head>

      <body>
        ${printContent.outerHTML}
      </body>
    </html>
  `);

  printWindow.document.close();

  printWindow.onload = async () => {
    await printWindow.document.fonts.ready;

    const images = Array.from(
      printWindow.document.images
    );

    await Promise.all(
      images.map((img) => {
        if (img.complete) return Promise.resolve();

        return new Promise((resolve) => {
          img.onload = resolve;
          img.onerror = resolve;
        });
      })
    );

    printWindow.focus();
    printWindow.print();
    printWindow.close();
  };
};



  const inputClass =
    "w-full rounded-2xl border-2 border-gray-200 bg-[#FAF8F8] px-4 py-3 text-xs outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-[#A30D2D] focus:bg-white focus:shadow-[0_0_0_4px_rgba(163,13,45,0.1)]";

  const emailSubject = encodeURIComponent(
    `Academic Verification Request: ${form.candidateName} (${form.enrollNo})`
  );

const emailBody = encodeURIComponent(
  `AGENCY DETAILS
Company/Agency: ${form.agencyName}
Phone: ${form.agencyContactNumber}
Email: ${form.agencyEmail}
Office Address: ${form.officeAddress}
Notes: ${form.agencyOtherDetails || "N/A"}

CANDIDATE DETAILS
Candidate Name: ${form.candidateName}
Degree/Diploma: ${form.degreeType}
Course: ${form.courseName}
Tenure: ${form.studyTenure}
Passing Year: ${form.passingYear}
Enrollment/Roll No: ${form.enrollNo}
Class/Grade: ${form.gradeObtained}
Backlog: ${form.backlog}
Study Mode: ${form.studyMode}
Contact Email: ${form.contactEmail}
Contact Phone: ${form.contactNumber}

ATTACHED FILES
Degree Certificate: ${form.degreeCertificate?.name || "Not uploaded"}
Final Marksheet: ${form.finalMarksheet?.name || "Not uploaded"}
Other Documents: ${
    form.otherDocuments.map((file) => file.name).join(", ") || "None"
  }

(Please attach the scanned documents to this email.)`
);


  /* ---------- Progress (derived from the form state) ---------- */
  const filled = (v) => String(v || "").trim() !== "";
  const agencyDone = [
    form.agencyName,
    form.agencyContactNumber,
    form.agencyEmail,
    form.officeAddress,
  ].every(filled);
  const candidateDone = [
    form.candidateName,
    form.degreeType,
    form.courseName,
    form.studyTenure,
    form.passingYear,
    form.enrollNo,
    form.gradeObtained,
    form.backlog,
    form.studyMode,
    form.contactEmail,
    form.contactNumber,
  ].every(filled);
  const docsDone = Boolean(
  form.degreeCertificate && form.finalMarksheet
);

  const requiredValues = [
    form.agencyName,
    form.agencyContactNumber,
    form.agencyEmail,
    form.officeAddress,
    form.candidateName,
    form.degreeType,
    form.courseName,
    form.studyTenure,
    form.passingYear,
    form.enrollNo,
    form.gradeObtained,
    form.backlog,
    form.studyMode,
    form.contactEmail,
    form.contactNumber,
    Boolean(form.degreeCertificate),
    Boolean(form.finalMarksheet),
  ];
  const percent = Math.round(
    (requiredValues.filter(filled).length / requiredValues.length) * 100
  );

  const steps = [
    { title: "Agency Information", icon: Building2, done: agencyDone },
    { title: "Student / Candidate Details", icon: UserCheck, done: candidateDone },
    { title: "Document Upload", icon: FileUp, done: docsDone },
  ];

  const summaryRows = [
    ["Agency", form.agencyName],
    ["Agency Email", form.agencyEmail],
    ["Candidate", form.candidateName],
    ["Enrollment / Roll No", form.enrollNo],
    ["Degree / Course", `${form.degreeType} — ${form.courseName}`],
    ["Passing Year / Tenure", `${form.passingYear} (${form.studyTenure})`],
    ["Grade / Backlog", `${form.gradeObtained} • Backlog: ${form.backlog}`],
    ["Study Mode", form.studyMode],
  ];

  return (
    <>
      <CompactPageHero
        breadcrumbs={[
          { label: "Admissions", href: "/admissions" },
          { label: "Student Verification" },
        ]}
        badge="Registrar & Examination Cell"
        title="Student Verification"
        subtitle={studentVerificationData.subtitle}
        watermark="VERIFY"
        pillText="Official Portal"
        cardEyebrow="Academic Records"
        cardTitle="Credential Verification"
        iconName="ShieldCheck"
        highlights={[
          { value: "3 Steps", label: "Form Flow" },
          { value: "RGPV", label: "Tech Records" },
          { value: "RDVV", label: "MBA Records" },
        ]}
        bottomEdgeColor="text-[#F7F9FC]"
      />
      <section className="relative overflow-hidden bg-[#F7F9FC] py-14 text-[#242126] lg:py-20">
      <style>{`
        @keyframes svFadeUp { from{opacity:0; transform:translateY(24px)} to{opacity:1; transform:translateY(0)} }
        @keyframes svStamp { 0%{opacity:0; transform:rotate(-18deg) scale(2.2)} 60%{opacity:1; transform:rotate(-12deg) scale(.92)} 100%{opacity:.95; transform:rotate(-12deg) scale(1)} }
        @keyframes svHolo { 0%{background-position:0% 50%} 100%{background-position:200% 50%} }
        @keyframes svScan { 0%{top:0; opacity:0} 15%{opacity:1} 85%{opacity:1} 100%{top:100%; opacity:0} }
        @keyframes svZoom { from{opacity:0; transform:scale(.96) translateY(10px)} to{opacity:1; transform:scale(1) translateY(0)} }
        .sv-fadeup{animation:svFadeUp .8s ease-out both}
        .sv-zoom{animation:svZoom .3s ease-out both}
        .sv-stamp{animation:svStamp .7s cubic-bezier(.2,.8,.2,1) .25s both}
        .sv-holo{
          background-image:linear-gradient(115deg,rgba(247,227,168,.0) 20%,rgba(247,227,168,.35) 35%,rgba(163,13,45,.0) 50%,rgba(18,57,91,.3) 65%,rgba(247,227,168,.0) 80%);
          background-size:200% 100%; animation:svHolo 6s linear infinite;
        }
        .sv-scan{position:absolute; left:0; right:0; height:2px; background:linear-gradient(90deg,transparent,#E6C677,transparent); animation:svScan 4s ease-in-out infinite}
        .sv-blueprint{
          background-image:
            linear-gradient(rgba(18,57,91,.06) 1px, transparent 1px),
            linear-gradient(90deg, rgba(18,57,91,.06) 1px, transparent 1px);
          background-size:32px 32px;
        }
        .sv-airmail{
          background-image:repeating-linear-gradient(135deg,#A30D2D 0 14px,#ffffff 14px 28px,#12395B 28px 42px,#ffffff 42px 56px);
        }
        .sv-perf{
          background-image:radial-gradient(circle at 50% 50%, #F7F9FC 5px, transparent 5.5px);
          background-size:20px 12px; background-repeat:repeat-x;
        }
        @media print {
          .sv-noprint{display:none !important}
        }
      `}</style>

      {/* Background */}
      <div className="sv-blueprint pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -left-24 top-10 h-96 w-96 rounded-full bg-[#12395B]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-96 w-96 rounded-full bg-[#E6C677]/25 blur-3xl" />
      <div className="pointer-events-none absolute right-1/4 top-1/3 h-72 w-72 rounded-full bg-[#A30D2D]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* ================= LEFT SIDEBAR ================= */}
          <aside className="sv-noprint sv-fadeup space-y-7 lg:sticky lg:top-6 lg:col-span-4">
            {/* Guidelines */}
            <div className="relative overflow-hidden rounded-[2rem] border-2 border-[#12395B] bg-white shadow-[8px_8px_0_0_#C5A15B]">
              <div className="sv-airmail h-2.5 w-full" />
              <div className="space-y-5 p-6 sm:p-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#A30D2D]/20 bg-[#F9EDEF] px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#A30D2D]">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Verification Guidelines
                </div>

                <h2 className="font-serif text-2xl font-black text-[#12395B]">
                  Before You Submit
                </h2>
                <div className="h-1 w-20 rounded-full bg-gradient-to-r from-[#A30D2D] to-[#E6C677]" />

                <ol className="relative space-y-4 text-xs leading-relaxed text-[#5f5a62]">
                  <span className="absolute bottom-2 left-[13px] top-2 w-0.5 bg-gradient-to-b from-[#A30D2D] via-[#E6C677] to-[#12395B]" />
                  {studentVerificationData.instructions.map((inst, i) => (
                    <li key={i} className="group relative flex items-start gap-4">
                      <span className="relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-[#A30D2D] to-[#720D27] text-[11px] font-black text-white shadow-md transition-transform duration-300 group-hover:scale-125">
                        {i + 1}
                      </span>
                      <span className="rounded-2xl bg-[#FAF8F8] p-3 transition-colors duration-300 group-hover:bg-[#FFF6DD]">
                        {inst}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Registrar ID card */}
            <div className="group relative overflow-hidden rounded-[2rem] border-2 border-[#E6C677]/60 bg-gradient-to-br from-[#07162a] via-[#12395B] to-[#720D27] p-6 text-white shadow-[0_30px_70px_-25px_rgba(18,57,91,0.8)] transition-all duration-500 hover:-translate-y-1.5 sm:p-7">
              <div className="sv-holo pointer-events-none absolute inset-0" />
              <div className="sv-scan" />
              <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-[#E6C677]/30 blur-3xl" />

              <div className="relative mb-5 flex items-center gap-4">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#E6C677]/60 bg-[#E6C677]/15 text-[#F7E3A8] shadow-[0_0_30px_-5px_rgba(230,198,119,0.7)] backdrop-blur-md">
                  <ShieldCheck className="h-7 w-7" />
                </span>
                <h3 className="font-serif text-xl font-black leading-tight text-[#F7E3A8]">
                  {studentVerificationData.registrarContact.office}
                </h3>
              </div>

              <div className="relative space-y-3 text-xs text-white/90">
                <p className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-3 backdrop-blur-md transition-colors hover:bg-white/20">
                  <Mail className="h-4 w-4 shrink-0 text-[#F7E3A8]" />
                  <a
                    href={`mailto:${studentVerificationData.registrarContact.email}`}
                    className="break-all font-semibold hover:underline"
                  >
                    {studentVerificationData.registrarContact.email}
                  </a>
                </p>
                <p className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-3 backdrop-blur-md transition-colors hover:bg-white/20">
                  <Phone className="h-4 w-4 shrink-0 text-[#F7E3A8]" />
                  <span>
                    {studentVerificationData.registrarContact.phone} /{" "}
                    {studentVerificationData.registrarContact.helpline}
                  </span>
                </p>
                <p className="flex items-start gap-3 rounded-2xl border border-white/15 bg-white/10 p-3 backdrop-blur-md transition-colors hover:bg-white/20">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F7E3A8]" />
                  <span>{studentVerificationData.registrarContact.address}</span>
                </p>
              </div>
            </div>
          </aside>

          {/* ================= RIGHT FORM ================= */}
          <div className="sv-fadeup lg:col-span-8" style={{ animationDelay: "0.15s" }}>
            <div className="relative">
              <div className="absolute -inset-1 rounded-[2.4rem] bg-gradient-to-br from-[#E6C677] via-[#A30D2D]/50 to-[#12395B] opacity-30 blur-xl" />

              <div className="relative overflow-hidden rounded-[2rem] border-2 border-[#12395B] bg-white shadow-[10px_10px_0_0_#12395B]">
                <div className="sv-airmail h-3 w-full" />

                <div className="p-6 sm:p-10">
                  {validated ? (
                    /* ============ RECEIPT / SUMMARY ============ */
                    <div ref={successSummaryRef} className="space-y-7">
                      <div className="flex items-start gap-4 rounded-2xl border border-emerald-300 bg-gradient-to-r from-emerald-50 to-green-50 p-5 text-xs text-emerald-950 shadow-sm">
                          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-100">
                            <CheckCircle2 className="h-6 w-6 text-emerald-600" />
                          </span>

                          <div>
                            <p className="text-sm font-black">
                              Verification Request Submitted Successfully
                            </p>

                            <p className="mt-1 leading-relaxed">
                              Your request has been saved successfully.
                              Your Reference ID is{" "}
                              <strong>#{submissionResult?.recordId}</strong>.
                              {submissionResult?.emailStatus === "sent"
                                ? " Email notification has also been sent to the concerned office."
                                : " Email notification could not be sent. The submitted request is saved."}
                            </p>
                          </div>
                        </div>

                     {/* Receipt */}
                      <div
                        id="verification-print-summary"
                        className="relative"
                      >
                        <div className="relative overflow-hidden rounded-3xl border-2 border-[#12395B]/20 bg-gradient-to-br from-white via-[#FFFCF7] to-[#FFF6DD] shadow-xl">
                          <div className="flex items-center justify-between gap-3 bg-gradient-to-r from-[#07162a] via-[#12395B] to-[#07162a] px-6 py-4 text-white">
                            <h3 className="font-serif text-lg font-black text-[#F7E3A8] sm:text-xl">
                              Verification Request Summary
                            </h3>
                            <ShieldCheck className="h-6 w-6 text-[#F7E3A8]" />
                          </div>

                          {/* stamp */}
                          <div className="sv-stamp pointer-events-none absolute right-5 top-20 z-10 select-none rounded-xl border-4 border-double border-emerald-600 px-4 py-1.5 font-serif text-xl font-black uppercase tracking-[0.25em] text-emerald-600/90 sm:text-2xl">
                            Validated
                          </div>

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
                                Documents Selected
                              </dt>
                              <dd className="mt-1 break-words font-bold text-[#242126]">
                                {form.degreeCertificate?.name}, {form.finalMarksheet?.name}
                                {form.otherDocuments.length > 0
                                  ? `, ${form.otherDocuments.map((file) => file.name).join(", ")}`
                                  : ""}
                              </dd>
                            </div>
                          </dl>

                          <div className="sv-perf h-3 w-full" />
                        </div>
                      </div>

                      <div className="sv-noprint flex flex-wrap gap-3">
                        <a
                          href={`mailto:${studentVerificationData.registrarContact.email}?subject=${emailSubject}&body=${emailBody}`}
                          className="inline-flex items-center gap-2 rounded-2xl border-2 border-[#12395B] bg-[#A30D2D] px-6 py-3.5 text-xs font-extrabold text-white shadow-[4px_4px_0_0_#12395B] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_#12395B]"
                        >
                          <Mail className="h-4 w-4" />
                          Send to Registrar Office
                        </a>
                        <button
                          type="button"
                          onClick={handlePrint}
                          className="inline-flex cursor-pointer items-center gap-2 rounded-2xl border-2 border-[#12395B] bg-[#F7E3A8] px-5 py-3.5 text-xs font-extrabold text-[#12395B] shadow-[4px_4px_0_0_#12395B] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_#12395B]"
                        >
                          <Printer className="h-4 w-4" />
                          Print Summary
                        </button>
                        <button
                          type="button"
                          onClick={() => setValidated(false)}
                          className="cursor-pointer rounded-2xl border-2 border-gray-300 bg-white px-5 py-3.5 text-xs font-bold text-gray-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#12395B] hover:bg-gray-50"
                        >
                          Edit Details
                        </button>
                      </div>
                    </div>
                  ) : (
                    /* ============ FORM ============ */
                    <form onSubmit={handleSubmit} className="space-y-10" noValidate>
                      {/* Progress tracker */}
                      <div className="space-y-4 rounded-3xl border-2 border-[#12395B]/15 bg-gradient-to-br from-[#F7F9FC] to-[#FFF9EC] p-5">
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                          {steps.map((s, i) => (
                            <div
                              key={s.title}
                              className={`flex items-center gap-3 rounded-2xl border-2 p-3 transition-all duration-500 ${
                                s.done
                                  ? "border-emerald-400 bg-emerald-50"
                                  : "border-gray-200 bg-white"
                              }`}
                            >
                              <span
                                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-black transition-all duration-500 ${
                                  s.done
                                    ? "bg-emerald-500 text-white"
                                    : "bg-[#12395B] text-[#F7E3A8]"
                                }`}
                              >
                                {s.done ? <CheckCircle2 className="h-4 w-4" /> : i + 1}
                              </span>
                              <span className="text-[11px] font-extrabold leading-tight text-[#12395B]">
                                {s.title}
                              </span>
                            </div>
                          ))}
                        </div>

                        <div>
                          <div className="mb-1.5 flex items-center justify-between text-[10px] font-extrabold uppercase tracking-wider text-[#12395B]">
                            <span>Required fields completed</span>
                            <span className="text-[#A30D2D]">{percent}%</span>
                          </div>
                          <div className="h-2.5 w-full overflow-hidden rounded-full bg-gray-200">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-[#A30D2D] via-[#E6C677] to-emerald-500 transition-all duration-700"
                              style={{ width: `${percent}%` }}
                            />
                          </div>
                        </div>
                      </div>

                      {error && (
                        <div
                          role="alert"
                          className="sv-zoom flex items-start gap-3 rounded-2xl border border-rose-200 bg-gradient-to-r from-rose-50 to-red-50 px-4 py-3.5 text-xs text-rose-800 shadow-sm"
                        >
                          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                          <span>{error}</span>
                        </div>
                      )}

                      {/* Section 1: Agency Information */}
                      <div className="space-y-6">
                        <SectionHead
                          icon={Building2}
                          title="1. Agency Information"
                          done={agencyDone}
                        />

                        <div className="grid grid-cols-1 gap-5 text-xs sm:grid-cols-2">
                          <Field label="Company / Agency Name" required>
                            <input
                              type="text"
                              required
                              value={form.agencyName}
                              onChange={(e) =>
                                setForm({ ...form, agencyName: e.target.value })
                              }
                              placeholder="Enter Company / Agency Name"
                              className={inputClass}
                            />
                          </Field>
                          <Field label="Contact Number" required>
                            <input
                              type="tel"
                              required
                              value={form.agencyContactNumber}
                              onChange={(e) =>
                                setForm({
                                  ...form,
                                  agencyContactNumber: e.target.value,
                                })
                              }
                              placeholder="Enter Agency Contact Number"
                              className={inputClass}
                            />
                          </Field>
                          <Field label="Email ID" required>
                            <input
                              type="email"
                              required
                              value={form.agencyEmail}
                              onChange={(e) =>
                                setForm({ ...form, agencyEmail: e.target.value })
                              }
                              placeholder="Enter Agency Email Address"
                              className={inputClass}
                            />
                          </Field>
                          <Field label="Office Address" required>
                            <input
                              type="text"
                              required
                              value={form.officeAddress}
                              onChange={(e) =>
                                setForm({ ...form, officeAddress: e.target.value })
                              }
                              placeholder="Enter Office Address"
                              className={inputClass}
                            />
                          </Field>
                          <Field
                            label="Any Other Relevant Details"
                            className="sm:col-span-2"
                          >
                            <textarea
                              rows={2}
                              value={form.agencyOtherDetails}
                              onChange={(e) =>
                                setForm({
                                  ...form,
                                  agencyOtherDetails: e.target.value,
                                })
                              }
                              placeholder="Enter any other relevant details"
                              className={inputClass}
                            />
                          </Field>
                        </div>
                      </div>

                      {/* Section 2: Student / Candidate Details */}
                      <div className="space-y-6">
                        <SectionHead
                          icon={UserCheck}
                          title="2. Student / Candidate Details"
                          done={candidateDone}
                        />

                        <div className="grid grid-cols-1 gap-5 text-xs sm:grid-cols-2">
                          <Field label="Candidate Name" required>
                            <input
                              type="text"
                              required
                              value={form.candidateName}
                              onChange={(e) =>
                                setForm({ ...form, candidateName: e.target.value })
                              }
                              placeholder="Enter Candidate Name"
                              className={inputClass}
                            />
                          </Field>
                          <Field label="Degree / Diploma" required>
                            <input
                              type="text"
                              required
                              value={form.degreeType}
                              onChange={(e) =>
                                setForm({ ...form, degreeType: e.target.value })
                              }
                              placeholder="e.g. B.Tech / MBA / M.Tech / Diploma"
                              className={inputClass}
                            />
                          </Field>
                          <Field label="Course Name" required>
                            <input
                              type="text"
                              required
                              value={form.courseName}
                              onChange={(e) =>
                                setForm({ ...form, courseName: e.target.value })
                              }
                              placeholder="e.g. Computer Science & Engineering"
                              className={inputClass}
                            />
                          </Field>
                          <Field label="Tenure of Study" required>
                            <input
                              type="text"
                              required
                              value={form.studyTenure}
                              onChange={(e) =>
                                setForm({ ...form, studyTenure: e.target.value })
                              }
                              placeholder="e.g. 2022 - 2026"
                              className={inputClass}
                            />
                          </Field>
                          <Field label="Year of Passing" required>
                            <input
                              type="number"
                              required
                              value={form.passingYear}
                              onChange={(e) =>
                                setForm({ ...form, passingYear: e.target.value })
                              }
                              placeholder="Enter Passing Year"
                              className={inputClass}
                            />
                          </Field>
                          <Field label="Reg / Roll / Seat / Enrollment No." required>
                            <input
                              type="text"
                              required
                              value={form.enrollNo}
                              onChange={(e) =>
                                setForm({ ...form, enrollNo: e.target.value })
                              }
                              placeholder="Enter Enrollment / Roll No."
                              className={inputClass}
                            />
                          </Field>
                          <Field label="Class / Grade Obtained" required>
                            <input
                              type="text"
                              required
                              value={form.gradeObtained}
                              onChange={(e) =>
                                setForm({ ...form, gradeObtained: e.target.value })
                              }
                              placeholder="e.g. First Division / 8.2 CGPA"
                              className={inputClass}
                            />
                          </Field>
                          <Field label="Any Backlog?" required>
                            <select
                              required
                              value={form.backlog}
                              onChange={(e) =>
                                setForm({ ...form, backlog: e.target.value })
                              }
                              className={`${inputClass} cursor-pointer font-bold`}
                            >
                              <option value="">-- Select --</option>
                              <option value="No">No</option>
                              <option value="Yes">Yes</option>
                            </select>
                          </Field>
                          <Field label="Study Mode" required>
                            <select
                              required
                              value={form.studyMode}
                              onChange={(e) =>
                                setForm({ ...form, studyMode: e.target.value })
                              }
                              className={`${inputClass} cursor-pointer font-bold`}
                            >
                              <option value="">-- Select --</option>
                              <option value="Regular">Regular</option>
                              <option value="Distance">Distance</option>
                              <option value="Online">Online</option>
                            </select>
                          </Field>
                          <Field label="Contact Email" required>
                            <input
                              type="email"
                              required
                              value={form.contactEmail}
                              onChange={(e) =>
                                setForm({ ...form, contactEmail: e.target.value })
                              }
                              placeholder="Enter Email Address"
                              className={inputClass}
                            />
                          </Field>
                          <Field
                            label="Contact Number"
                            required
                            className="sm:col-span-2"
                          >
                            <input
                              type="tel"
                              required
                              value={form.contactNumber}
                              onChange={(e) =>
                                setForm({ ...form, contactNumber: e.target.value })
                              }
                              placeholder="Enter Contact Number"
                              className={inputClass}
                            />
                          </Field>
                        </div>
                      </div>

                      {/* Section 3: Document Upload */}
                      <div className="space-y-6">
                        <SectionHead
                          icon={FileUp}
                          title="3. Document Upload"
                          done={docsDone}
                        />

                        <div className="grid grid-cols-1 gap-5 text-xs">
                          <Field
                            label="Degree Certificate (.pdf, .jpg, .jpeg, .png)"
                            required
                          >
                            <FileDrop
                              required
                              fileLabel={form.degreeCertificate?.name || ""}
                              onChange={(e) =>
                                setForm({
                                  ...form,
                                  degreeCertificate: e.target.files?.[0] || null,
                                })
                              }
                            />
                          </Field>
                          <Field
                            label="Final Year Marksheet (.pdf, .jpg, .jpeg, .png)"
                            required
                          >
                            <FileDrop
                              required
                              fileLabel={form.finalMarksheet?.name || ""}
                              onChange={(e) =>
                                setForm({
                                  ...form,
                                  finalMarksheet: e.target.files?.[0] || null,
                                })
                              }
                            />
                          </Field>
                          <Field label="Any Other Relevant Academic Documents (multiple files supported)">
                            <FileDrop
                              multiple
                              fileLabel={form.otherDocuments.map((file) => file.name).join(", ")}
                              onChange={(e) =>
                                setForm({
                                  ...form,
                                  otherDocuments: Array.from(e.target.files || []),
                                })
                              }
                            />
                          </Field>
                        </div>
                      </div>
                      <div className="flex justify-center">
  <Turnstile
    key={captchaKey}
    siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY}
    onSuccess={(token) => {
      setTurnstileToken(token);
      setError("");
    }}
    onExpire={() => {
      setTurnstileToken("");
      setError("Verification expired. Please verify again.");
    }}
    onError={() => {
      setTurnstileToken("");
      setError("Verification failed. Please try again.");
    }}
    options={{
      theme: "light",
      size: "normal",
    }}
  />
</div>

                     <button
  type="submit"
  disabled={submitting}
  className="group inline-flex w-full cursor-pointer items-center justify-center gap-3 rounded-2xl border-2 border-[#12395B] bg-gradient-to-r from-[#8A0A22] via-[#A30D2D] to-[#640619] px-6 py-4 text-xs font-extrabold uppercase tracking-wider text-white shadow-[6px_6px_0_0_#12395B] transition-all duration-200 hover:-translate-y-1 hover:shadow-[9px_9px_0_0_#C5A15B] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
>
  {submitting ? (
    <>
      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
      Submitting Request...
    </>
  ) : (
    <>
      <Send className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
      Submit Verification Request
    </>
  )}
</button>
                    </form>
                  )}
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