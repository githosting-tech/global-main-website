import Link from "next/link";
import {
  ShieldCheck,
  FileText,
  Download,
  CheckCircle2,
  Building,
  ExternalLink,
  Sparkles,
  Home,
  ChevronRight,
  ArrowRight,
  Award,
} from "lucide-react";
import { getMandatoryData } from "@/services/contentService";
import { getPageSeo } from "@/lib/seo/pageMetadata";

export const metadata = getPageSeo("/mandatory-disclosures");

export default async function MandatoryDisclosuresPage() {
  const mandatoryData = await getMandatoryData();
  const details = mandatoryData.institutionDetails;
  const committees = mandatoryData.committees;
  const downloads = mandatoryData.downloadsList.slice(0, 6);

  const stats = [
    { value: details.aictePermanentId, label: "AICTE Permanent ID", Icon: ShieldCheck },
    { value: details.dteCode, label: "DTE Counseling Code", Icon: Building },
    { value: `${committees.length}`, label: "Statutory Cells", Icon: CheckCircle2 },
  ];

  const spotlight = [
    { title: "AICTE Permanent ID", sub: details.aictePermanentId, Icon: ShieldCheck },
    { title: "DTE MP Code", sub: details.dteCode, Icon: Award },
    { title: "Compliance Docs", sub: `${mandatoryData.downloadsList.length}+ Orders`, Icon: FileText },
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
            <span className="text-white/70">Institutional Information</span>
            <ChevronRight className="h-3 w-3 text-white/40" />
            <span className="font-semibold text-[#E6C677]">
              Mandatory Disclosures
            </span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* LEFT: content */}
            <div className="space-y-5 lg:col-span-7">
              <span className="rise inline-flex items-center gap-2 rounded-full border border-[#E6C677]/40 bg-[#E6C677]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#E6C677] backdrop-blur">
                <Sparkles className="h-3.5 w-3.5" />
                Statutory Compliance
              </span>

              <h1
                className="rise font-serif text-3xl font-extrabold leading-[1.12] text-white sm:text-4xl lg:text-5xl"
                style={{ animationDelay: "0.1s" }}
              >
                AICTE{" "}
                <span className="bg-gradient-to-r from-[#F7E3A8] via-[#E6C677] to-[#C5A15B] bg-clip-text italic text-transparent">
                  Mandatory Disclosures
                </span>
              </h1>

              <p
                className="rise max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base"
                style={{ animationDelay: "0.2s" }}
              >
                Public disclosure of institutional accreditations, approvals,
                land records, governance framework, and academic infrastructure
                in compliance with AICTE guidelines.
              </p>

              <div
                className="rise flex flex-wrap items-center gap-4 pt-1"
                style={{ animationDelay: "0.3s" }}
              >
                <a
                  href="#institution-profile"
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F7E3A8] to-[#C5A15B] px-6 py-3 text-sm font-extrabold text-[#2A050F] shadow-xl shadow-black/30 transition-all hover:-translate-y-0.5 hover:shadow-2xl"
                >
                  Institution Profile
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href="#compliance-docs"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition-all hover:bg-white/20"
                >
                  EoA & Documents
                </a>
              </div>

              {/* Stats */}
              <div
                className="rise grid max-w-xl grid-cols-1 min-[380px]:grid-cols-3 gap-3 pt-2"
                style={{ animationDelay: "0.4s" }}
              >
                {stats.map(({ value, label, Icon }) => (
                  <div
                    key={label}
                    className="rounded-2xl border border-white/15 bg-white/10 p-3.5 backdrop-blur-md"
                  >
                    <Icon className="mb-1.5 h-4 w-4 text-[#E6C677]" />
                    <div className="truncate font-serif text-lg font-black text-white sm:text-xl">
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
                <ShieldCheck className="h-9 w-9" />
              </div>

              {/* Floating compliance cards */}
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

      {/* ═════════════ MAIN DISCLOSURES CONTENT ═════════════ */}
      <section className="relative overflow-hidden border-b border-[#C5A15B]/20 bg-[#FFFCF7] py-20">
        <div className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-[#C5A15B]/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-[-8rem] h-[380px] w-[380px] rounded-full bg-[#A30D2D]/5 blur-3xl" />

        <div className="relative mx-auto max-w-7xl space-y-20 px-4 sm:px-6 lg:px-8">
          {/* Institutional Identification Table */}
          <div
            id="institution-profile"
            className="shine-card group relative scroll-mt-6 overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#E6C677] via-[#C5A15B]/30 to-[#E6C677] p-[1.5px] shadow-[0_20px_50px_-20px_rgba(18,57,91,0.25)]"
          >
            <div className="relative overflow-hidden rounded-[calc(2rem-1.5px)] bg-gradient-to-br from-white via-[#FFFCF7] to-[#F7F0E0] p-6 sm:p-10">
              <div className="shine-bar pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/70 to-transparent" />

              <div className="relative mb-8 space-y-2">
                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-[#C5A15B]" />
                  <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#B08A3E]">
                    Official Institution Profile
                  </span>
                </div>
                <h2 className="font-serif text-2xl font-bold text-[#12395B] sm:text-3xl">
                  AICTE Permanent Identification &{" "}
                  <span className="italic text-[#B08A3E]">
                    Statutory Affiliations
                  </span>
                </h2>
              </div>

              <div className="relative grid grid-cols-1 gap-4 text-xs md:grid-cols-2">
                <div className="space-y-1.5 rounded-2xl border border-[#C5A15B]/30 bg-white p-5 shadow-sm transition-colors hover:border-[#A30D2D]/40">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#B08A3E]">
                    Name of Institution
                  </span>
                  <p className="font-serif text-sm font-bold text-[#12395B]">
                    {details.name}
                  </p>
                </div>

                <div className="space-y-1.5 rounded-2xl border border-[#C5A15B]/30 bg-white p-5 shadow-sm transition-colors hover:border-[#A30D2D]/40">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#B08A3E]">
                    AICTE Permanent ID
                  </span>
                  <p className="font-serif text-sm font-black text-[#A30D2D]">
                    {details.aictePermanentId}
                  </p>
                </div>

                <div className="space-y-1.5 rounded-2xl border border-[#C5A15B]/30 bg-white p-5 shadow-sm transition-colors hover:border-[#A30D2D]/40">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#B08A3E]">
                    Administering Society / Trust
                  </span>
                  <p className="font-semibold text-[#12395B]">
                    {details.society}
                  </p>
                </div>

                <div className="space-y-1.5 rounded-2xl border border-[#C5A15B]/30 bg-white p-5 shadow-sm transition-colors hover:border-[#A30D2D]/40">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#B08A3E]">
                    DTE MP Counseling Code
                  </span>
                  <p className="font-serif text-sm font-black text-[#A30D2D]">
                    {details.dteCode}
                  </p>
                </div>

                <div className="space-y-1.5 rounded-2xl border border-[#C5A15B]/30 bg-white p-5 shadow-sm transition-colors hover:border-[#A30D2D]/40 md:col-span-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#B08A3E]">
                    Campus Address & Location
                  </span>
                  <p className="font-medium leading-relaxed text-[#6B665F]">
                    {details.address}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Statutory Committees */}
          <div className="space-y-8">
            <div className="mx-auto max-w-2xl space-y-3 text-center">
              <div className="flex items-center justify-center gap-3">
                <span className="h-px w-10 bg-[#C5A15B]" />
                <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#B08A3E]">
                  Governance & Welfare
                </span>
                <span className="h-px w-10 bg-[#C5A15B]" />
              </div>
              <h2 className="font-serif text-3xl font-semibold leading-tight text-[#12395B] sm:text-4xl">
                Statutory Committees &{" "}
                <span className="italic text-[#B08A3E]">Redressal Cells</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {committees.map((comm, cIdx) => (
                <div
                  key={cIdx}
                  className="shine-card group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#C5A15B]/30 bg-white p-6 shadow-[0_12px_40px_-20px_rgba(0,0,0,0.25)] transition-all duration-500 hover:-translate-y-2 hover:border-[#A30D2D]/40 hover:shadow-[0_30px_60px_-25px_rgba(163,13,45,0.45)]"
                >
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#C5A15B] to-transparent opacity-60 transition-opacity group-hover:opacity-100" />
                  <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#C5A15B]/10 transition-transform duration-500 group-hover:scale-150" />
                  <div className="shine-bar pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/60 to-transparent" />

                  <div className="relative space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#FBF3E2] to-[#F2E3BE] text-[#8C6A22] ring-1 ring-[#C5A15B]/40 transition-all duration-300 group-hover:from-[#A30D2D] group-hover:to-[#5E0A1F] group-hover:text-white group-hover:ring-transparent">
                        <ShieldCheck className="h-5 w-5" />
                      </div>
                      <h3 className="font-serif text-lg font-bold text-[#12395B] transition-colors group-hover:text-[#A30D2D]">
                        {comm.name}
                      </h3>
                    </div>
                    <p className="text-xs leading-relaxed text-[#6B665F]">
                      {comm.desc}
                    </p>
                  </div>

                  <div className="relative mt-5 space-y-1.5 border-t border-dashed border-[#C5A15B]/40 pt-4 text-xs text-[#6B665F]">
                    <div>
                      <strong className="text-[#12395B]">Head:</strong>{" "}
                      {comm.head}
                    </div>
                    <div>
                      <strong className="text-[#12395B]">
                        Helpline / Contact:
                      </strong>{" "}
                      <span className="font-semibold text-[#A30D2D]">
                        {comm.email}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Download Official Disclosure PDFs */}
          <div id="compliance-docs" className="scroll-mt-6 space-y-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <div className="flex items-center gap-3">
                  <span className="h-px w-10 bg-[#C5A15B]" />
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B08A3E]">
                    Public Records
                  </span>
                </div>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-[#12395B] sm:text-4xl">
                  Official Compliance Documents &{" "}
                  <span className="italic text-[#B08A3E]">EoA Orders</span>
                </h2>
              </div>
              <Link
                href="/downloads"
                className="group inline-flex w-fit items-center gap-2 rounded-full border border-[#C5A15B] bg-white px-5 py-2.5 text-xs font-bold text-[#A30D2D] shadow-sm transition-all hover:bg-[#A30D2D] hover:text-white hover:shadow-lg"
              >
                View All Downloads
                <ExternalLink className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {downloads.map((doc, dIdx) => (
                <div
                  key={dIdx}
                  className="shine-card group relative flex items-center justify-between gap-4 overflow-hidden rounded-3xl border border-[#C5A15B]/30 bg-white p-5 shadow-[0_12px_40px_-20px_rgba(0,0,0,0.2)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#A30D2D]/40 hover:shadow-[0_25px_50px_-20px_rgba(163,13,45,0.35)]"
                >
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#C5A15B] to-transparent opacity-60 transition-opacity group-hover:opacity-100" />
                  <div className="shine-bar pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/60 to-transparent" />

                  <div className="relative min-w-0 space-y-1">
                    <span className="inline-block rounded-full bg-[#F9EDEF] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#A30D2D]">
                      {doc.category}
                    </span>
                    <h3 className="line-clamp-1 font-serif text-sm font-bold text-[#12395B] transition-colors group-hover:text-[#A30D2D]">
                      {doc.title}
                    </h3>
                    <span className="block text-[11px] font-medium text-[#77727A]">
                      {doc.format} • {doc.size}
                    </span>
                  </div>

                  <a
                    href={doc.link}
                    download={doc.link ? doc.link.split("/").pop() : undefined}
                    className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#FBF3E2] to-[#F2E3BE] text-[#8C6A22] ring-1 ring-[#C5A15B]/40 transition-all duration-300 hover:from-[#A30D2D] hover:to-[#5E0A1F] hover:text-white hover:ring-transparent"
                    aria-label={`Download ${doc.title}`}
                  >
                    <Download className="h-4 w-4" />
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Panel */}
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#2A050F] via-[#5E0A1F] to-[#A30D2D] p-8 shadow-[0_40px_80px_-30px_rgba(163,13,45,0.6)] sm:p-12">
            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#C5A15B]/30 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-[#E6C677]/15 blur-3xl" />
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.06]"
              style={{
                backgroundImage:
                  "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
                backgroundSize: "36px 36px",
              }}
            />
            <div className="relative flex flex-col items-center justify-between gap-8 md:flex-row">
              <div className="flex items-start gap-5">
                <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-[#E6C677] backdrop-blur sm:flex">
                  <FileText className="h-7 w-7" />
                </div>
                <div className="space-y-2 text-center md:text-left">
                  <h4 className="font-serif text-xl font-bold text-white sm:text-2xl">
                    Looking for Complete Institutional Downloads & Circulars?
                  </h4>
                  <p className="max-w-xl text-sm leading-relaxed text-white/75">
                    Access our full archive of AICTE Extension of Approval
                    (EoA) letters, academic calendars, and statutory forms.
                  </p>
                </div>
              </div>
              <Link
                href="/downloads"
                className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-[#F7E3A8] to-[#C5A15B] px-8 py-4 text-sm font-extrabold text-[#2A050F] shadow-xl shadow-black/30 transition-all hover:-translate-y-0.5 hover:shadow-2xl"
              >
                View All Downloads
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}