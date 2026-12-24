"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import {
  Award,
  FileText,
  Download,
  ExternalLink,
  Search,
  ShieldCheck,
  Calendar,
  CheckCircle2,
  BookOpen,
} from "lucide-react";
import { naacData } from "@/lib/data/extraPagesData";
import CompactPageHero from "@/components/common/CompactPageHero";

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

/* ---------- Gold corner ornament ---------- */
function Corner({ className = "" }) {
  return (
    <svg
      viewBox="0 0 60 60"
      className={`pointer-events-none absolute h-14 w-14 text-[#E6C677] ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path d="M2 58 V2 H58" />
      <path d="M12 58 V12 H58" strokeOpacity=".5" />
      <circle cx="2" cy="2" r="3.5" fill="currentColor" />
    </svg>
  );
}

export default function NaacClient() {
  const [activeGroupId, setActiveGroupId] = useState(
    naacData.criteriaGroups[0].id
  );
  const [searchQuery, setSearchQuery] = useState("");

  const activeGroup =
    naacData.criteriaGroups.find((g) => g.id === activeGroupId) ||
    naacData.criteriaGroups[0];

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return null;
    const matches = [];
    naacData.criteriaGroups.forEach((group) => {
      group.metrics.forEach((m) => {
        if (
          m.code.toLowerCase().includes(q) ||
          m.title.toLowerCase().includes(q) ||
          group.title.toLowerCase().includes(q)
        ) {
          matches.push({ ...m, groupTitle: group.title });
        }
      });
    });
    return matches;
  }, [searchQuery]);

  const cert = naacData.certificate;

  const pad = (n) => String(n).padStart(2, "0");
  const maxMetrics = Math.max(
    ...naacData.criteriaGroups.map((g) => g.metrics.length),
    1
  );
  const totalMetrics = naacData.criteriaGroups.reduce(
    (sum, g) => sum + g.metrics.length,
    0
  );

  return (
    <div className="overflow-x-hidden bg-[#FFFCF7] text-[#242126]">
      <CompactPageHero
        breadcrumbs={[
          { label: "Admissions", href: "/admissions" },
          { label: "NAAC Accredited" },
        ]}
        badge="Quality Assurance"
        title="NAAC Accredited"
        subtitle="Baderia Global Institute of Engineering & Management is accredited by NAAC with B+ Grade (CGPA 2.61 on 4-point scale), valid up to August 07, 2030."
        watermark="NAAC B+"
        pillText="Active Cycle 1"
        cardEyebrow="UGC-NAAC Credential"
        cardTitle="Institutional Accreditation"
        iconName="Award"
        highlights={[
          { value: cert.grade, label: "NAAC Grade" },
          { value: cert.cgpa, label: "CGPA Score" },
          { value: String(totalMetrics), label: "SSR Metrics" },
        ]}
        bottomEdgeColor="text-[#07162a]"
      />

      <style>{`
        @keyframes spinSlow { to { transform: rotate(360deg) } }
        @keyframes spinRev { to { transform: rotate(-360deg) } }
        @keyframes shimmerN { 0%{background-position:-200% 0} 100%{background-position:200% 0} }
        @keyframes floatN { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
        @keyframes fadeUpN { from{opacity:0; transform:translateY(26px)} to{opacity:1; transform:translateY(0)} }
        @keyframes pulseRing { 0%{transform:scale(1); opacity:.6} 100%{transform:scale(1.9); opacity:0} }
        @keyframes sweep { 0%{transform:translateX(-120%)} 100%{transform:translateX(220%)} }
        .n-spin{animation:spinSlow 24s linear infinite}
        .n-spin-rev{animation:spinRev 36s linear infinite}
        .n-float{animation:floatN 6s ease-in-out infinite}
        .n-fadeup{animation:fadeUpN .9s ease-out both}
        .n-pulse{animation:pulseRing 2.2s ease-out infinite}
        .n-gold-text{
          background-image:linear-gradient(90deg,#F7E3A8,#ffffff,#E6C677,#ffffff,#F7E3A8);
          background-size:200% auto;
          -webkit-background-clip:text; background-clip:text; color:transparent;
          animation:shimmerN 6s linear infinite;
        }
        .n-sweep::after{
          content:""; position:absolute; inset:0; width:40%;
          background:linear-gradient(100deg,transparent,rgba(255,255,255,.35),transparent);
          transform:translateX(-120%);
        }
        .group:hover .n-sweep::after{animation:sweep 1s ease-out}
        .n-lines{
          background-image:repeating-linear-gradient(135deg, rgba(230,198,119,.06) 0 2px, transparent 2px 14px);
        }
        .n-dots{
          background-image:radial-gradient(rgba(18,57,91,.12) 1.2px, transparent 1.2px);
          background-size:24px 24px;
        }
      `}</style>

      {/* ================= CERTIFICATE STAGE ================= */}
      <section className="relative overflow-hidden border-b border-[#C5A15B]/30 bg-gradient-to-br from-[#07162a] via-[#0d2a4a] to-[#12395B] py-16 text-white lg:py-24">
        <div className="n-lines pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-[#E6C677]/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 right-0 h-[28rem] w-[28rem] rounded-full bg-[#A30D2D]/30 blur-3xl" />

        <div className="relative mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
          {/* Main certificate frame */}
          <div className="n-fadeup relative rounded-[2rem] border-2 border-[#E6C677]/60 bg-white/[0.06] p-3 shadow-[0_40px_120px_-30px_rgba(230,198,119,0.45)] backdrop-blur-xl sm:p-4">
            <Corner className="left-3 top-3" />
            <Corner className="right-3 top-3 rotate-90" />
            <Corner className="bottom-3 right-3 rotate-180" />
            <Corner className="bottom-3 left-3 -rotate-90" />

            <div className="overflow-hidden rounded-[1.6rem] border border-[#E6C677]/30 bg-gradient-to-br from-[#0a1f38]/80 to-[#12395B]/60">
              <div className="h-2 bg-gradient-to-r from-[#A30D2D] via-[#E6C677] to-[#A30D2D]" />

              <div className="grid grid-cols-1 items-center gap-10 p-6 sm:p-10 lg:grid-cols-12">
                {/* Left details */}
                <div className="space-y-7 lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#E6C677]/50 bg-[#E6C677]/10 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#F7E3A8] shadow-[0_0_30px_-5px_rgba(230,198,119,0.5)]">
                      <Award className="h-3.5 w-3.5" />
                      UGC Autonomous Accreditation
                    </span>
                    <span className="rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-[11px] font-bold text-white/90">
                      {cert.cycle}
                    </span>
                  </div>

                  <div>
                    <h2 className="font-serif text-3xl font-black leading-tight sm:text-5xl">
                      Accredited with Grade{" "}
                      <span className="n-gold-text">{cert.grade}</span>{" "}
                      <span className="text-white/90">(CGPA {cert.cgpa})</span>
                    </h2>
                    <div className="mt-4 h-1 w-28 rounded-full bg-gradient-to-r from-[#F7E3A8] to-transparent" />
                    <p className="mt-4 max-w-2xl text-xs leading-relaxed text-white/80 sm:text-sm">
                      The Executive Committee of the National Assessment and
                      Accreditation Council (NAAC) has accredited{" "}
                      <strong className="text-[#F7E3A8]">
                        {cert.institution}
                      </strong>{" "}
                      ({cert.affiliation}) with a CGPA of{" "}
                      <strong className="text-white">
                        {cert.cgpa} on a {cert.scale}
                      </strong>{" "}
                      at{" "}
                      <strong className="text-white">{cert.grade} grade</strong>.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {[
                      { label: "NAAC Grade", value: cert.grade, cls: "font-serif text-3xl font-black text-[#F7E3A8]" },
                      { label: "CGPA Score", value: cert.cgpa, cls: "font-serif text-3xl font-black text-white" },
                      { label: "Declared On", value: cert.dateOfDeclaration, cls: "text-xs font-extrabold text-white" },
                      { label: "Valid Up To", value: cert.validUpTo, cls: "text-xs font-extrabold text-emerald-300" },
                    ].map((s) => (
                      <div
                        key={s.label}
                        className="group relative overflow-hidden rounded-2xl border border-[#E6C677]/30 bg-white/10 p-4 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#E6C677] hover:bg-white/15"
                      >
                        <p className="text-[10px] font-bold uppercase tracking-wider text-white/60">
                          {s.label}
                        </p>
                        <p className={`mt-1.5 ${s.cls}`}>{s.value}</p>
                        <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-[#E6C677] to-transparent transition-all duration-500 group-hover:w-full" />
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/15 bg-black/25 px-5 py-3.5 text-xs backdrop-blur-md">
                    <span className="font-mono text-[11px] text-[#F7E3A8]">
                      Ref: {cert.certificateRef}
                    </span>
                    <span className="inline-flex items-center gap-2 font-bold text-emerald-300">
                      <span className="relative flex h-2.5 w-2.5">
                        <span className="n-pulse absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                      </span>
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Active Accreditation
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-4">
                    <a
                      href={cert.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#F7E3A8] via-[#E6C677] to-[#C5A15B] px-6 py-3.5 text-xs font-extrabold text-[#2A050F] shadow-[0_10px_40px_-10px_rgba(230,198,119,0.85)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_50px_-10px_rgba(230,198,119,0.95)] sm:text-sm"
                    >
                      <Download className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                      Download Official Certificate (PDF)
                    </a>
                    <a
                      href="https://www.globalengineeringcollege.com/naac/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 rounded-2xl border border-white/30 bg-white/10 px-6 py-3.5 text-xs font-bold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#E6C677]/70 hover:bg-white/20 sm:text-sm"
                    >
                      Official NAAC SSR Portal
                      <ExternalLink className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  </div>
                </div>

                {/* Right: seal + PDF */}
                
{/* Right: Official NAAC Logo + PDF */}
<div className="space-y-6 lg:col-span-5">

 
{/* Official NAAC B+ Accreditation Logo */}
<div className="n-float flex w-full items-center justify-center px-2 sm:px-4">
  <img
    src="/images/NAAC-Grade.webp"
    alt="NAAC B+ Accreditation"
    className="h-auto w-full max-w-[300px] object-contain"
    loading="eager"
  />
</div>


  {/* PDF Viewer */}
  <div className="overflow-hidden rounded-2xl border-2 border-[#E6C677]/50 bg-[#FAF8F8] shadow-2xl">
    <div className="flex items-center justify-between border-b border-[#C5A15B]/30 bg-gradient-to-r from-[#FFF6DD] to-white px-4 py-3 text-xs">
      <span className="flex items-center gap-2 font-bold text-[#12395B]">
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#A30D2D]/10">
          <Calendar className="h-3.5 w-3.5 text-[#A30D2D]" />
        </span>
        Certificate of Accreditation
      </span>

      <a
        href={cert.pdfUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-full bg-[#A30D2D] px-3 py-1 text-[11px] font-bold text-white transition-colors hover:bg-[#12395B]"
      >
        Fullscreen
      </a>
    </div>

    <iframe
      src={cert.pdfUrl}
      title="BGIEM NAAC Accreditation Certificate"
      className="h-[380px] w-full"
    />
  </div>
</div>

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CORE REPORTS ================= */}
      <section className="relative overflow-hidden border-b border-[#C5A15B]/20 py-16 lg:py-24">
        <div className="n-dots pointer-events-none absolute inset-0 opacity-70" />
        <div className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-[#E6C677]/25 blur-3xl" />

        <div className="relative mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <p className="inline-flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.25em] text-[#A30D2D]">
                <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#C5A15B]" />
                Statutory &amp; SSR Documentation
                <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#C5A15B]" />
              </p>
              <h2 className="mt-3 bg-gradient-to-r from-[#12395B] via-[#1c527f] to-[#A30D2D] bg-clip-text font-serif text-3xl font-black tracking-tight text-transparent sm:text-5xl">
                Core NAAC Reports &amp; Verification Portals
              </h2>
              <div className="mx-auto mt-5 h-1 w-24 rounded-full bg-gradient-to-r from-[#A30D2D] via-[#E6C677] to-[#12395B]" />
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {naacData.coreReports.map((rep, i) => (
              <Reveal key={rep.title} delay={(i % 3) * 110}>
                <a
                  href={rep.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-[1.75rem] border border-[#C5A15B]/40 bg-white p-7 shadow-md transition-all duration-500 hover:-translate-y-2 hover:border-[#A30D2D]/50 hover:shadow-[0_28px_60px_-18px_rgba(163,13,45,0.4)]"
                >
                  {/* folded corner */}
                  <span className="absolute right-0 top-0 h-14 w-14 bg-gradient-to-bl from-[#E6C677] via-[#F7E3A8] to-transparent [clip-path:polygon(100%_0,0_0,100%_100%)]" />
                  {/* big outlined number */}
                  <span
                    className="pointer-events-none absolute bottom-2 right-5 select-none font-serif text-8xl font-black leading-none text-transparent"
                    style={{ WebkitTextStroke: "1.5px rgba(18,57,91,0.1)" }}
                  >
                    {pad(i + 1)}
                  </span>
                  <div className="absolute left-0 top-0 h-full w-1.5 bg-gradient-to-b from-[#A30D2D] via-[#E6C677] to-[#12395B]" />
                  <div className="pointer-events-none absolute -left-12 -top-12 h-36 w-36 rounded-full bg-[#E6C677]/20 blur-3xl transition-all duration-500 group-hover:scale-150" />

                  <div className="relative space-y-4 pl-2">
                    <div className="flex items-center justify-between pr-10">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#A30D2D] to-[#720D27] text-white shadow-lg transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                        <FileText className="h-6 w-6" />
                      </span>
                      <span className="rounded-full border border-[#C5A15B]/50 bg-[#FFF6DD] px-3 py-1 text-[10px] font-bold text-[#8C6A22]">
                        {rep.badge}
                      </span>
                    </div>
                    <h3 className="font-serif text-lg font-black leading-snug text-[#12395B] transition-colors duration-300 group-hover:text-[#A30D2D] sm:text-xl">
                      {rep.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#77727A] sm:text-[13px]">
                      {rep.desc}
                    </p>
                  </div>

                  <span className="relative inline-flex items-center gap-2 border-t-2 border-dashed border-[#C5A15B]/30 pl-2 pt-4 text-xs font-extrabold text-[#A30D2D]">
                    Open Document / Portal
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F7E3A8] text-[#640619] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1 group-hover:bg-[#A30D2D] group-hover:text-white">
                      <ExternalLink className="h-3.5 w-3.5" />
                    </span>
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CRITERIA EXPLORER ================= */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FAF8F8] via-[#F6F1F2] to-[#FAF8F8] py-16 lg:py-24">
        <div className="pointer-events-none absolute -left-24 top-1/3 h-80 w-80 rounded-full bg-[#A30D2D]/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-[#E6C677]/25 blur-3xl" />

        <div className="relative mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <span className="inline-block rounded-full bg-[#F9EDEF] px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.2em] text-[#A30D2D]">
                  SSR Metric Archive
                </span>
                <h2 className="mt-4 bg-gradient-to-r from-[#12395B] via-[#1c527f] to-[#A30D2D] bg-clip-text font-serif text-3xl font-black leading-tight tracking-tight text-transparent sm:text-5xl">
                  Criteria I–VII Supporting Documents
                </h2>
                <div className="mt-4 h-1 w-24 rounded-full bg-gradient-to-r from-[#A30D2D] via-[#E6C677] to-[#12395B]" />
                <p className="mt-4 text-sm text-[#77727A] sm:text-base">
                  Browse Extended Profile and Criteria I–VII NAAC SSR supporting
                  metric PDFs.
                </p>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border-2 border-gray-200 bg-white px-4 py-3 text-xs shadow-sm transition-all duration-300 focus-within:border-[#A30D2D] focus-within:shadow-[0_0_0_4px_rgba(163,13,45,0.1)] md:w-96">
                <Search className="h-4 w-4 shrink-0 text-[#A30D2D]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search metric (e.g. 1.2.1, Library, IQAC)..."
                  className="w-full bg-transparent outline-none placeholder:text-gray-400"
                />
              </div>
            </div>
          </Reveal>

          {searchResults ? (
            <div className="n-fadeup relative overflow-hidden rounded-[2rem] border border-[#C5A15B]/40 bg-white p-6 shadow-xl sm:p-9">
              <div className="absolute left-0 top-0 h-full w-1.5 bg-gradient-to-b from-[#A30D2D] via-[#E6C677] to-[#12395B]" />
              <p className="inline-flex items-center gap-2 rounded-full bg-[#12395B] px-4 py-1.5 text-xs font-bold text-white">
                <Search className="h-3.5 w-3.5 text-[#F7E3A8]" />
                Found {searchResults.length} matching metrics for &ldquo;
                {searchQuery}&rdquo;
              </p>

              <div className="mt-5 space-y-3">
                {searchResults.map((m) => (
                  <div
                    key={`${m.groupTitle}-${m.code}`}
                    className="group flex flex-col justify-between gap-3 rounded-2xl border border-gray-100 bg-gradient-to-r from-[#FAF8F8] to-white p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C5A15B] hover:shadow-lg sm:flex-row sm:items-center"
                  >
                    <div>
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#A30D2D]">
                        {m.groupTitle} • Metric {m.code}
                      </span>
                      <p className="mt-0.5 text-xs font-semibold text-[#242126] sm:text-sm">
                        {m.title}
                      </p>
                    </div>
                    <a
                      href={m.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-xl bg-[#12395B] px-4 py-2.5 text-xs font-bold text-white shadow-md transition-all duration-300 hover:bg-[#A30D2D] hover:shadow-lg"
                    >
                      View PDF <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
              {/* Left tabs */}
              <div className="space-y-3 lg:sticky lg:top-6 lg:col-span-4">
                {naacData.criteriaGroups.map((group, i) => {
                  const active = group.id === activeGroup.id;
                  return (
                    <button
                      key={group.id}
                      type="button"
                      onClick={() => setActiveGroupId(group.id)}
                      className={`group relative w-full cursor-pointer overflow-hidden rounded-2xl border-2 p-4 text-left transition-all duration-300 ${
                        active
                          ? "translate-x-1 border-[#E6C677] bg-gradient-to-r from-[#720D27] to-[#A30D2D] text-white shadow-[0_16px_40px_-14px_rgba(163,13,45,0.7)]"
                          : "border-[#C5A15B]/30 bg-white text-[#242126] hover:-translate-y-0.5 hover:border-[#A30D2D]/50 hover:shadow-lg"
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <span
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-serif text-sm font-black transition-all duration-300 ${
                            active
                              ? "bg-[#F7E3A8] text-[#640619]"
                              : "bg-[#F9EDEF] text-[#A30D2D] group-hover:bg-[#A30D2D] group-hover:text-white"
                          }`}
                        >
                          {pad(i + 1)}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-extrabold">{group.title}</p>
                          <p
                            className={`mt-0.5 line-clamp-1 text-[11px] ${
                              active ? "text-white/80" : "text-gray-500"
                            }`}
                          >
                            {group.metrics.length} Supporting Documents
                          </p>
                        </div>
                      </div>
                      {/* progress bar */}
                      <div
                        className={`mt-3 h-1.5 w-full overflow-hidden rounded-full ${
                          active ? "bg-white/20" : "bg-gray-100"
                        }`}
                      >
                        <div
                          className={`h-full rounded-full transition-all duration-700 ${
                            active
                              ? "bg-gradient-to-r from-[#F7E3A8] to-[#E6C677]"
                              : "bg-gradient-to-r from-[#A30D2D] to-[#E6C677]"
                          }`}
                          style={{
                            width: `${(group.metrics.length / maxMetrics) * 100}%`,
                          }}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Right documents */}
              <div
                key={activeGroup.id}
                className="n-fadeup relative overflow-hidden rounded-[2rem] border border-[#C5A15B]/40 bg-white shadow-2xl lg:col-span-8"
              >
                <div className="h-2 w-full bg-gradient-to-r from-[#A30D2D] via-[#E6C677] to-[#12395B]" />

                <div className="relative overflow-hidden bg-gradient-to-br from-[#2A050F] via-[#720D27] to-[#A30D2D] px-6 py-7 text-white sm:px-9">
                  <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-[#E6C677]/30 blur-3xl" />
                  <div className="relative flex items-center gap-2 text-xs font-bold text-[#F7E3A8]">
                    <BookOpen className="h-4 w-4" />
                    NAAC SSR Supporting Proofs
                  </div>
                  <h3 className="relative mt-2 font-serif text-2xl font-black sm:text-3xl">
                    {activeGroup.title}
                  </h3>
                  <p className="relative mt-1.5 text-xs leading-relaxed text-white/85 sm:text-sm">
                    {activeGroup.subtitle}
                  </p>
                </div>

                <div className="space-y-3 p-5 sm:p-8">
                  {activeGroup.metrics.map((m) => (
                    <div
                      key={m.code}
                      className="group relative flex flex-col justify-between gap-3 overflow-hidden rounded-2xl border border-gray-100 bg-gradient-to-r from-[#FAF8F8] to-white p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C5A15B] hover:shadow-lg sm:flex-row sm:items-center"
                    >
                      <div className="absolute left-0 top-0 h-full w-1 origin-top scale-y-0 bg-gradient-to-b from-[#A30D2D] to-[#E6C677] transition-transform duration-300 group-hover:scale-y-100" />
                      <div className="flex items-start gap-3.5">
                        <span className="shrink-0 rounded-xl bg-gradient-to-br from-[#A30D2D] to-[#720D27] px-3 py-1.5 text-xs font-extrabold text-white shadow-md transition-transform duration-300 group-hover:scale-105">
                          {m.code}
                        </span>
                        <p className="pt-1 text-xs font-medium leading-relaxed text-[#242126] sm:text-sm">
                          {m.title}
                        </p>
                      </div>
                      <a
                        href={m.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="n-sweep relative inline-flex w-fit shrink-0 items-center gap-1.5 overflow-hidden rounded-xl border-2 border-[#12395B]/20 bg-white px-4 py-2.5 text-xs font-bold text-[#12395B] transition-all duration-300 hover:border-[#12395B] hover:bg-[#12395B] hover:text-white"
                      >
                        <ShieldCheck className="h-3.5 w-3.5" />
                        View Document
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}