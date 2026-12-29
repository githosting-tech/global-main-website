import Link from "next/link";
import {
  Download,
  FileText,
  Sparkles,
  Award,
  ShieldCheck,
  Home,
  ChevronRight,
  FolderArchive,
  BookOpen,
  Calendar,
  FileCheck2,
  ScrollText,
  Landmark,
} from "lucide-react";
import { getMandatoryData } from "@/services/contentService";
import { getPageSeo } from "@/lib/seo/pageMetadata";

export const metadata = getPageSeo("/downloads");

/* Decorative patterns (pure CSS) */
const archiveGridPattern = {
  backgroundImage:
    "linear-gradient(rgba(231,201,135,0.16) 1px, transparent 1px), linear-gradient(90deg, rgba(231,201,135,0.16) 1px, transparent 1px), linear-gradient(rgba(197,161,91,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(197,161,91,0.06) 1px, transparent 1px)",
  backgroundSize: "64px 64px, 64px 64px, 16px 16px, 16px 16px",
  maskImage: "radial-gradient(ellipse at center, black 38%, transparent 82%)",
  WebkitMaskImage:
    "radial-gradient(ellipse at center, black 38%, transparent 82%)",
};

const dotPattern = {
  backgroundImage: "radial-gradient(rgba(163,13,45,0.10) 1px, transparent 1px)",
  backgroundSize: "22px 22px",
};

export default async function DownloadsPage() {
  const mandatoryData = await getMandatoryData();
  return (
    <>
      {/* Custom Royal Repository & Document Vault Kinetic Animations */}
      <style>{`
        @keyframes vaultSpinSlow {
          to { transform: rotate(360deg); }
        }
        @keyframes vaultSpinReverse {
          to { transform: rotate(-360deg); }
        }
        @keyframes archiveHalo {
          0%, 100% { transform: scale(0.92); opacity: 0.45; }
          50% { transform: scale(1.14); opacity: 0.88; }
        }
        @keyframes docFloat {
          0%, 100% { transform: translateY(0px) rotate(var(--r, 0deg)); }
          50% { transform: translateY(-10px) rotate(var(--r, 0deg)); }
        }
        .vault-spin-slow { animation: vaultSpinSlow 52s linear infinite; }
        .vault-spin-rev { animation: vaultSpinReverse 34s linear infinite; }
        .archive-halo { animation: archiveHalo 4.8s ease-in-out infinite; }
        .doc-float { animation: docFloat 6s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .vault-spin-slow, .vault-spin-rev, .archive-halo, .doc-float { animation: none; }
        }
      `}</style>

      {/* ================= ULTRA-PREMIUM FIXED-HEIGHT OFFICIAL REPOSITORY ROYAL HERO ================= */}
      <header className="relative isolate overflow-hidden bg-[#16050D] text-white border-b-2 border-[#C5A15B]/80 min-h-[470px] lg:h-[520px] flex items-center">
        {/* Multi-layered Imperial Garnet, Royal Wine & Brushed Champagne Gold Backdrop */}
        <div className="absolute inset-0 -z-10" aria-hidden="true">
          <div className="absolute inset-0 bg-gradient-to-br from-[#340618] via-[#890B28] to-[#1E040E]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(248,217,144,0.36),transparent_54%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(197,161,91,0.18),transparent_62%)]" />
          <div className="absolute inset-0" style={archiveGridPattern} />

          {/* Diagonal Heritage Silk Pinstripes */}
          <div
            className="absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                "repeating-linear-gradient(-45deg, #F8D990 0px, #F8D990 1px, transparent 1px, transparent 15px)",
            }}
          />

          {/* Ambient Radial Glows */}
          <div className="absolute -top-28 left-1/4 w-[440px] h-[440px] rounded-full bg-[#C5A15B]/22 blur-3xl" />
          <div className="absolute -bottom-32 -left-20 w-[400px] h-[400px] rounded-full bg-black/55 blur-3xl" />

          {/* Giant Translucent Archive Crest Watermark */}
          <FolderArchive
            className="hidden xl:block absolute -right-10 -bottom-12 w-96 h-96 text-[#F8D990]/[0.055] -rotate-12"
            strokeWidth={0.85}
          />
        </div>

        {/* Top Shimmer Gold Hairline */}
        <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#520620] via-[#F8D990] to-[#520620]" />

        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Editorial Title Column (Span 8) */}
            <div className="lg:col-span-8 space-y-5">
              {/* Top Row: Breadcrumbs + Prestige Badge */}
              <div className="flex flex-wrap items-center gap-3">
                <nav
                  aria-label="Breadcrumb"
                  className="inline-flex flex-wrap items-center gap-1.5 text-xs font-medium text-white/85 bg-black/30 backdrop-blur-md border border-[#C5A15B]/40 rounded-full px-4 py-1.5 shadow-sm"
                >
                  <Link
                    href="/"
                    className="flex items-center gap-1 hover:text-[#F8D990] transition-colors"
                  >
                    <Home className="w-3.5 h-3.5 text-[#E7C987]" /> Home
                  </Link>
                  <ChevronRight className="w-3.5 h-3.5 text-[#C5A15B]/60" />
                  <span className="text-white/85">
                    Institutional Information
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 text-[#C5A15B]/60" />
                  <span className="text-[#F8D990] font-semibold">
                    Downloads
                  </span>
                </nav>

                <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#1B0A10] bg-gradient-to-r from-[#F8D990] via-[#E7C987] to-[#C5A15B] px-4 py-1.5 rounded-full shadow-lg shadow-[#C5A15B]/35">
                  <Sparkles className="w-3.5 h-3.5" />
                  Official Resources
                </span>
              </div>

              {/* Display Heading */}
              <h1 className="font-serif font-black leading-[1.07] tracking-tight text-3xl sm:text-4xl lg:text-[50px]">
                <span className="text-white block">Downloads &</span>
                <span className="bg-gradient-to-r from-[#F8D990] via-[#E7C987] to-[#FFF2CC] bg-clip-text text-transparent">
                  Academic Documents
                </span>
              </h1>

              {/* Signature Gold & Diamond Rail */}
              <div className="flex items-center gap-3" aria-hidden="true">
                <span className="h-[3px] w-20 rounded-full bg-gradient-to-r from-[#F8D990] to-[#C5A15B]" />
                <span className="h-2.5 w-2.5 rotate-45 border border-[#F8D990] bg-[#A30D2D]" />
                <span className="h-[2px] w-8 rounded-full bg-[#C5A15B]/60" />
              </div>

              {/* Subtitle */}
              <p className="max-w-2xl text-sm sm:text-base leading-[1.8] text-white/85 pl-4 border-l-2 border-[#C5A15B]/85">
                Centralized repository of official prospectuses, university
                syllabi, academic calendars, AICTE approval letters, and
                administrative forms.
              </p>

              {/* 3 Certified Repository Highlight Chips */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 max-w-2xl">
                <div className="flex items-center gap-2.5 rounded-2xl bg-white/[0.08] backdrop-blur-md border border-white/15 px-3.5 py-2.5">
                  <span className="w-8 h-8 shrink-0 rounded-xl bg-gradient-to-br from-[#F8D990] to-[#C5A15B] text-[#1B0A10] flex items-center justify-center shadow">
                    <BookOpen className="w-4 h-4" />
                  </span>
                  <div className="text-xs">
                    <strong className="text-white block leading-tight">
                      University Syllabi
                    </strong>
                    <span className="text-[10px] text-white/70">
                      RGPV & RDVV Schemes
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 rounded-2xl bg-white/[0.08] backdrop-blur-md border border-white/15 px-3.5 py-2.5">
                  <span className="w-8 h-8 shrink-0 rounded-xl bg-white/10 border border-[#C5A15B]/45 text-[#F8D990] flex items-center justify-center">
                    <ShieldCheck className="w-4 h-4" />
                  </span>
                  <div className="text-xs">
                    <strong className="text-white block leading-tight">
                      AICTE Approvals
                    </strong>
                    <span className="text-[10px] text-white/70">
                      Mandatory Disclosures
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 rounded-2xl bg-white/[0.08] backdrop-blur-md border border-white/15 px-3.5 py-2.5">
                  <span className="w-8 h-8 shrink-0 rounded-xl bg-white/10 border border-[#C5A15B]/45 text-[#F8D990] flex items-center justify-center">
                    <Calendar className="w-4 h-4" />
                  </span>
                  <div className="text-xs">
                    <strong className="text-white block leading-tight">
                      Calendars & Forms
                    </strong>
                    <span className="text-[10px] text-white/70">
                      Brochures & Schedules
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Certified Digital Vault Medallion & Document Satellites (Span 4) */}
            <div
              className="lg:col-span-4 hidden lg:flex items-center justify-center relative h-[350px]"
              aria-hidden="true"
            >
              {/* Soft Pulsing Gold Aura */}
              <div className="archive-halo absolute w-56 h-56 rounded-full bg-gradient-to-br from-[#F8D990]/30 via-[#A30D2D]/30 to-transparent blur-xl" />

              {/* Rotating Orbital Precision Rings */}
              <div className="vault-spin-slow absolute w-[315px] h-[315px] rounded-full border border-dashed border-[#C5A15B]/50" />
              <div className="vault-spin-rev absolute w-[248px] h-[248px] rounded-full border border-dotted border-white/25" />

              {/* Center Royal Archive Medallion */}
              <div className="relative z-10 w-36 h-36 rounded-full p-[2.5px] bg-gradient-to-br from-[#F8D990] via-[#C5A15B] to-[#720D27] shadow-[0_25px_60px_-10px_rgba(0,0,0,0.8)]">
                <div className="w-full h-full rounded-full bg-gradient-to-br from-[#3B0615] via-[#720D27] to-[#1D050B] flex flex-col items-center justify-center text-center p-3">
                  <Download
                    className="w-12 h-12 text-[#F8D990] drop-shadow"
                    strokeWidth={1.6}
                  />
                  <span className="mt-1.5 text-[9px] font-extrabold uppercase tracking-[0.2em] text-[#E7C987]">
                    Certified PDFs
                  </span>
                </div>
              </div>

              {/* 4 Floating Document Satellite Cards */}
              <div
                className="doc-float absolute top-3 left-5 w-14 h-14 rounded-2xl bg-[#2A0610]/90 backdrop-blur-xl border border-[#C5A15B]/55 shadow-xl flex items-center justify-center text-[#F8D990]"
                style={{ "--r": "-6deg" }}
              >
                <FileText className="w-6 h-6" strokeWidth={1.7} />
              </div>

              <div
                className="doc-float absolute top-4 right-4 w-14 h-14 rounded-2xl bg-gradient-to-br from-[#F8D990] to-[#C5A15B] shadow-xl flex items-center justify-center text-[#1B0A10]"
                style={{ "--r": "8deg", animationDelay: "1.5s" }}
              >
                <FileCheck2 className="w-6 h-6" strokeWidth={1.8} />
              </div>

              <div
                className="doc-float absolute bottom-5 left-6 w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/25 shadow-xl flex items-center justify-center text-white"
                style={{ "--r": "6deg", animationDelay: "3s" }}
              >
                <ScrollText className="w-6 h-6" strokeWidth={1.7} />
              </div>

              <div
                className="doc-float absolute bottom-3 right-6 w-14 h-14 rounded-2xl bg-[#2A0610]/90 backdrop-blur-xl border border-[#C5A15B]/55 shadow-xl flex items-center justify-center text-[#E7C987]"
                style={{ "--r": "-8deg", animationDelay: "4.5s" }}
              >
                <Landmark className="w-6 h-6" strokeWidth={1.7} />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Gold Gradient Line */}
        <div className="absolute bottom-0 inset-x-0 h-[4px] bg-gradient-to-r from-[#520620] via-[#F8D990] to-[#520620]" />
      </header>

      {/* ================= CONTENT ================= */}
      <section className="relative overflow-hidden py-20 bg-gradient-to-b from-white via-[#FDFBFB] to-white border-b border-gray-200">
        {/* Background decoration */}
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
        >
          <div
            className="absolute inset-x-0 top-0 h-[480px] opacity-70"
            style={dotPattern}
          />
          <div className="absolute -top-32 -left-32 w-[420px] h-[420px] rounded-full bg-[#A30D2D]/10 blur-3xl" />
          <div className="absolute top-1/3 -right-40 w-[460px] h-[460px] rounded-full bg-[#C5A15B]/15 blur-3xl" />
          <div className="absolute bottom-0 left-1/4 w-[380px] h-[380px] rounded-full bg-[#A30D2D]/5 blur-3xl" />
          <FolderArchive
            className="absolute top-36 right-8 w-60 h-60 text-[#A30D2D]/[0.04] -rotate-12 hidden lg:block"
            strokeWidth={1}
          />
          <FileText
            className="absolute bottom-28 left-4 w-56 h-56 text-[#C5A15B]/[0.07] rotate-6 hidden lg:block"
            strokeWidth={1}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Section Editorial Header */}
          <div className="max-w-3xl space-y-5 relative pl-6 border-l-2 border-[#C5A15B]/60">
            <span className="absolute -left-[5px] top-1 w-2 h-2 rounded-full bg-[#A30D2D] ring-4 ring-[#A30D2D]/15" />

            <span className="inline-flex items-center gap-2 text-xs font-bold text-[#A30D2D] uppercase tracking-[0.2em]">
              <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#A30D2D] to-[#7A0A22] text-white flex items-center justify-center shadow-lg shadow-[#A30D2D]/25">
                <FolderArchive className="w-[18px] h-[18px]" />
              </span>
              Document Archive
            </span>

            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#242126] font-serif leading-tight tracking-tight">
              Official University Circulars & Downloadable PDFs
            </h2>

            <div className="flex items-center gap-2" aria-hidden="true">
              <span className="h-[3px] w-16 rounded-full bg-gradient-to-r from-[#A30D2D] to-[#C5A15B]" />
              <span className="h-[3px] w-3 rounded-full bg-[#C5A15B]/60" />
              <span className="h-[3px] w-1.5 rounded-full bg-[#C5A15B]/30" />
            </div>

            <p className="text-sm sm:text-[15px] text-[#77727A] leading-[1.9]">
              All documents listed below are certified public resources issued
              by Baderia Global Institute of Engineering & Management in
              coordination with AICTE, RGPV Bhopal, and RDVV Jabalpur.
            </p>
          </div>

          {/* Downloads Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {mandatoryData.downloadsList.map((item, idx) => (
              <div
                key={idx}
                className="group relative rounded-[26px] p-[1.5px] bg-gradient-to-br from-[#C5A15B]/55 via-[#EBDDDF] to-[#C5A15B]/40 hover:from-[#C5A15B] hover:via-[#A30D2D] hover:to-[#C5A15B] shadow-[0_14px_35px_-16px_rgba(50,25,25,0.25)] hover:shadow-[0_32px_65px_-20px_rgba(163,13,45,0.42)] hover:-translate-y-2 transition-all duration-500 flex flex-col"
              >
                <div className="relative h-full overflow-hidden rounded-[24.5px] bg-gradient-to-br from-white via-[#FFFEFC] to-[#FBF2E4] p-6 sm:p-7 flex flex-col justify-between">
                  {/* Top Hover Progress Bar */}
                  <span className="absolute top-0 left-0 h-1 w-0 bg-gradient-to-r from-[#A30D2D] via-[#C5A15B] to-[#720D27] transition-all duration-700 group-hover:w-full" />

                  {/* Ambient Glow & Translucent Document Watermark */}
                  <div className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-[#C5A15B]/15 blur-2xl transition-all duration-700 group-hover:scale-150 group-hover:bg-[#C5A15B]/30" />
                  <FileText
                    className="pointer-events-none absolute right-4 bottom-12 h-20 w-20 text-[#A30D2D]/[0.05] transition-all duration-700 group-hover:rotate-12 group-hover:scale-110 group-hover:text-[#C5A15B]/[0.15]"
                    strokeWidth={1.2}
                  />

                  <div className="relative space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#A30D2D] to-[#65091D] border border-[#C5A15B]/60 shadow-md transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105">
                          <FileText className="w-4 h-4 text-[#F8D990]" />
                        </span>
                        <span className="text-[10px] font-extrabold uppercase tracking-[0.14em] bg-gradient-to-r from-[#F9EDEF] to-[#FBF3E3] text-[#A30D2D] px-3 py-1 rounded-full border border-[#C5A15B]/40 shadow-xs">
                          {item.category}
                        </span>
                      </div>

                      <span className="text-[11px] font-bold text-[#77727A] bg-white/85 px-2.5 py-1 rounded-full border border-[#C5A15B]/30 shrink-0">
                        {item.format} • {item.size}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-serif font-black text-base text-[#242126] leading-snug group-hover:text-[#A30D2D] transition-colors duration-300">
                        {item.title}
                      </h3>
                      <div className="mt-2.5 flex items-center gap-1.5">
                        <span className="h-[3px] w-8 rounded-full bg-gradient-to-r from-[#A30D2D] to-[#C5A15B] transition-all duration-500 group-hover:w-16" />
                        <span className="h-[3px] w-2 rounded-full bg-[#C5A15B]/70" />
                      </div>
                    </div>
                  </div>

                  <div className="relative pt-4 mt-6 border-t border-[#C5A15B]/30 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#77727A]">
                      <Award className="w-3.5 h-3.5 text-[#C5A15B]" />
                      Certified PDF
                    </span>

                    <a
                      href={item.link}
                      download={item.link.split("/").pop()}
                      className="inline-flex items-center gap-1.5 text-xs font-extrabold text-white bg-gradient-to-r from-[#A30D2D] to-[#720D27] hover:from-[#8C0B26] hover:to-[#59071A] px-4 py-2 rounded-xl border border-[#C5A15B]/40 shadow-sm hover:shadow-md transition-all duration-300"
                    >
                      <Download className="w-3.5 h-3.5 text-[#F8D990]" />
                      <span>Download File</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}