import Link from "next/link";
import {
  HeartPulse,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Building2,
  Hospital,
  Sparkles,
  Award,
  Home,
  ChevronRight,
  Clock,
  Users,
  Landmark,
  FileText,
  GraduationCap,
  Briefcase,
  Stethoscope,
  Activity,
  Cross,
  ClipboardPlus,
} from "lucide-react";
import { getPrograms } from "@/services/contentService";
import { getPageSeo } from "@/lib/seo/pageMetadata";

export const metadata = getPageSeo("/departments/mba-hospital-admin");

/* Decorative patterns (pure CSS) */
const clinicalGridPattern = {
  backgroundImage:
    "linear-gradient(rgba(231,201,135,0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(231,201,135,0.14) 1px, transparent 1px)",
  backgroundSize: "44px 44px",
  maskImage: "radial-gradient(ellipse at center, black 35%, transparent 78%)",
  WebkitMaskImage:
    "radial-gradient(ellipse at center, black 35%, transparent 78%)",
};

const dotPattern = {
  backgroundImage: "radial-gradient(rgba(163,13,45,0.10) 1px, transparent 1px)",
  backgroundSize: "22px 22px",
};

const smallGrid = {
  backgroundImage:
    "linear-gradient(rgba(197,161,91,0.10) 1px, transparent 1px), linear-gradient(90deg, rgba(197,161,91,0.10) 1px, transparent 1px)",
  backgroundSize: "34px 34px",
};

export default async function MbaHospitalAdminPage() {
  const programsData = await getPrograms();
  const prog = programsData.find((p) => p.id === "mba-hospital") || { highlights: [], careers: [] };

  return (
    <>
      {/* Custom Healthcare Pulse & Clinical Governance Hero Animations */}
      <style>{`
        @keyframes heartbeatHalo {
          0%, 100% { transform: scale(0.92); opacity: 0.45; }
          35% { transform: scale(1.14); opacity: 0.85; }
          70% { transform: scale(0.98); opacity: 0.55; }
        }
        @keyframes medFloat {
          0%, 100% { transform: translateY(0px) rotate(var(--r, 0deg)); }
          50% { transform: translateY(-10px) rotate(var(--r, 0deg)); }
        }
        @keyframes ringRotate {
          to { transform: rotate(360deg); }
        }
        .heartbeat-halo { animation: heartbeatHalo 4.2s ease-in-out infinite; }
        .med-float { animation: medFloat 6s ease-in-out infinite; }
        .ring-rotate { animation: ringRotate 54s linear infinite; }
        @media (prefers-reduced-motion: reduce) {
          .heartbeat-halo, .med-float, .ring-rotate { animation: none; }
        }
      `}</style>

      {/* ================= FIXED-HEIGHT HEALTHCARE LEADERSHIP ROYAL HERO ================= */}
      <header className="relative isolate overflow-hidden bg-[#18060C] text-white border-b-2 border-[#C5A15B]/75 min-h-[460px] lg:min-h-[510px] flex items-center">
        {/* Multi-layered Crimson, Deep Burgundy & Champagne Gold Backdrop */}
        <div className="absolute inset-0 -z-10" aria-hidden="true">
          <div className="absolute inset-0 bg-gradient-to-br from-[#3B0615] via-[#8F0B27] to-[#22040C]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(197,161,91,0.36),transparent_55%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(0,0,0,0.6),transparent_62%)]" />
          <div className="absolute inset-0" style={clinicalGridPattern} />

          {/* Diagonal Heritage Pattern */}
          <div
            className="absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, #F8D990 0px, #F8D990 1px, transparent 1px, transparent 16px)",
            }}
          />

          {/* Ambient Radial Glows */}
          <div className="absolute -top-28 left-1/4 w-[420px] h-[420px] rounded-full bg-[#C5A15B]/20 blur-3xl" />
          <div className="absolute -bottom-32 -left-20 w-[380px] h-[380px] rounded-full bg-black/50 blur-3xl" />

          {/* Translucent Hospital Watermark */}
          <Hospital
            className="hidden xl:block absolute right-10 -bottom-10 w-80 h-80 text-[#F8D990]/[0.05] -rotate-12"
            strokeWidth={0.9}
          />
        </div>

        {/* Top Gold Shimmer Line */}
        <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#59071A] via-[#F8D990] to-[#59071A]" />

        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Editorial Title Column (Span 8) */}
            <div className="lg:col-span-8 space-y-5">
              {/* Top Row: Breadcrumbs + Badge */}
              <div className="flex flex-wrap items-center gap-3">
                <nav
                  aria-label="Breadcrumb"
                  className="inline-flex flex-wrap items-center gap-1.5 text-xs font-medium text-white/80 bg-black/25 backdrop-blur-md border border-[#C5A15B]/35 rounded-full px-4 py-1.5"
                >
                  <Link
                    href="/"
                    className="flex items-center gap-1 hover:text-[#F8D990] transition-colors"
                  >
                    <Home className="w-3.5 h-3.5 text-[#E7C987]" /> Home
                  </Link>
                  <ChevronRight className="w-3.5 h-3.5 text-[#C5A15B]/60" />
                  <Link
                    href="/academics"
                    className="hover:text-[#F8D990] transition-colors"
                  >
                    Academics
                  </Link>
                  <ChevronRight className="w-3.5 h-3.5 text-[#C5A15B]/60" />
                  <span className="text-[#F8D990] font-semibold">
                    MBA Hospital Administration
                  </span>
                </nav>

                <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#1B0A10] bg-gradient-to-r from-[#F8D990] via-[#E7C987] to-[#C5A15B] px-4 py-1.5 rounded-full shadow-lg shadow-[#C5A15B]/30">
                  <Sparkles className="w-3.5 h-3.5" />
                  Specialized MBA
                </span>
              </div>

              {/* Display Heading */}
              <h1 className="font-serif font-black leading-[1.08] tracking-tight text-3xl sm:text-4xl lg:text-[46px]">
                <span className="text-white block">
                  MBA in Hospital Administration &
                </span>
                <span className="bg-gradient-to-r from-[#F8D990] via-[#E7C987] to-[#FFF2CC] bg-clip-text text-transparent">
                  Health Care Management
                </span>
              </h1>

              {/* Signature Gold & Diamond Rail */}
              <div className="flex items-center gap-3" aria-hidden="true">
                <span className="h-[3px] w-20 rounded-full bg-gradient-to-r from-[#F8D990] to-[#C5A15B]" />
                <span className="h-2.5 w-2.5 rotate-45 border border-[#F8D990] bg-[#A30D2D]" />
                <span className="h-[2px] w-8 rounded-full bg-[#C5A15B]/60" />
              </div>

              {/* Subtitle */}
              <p className="max-w-2xl text-sm sm:text-base leading-[1.8] text-white/85 pl-4 border-l-2 border-[#C5A15B]/80">
                Addressing the acute leadership demand in modern multi-specialty
                healthcare, clinical governance, medical tourism, and health
                insurance.
              </p>

              {/* 3 Clinical Leadership Pillar Chips */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 max-w-2xl">
                <div className="flex items-center gap-2.5 rounded-2xl bg-white/[0.07] backdrop-blur-md border border-white/15 px-3.5 py-2.5">
                  <span className="w-8 h-8 shrink-0 rounded-xl bg-gradient-to-br from-[#F8D990] to-[#C5A15B] text-[#1B0A10] flex items-center justify-center shadow">
                    <ShieldCheck className="w-4 h-4" />
                  </span>
                  <div className="text-xs">
                    <strong className="text-white block leading-tight">
                      NABH & JCI Quality
                    </strong>
                    <span className="text-[10px] text-white/70">
                      Hospital Accreditation
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 rounded-2xl bg-white/[0.07] backdrop-blur-md border border-white/15 px-3.5 py-2.5">
                  <span className="w-8 h-8 shrink-0 rounded-xl bg-white/10 border border-[#C5A15B]/45 text-[#F8D990] flex items-center justify-center">
                    <Hospital className="w-4 h-4" />
                  </span>
                  <div className="text-xs">
                    <strong className="text-white block leading-tight">
                      Clinical Operations
                    </strong>
                    <span className="text-[10px] text-white/70">
                      Multi-Specialty Postings
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 rounded-2xl bg-white/[0.07] backdrop-blur-md border border-white/15 px-3.5 py-2.5">
                  <span className="w-8 h-8 shrink-0 rounded-xl bg-white/10 border border-[#C5A15B]/45 text-[#F8D990] flex items-center justify-center">
                    <HeartPulse className="w-4 h-4" />
                  </span>
                  <div className="text-xs">
                    <strong className="text-white block leading-tight">
                      Medical Tourism
                    </strong>
                    <span className="text-[10px] text-white/70">
                      & Health Insurance
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Clinical Crest & Healthcare Satellite Cluster (Span 4) */}
            <div
              className="lg:col-span-4 hidden lg:flex items-center justify-center relative h-[340px]"
              aria-hidden="true"
            >
              {/* Heartbeat Gold Aura */}
              <div className="heartbeat-halo absolute w-52 h-52 rounded-full bg-gradient-to-br from-[#C5A15B]/30 via-[#A30D2D]/25 to-transparent blur-xl" />

              {/* Rotating Orbital Precision Ring */}
              <div className="ring-rotate absolute w-[300px] h-[300px] rounded-full border border-dashed border-[#C5A15B]/45" />
              <div className="absolute w-[235px] h-[235px] rounded-full border border-dotted border-white/20" />

              {/* Center Healthcare Leadership Medallion */}
              <div className="relative z-10 w-36 h-36 rounded-full p-[2px] bg-gradient-to-br from-[#F8D990] via-[#C5A15B] to-[#720D27] shadow-[0_25px_60px_-10px_rgba(0,0,0,0.75)]">
                <div className="w-full h-full rounded-full bg-gradient-to-br from-[#3B0615] via-[#720D27] to-[#1D050B] flex flex-col items-center justify-center text-center p-3">
                  <HeartPulse
                    className="w-12 h-12 text-[#F8D990] drop-shadow"
                    strokeWidth={1.6}
                  />
                  <span className="mt-1.5 text-[9px] font-extrabold uppercase tracking-[0.2em] text-[#E7C987]">
                    RDVV • MHA / MBA
                  </span>
                </div>
              </div>

              {/* 4 Floating Healthcare Satellite Cards */}
              <div
                className="med-float absolute top-3 left-5 w-14 h-14 rounded-2xl bg-[#2A0610]/90 backdrop-blur-xl border border-[#C5A15B]/55 shadow-xl flex items-center justify-center text-[#F8D990]"
                style={{ "--r": "-6deg" }}
              >
                <Hospital className="w-6 h-6" strokeWidth={1.7} />
              </div>

              <div
                className="med-float absolute top-5 right-5 w-14 h-14 rounded-2xl bg-gradient-to-br from-[#F8D990] to-[#C5A15B] shadow-xl flex items-center justify-center text-[#1B0A10]"
                style={{ "--r": "8deg", animationDelay: "1.5s" }}
              >
                <Stethoscope className="w-6 h-6" strokeWidth={1.8} />
              </div>

              <div
                className="med-float absolute bottom-5 left-7 w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/25 shadow-xl flex items-center justify-center text-white"
                style={{ "--r": "6deg", animationDelay: "3s" }}
              >
                <Activity className="w-6 h-6" strokeWidth={1.7} />
              </div>

              <div
                className="med-float absolute bottom-3 right-7 w-14 h-14 rounded-2xl bg-[#2A0610]/90 backdrop-blur-xl border border-[#C5A15B]/55 shadow-xl flex items-center justify-center text-[#E7C987]"
                style={{ "--r": "-8deg", animationDelay: "4.5s" }}
              >
                <ClipboardPlus className="w-6 h-6" strokeWidth={1.7} />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Gold Gradient Line */}
        <div className="absolute bottom-0 inset-x-0 h-[4px] bg-gradient-to-r from-[#59071A] via-[#F8D990] to-[#59071A]" />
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
          <HeartPulse
            className="absolute top-40 right-8 w-60 h-60 text-[#A30D2D]/[0.04] -rotate-12 hidden lg:block"
            strokeWidth={1}
          />
          <Hospital
            className="absolute bottom-32 left-4 w-56 h-56 text-[#C5A15B]/[0.07] rotate-6 hidden lg:block"
            strokeWidth={1}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Editorial Column (Span 8) */}
            <div className="lg:col-span-8 space-y-7">
              <div className="space-y-5 relative pl-6 border-l-2 border-[#C5A15B]/60">
                <span className="absolute -left-[5px] top-1 w-2 h-2 rounded-full bg-[#A30D2D] ring-4 ring-[#A30D2D]/15" />

                <span className="inline-flex items-center gap-2 text-xs font-bold text-[#A30D2D] uppercase tracking-[0.2em]">
                  <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#A30D2D] to-[#7A0A22] text-white flex items-center justify-center shadow-lg shadow-[#A30D2D]/25">
                    <GraduationCap className="w-[18px] h-[18px]" />
                  </span>
                  Healthcare Management Excellence
                </span>

                <h2 className="text-2xl sm:text-4xl font-extrabold text-[#242126] font-serif leading-tight tracking-tight">
                  Pioneering Professional Healthcare Governance in Central India
                </h2>

                <div className="flex items-center gap-2" aria-hidden="true">
                  <span className="h-[3px] w-16 rounded-full bg-gradient-to-r from-[#A30D2D] to-[#C5A15B]" />
                  <span className="h-[3px] w-3 rounded-full bg-[#C5A15B]/60" />
                  <span className="h-[3px] w-1.5 rounded-full bg-[#C5A15B]/30" />
                </div>

                <p className="text-sm sm:text-[15px] text-[#77727A] leading-[1.9]">
                  {prog.overview}
                </p>
                <p className="text-sm sm:text-[15px] text-[#77727A] leading-[1.9]">
                  Affiliated to Rani Durgawati Vishwavidyalaya (RDVV) and
                  approved by AICTE, this program prepares medical doctors
                  (MBBS, BDS, BAMS, BHMS), nursing professionals (B.Sc Nursing),
                  pharmacy graduates (B.Pharm), and life sciences degree holders
                  to lead operations, NABH/JCI quality accreditations, and
                  patient relations across premier hospital chains.
                </p>
              </div>

              {/* Highlights */}
              <div className="relative overflow-hidden p-7 rounded-3xl bg-gradient-to-br from-[#FAF8F8] via-white to-[#F9EDEF] border border-[#C5A15B]/40 shadow-lg shadow-[#A30D2D]/5 space-y-4">
                <span className="absolute left-0 top-0 h-full w-1.5 bg-gradient-to-b from-[#A30D2D] via-[#C5A15B] to-[#A30D2D]" />
                <Award
                  className="pointer-events-none absolute -right-6 -top-6 w-36 h-36 text-[#A30D2D]/[0.05]"
                  strokeWidth={1}
                />

                <h3 className="relative flex items-center gap-3 text-base font-bold text-[#242126] font-serif">
                  <span className="w-10 h-10 rounded-xl bg-[#F9EDEF] text-[#A30D2D] flex items-center justify-center">
                    <Award className="w-5 h-5" />
                  </span>
                  Key Program Highlights
                </h3>
                <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {prog.highlights.map((hl, hIdx) => (
                    <div
                      key={hIdx}
                      className="flex items-start gap-2.5 text-xs text-gray-800 bg-white/90 border border-gray-100 hover:border-[#A30D2D]/30 rounded-xl px-3.5 py-2.5 transition-colors"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#A30D2D] shrink-0 mt-0.5" />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Careers */}
              <div className="space-y-4">
                <h3 className="flex items-center gap-3 text-base font-bold text-[#242126] font-serif">
                  <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#C5A15B] to-[#A8843E] text-white flex items-center justify-center shadow-md shadow-[#C5A15B]/30">
                    <Briefcase className="w-5 h-5" />
                  </span>
                  Career Pathways & Roles
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {prog.careers.map((car, cIdx) => (
                    <span
                      key={cIdx}
                      className="group inline-flex items-center gap-1.5 bg-white border border-gray-200 hover:border-[#A30D2D]/40 hover:bg-[#F9EDEF] hover:-translate-y-0.5 shadow-sm hover:shadow-lg hover:shadow-[#A30D2D]/10 text-xs font-semibold text-[#242126] px-4 py-2 rounded-full transition-all duration-300"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-[#C5A15B] group-hover:text-[#A30D2D] transition-colors" />
                      {car}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Card: Quick Info & Apply */}
            <div className="lg:col-span-4 relative group lg:sticky lg:top-28">
              <div className="absolute -inset-1 rounded-[32px] bg-gradient-to-br from-[#C5A15B]/50 via-transparent to-[#A30D2D]/40 blur-sm opacity-70 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative bg-white rounded-[28px] border border-[#C5A15B]/40 shadow-xl shadow-[#A30D2D]/5 overflow-hidden">
                {/* Header band */}
                <div className="relative px-6 py-4 bg-gradient-to-r from-[#242126] via-[#3a1620] to-[#A30D2D] overflow-hidden">
                  <div
                    className="absolute inset-0 opacity-20"
                    style={smallGrid}
                  />
                  <HeartPulse
                    className="absolute -right-3 -bottom-4 w-20 h-20 text-[#C5A15B]/25"
                    strokeWidth={1.2}
                  />
                  <span className="relative flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.25em] text-[#C5A15B]">
                    <ShieldCheck className="w-4 h-4" />
                    Program Credentials
                  </span>
                </div>

                <div className="p-6 space-y-4 bg-gradient-to-b from-[#FAF8F8] to-white">
                  <div className="space-y-3 text-xs divide-y divide-gray-200/80">
                    <div className="pt-2 first:pt-0 flex items-start gap-3">
                      <span className="mt-0.5 w-8 h-8 shrink-0 rounded-lg bg-[#F9EDEF] text-[#A30D2D] flex items-center justify-center">
                        <Clock className="w-4 h-4" />
                      </span>
                      <div>
                        <span className="text-gray-500 block">Duration</span>
                        <strong className="text-sm text-[#242126]">
                          {prog.duration}
                        </strong>
                      </div>
                    </div>
                    <div className="pt-3 flex items-start gap-3">
                      <span className="mt-0.5 w-8 h-8 shrink-0 rounded-lg bg-[#A30D2D] text-white flex items-center justify-center shadow-md shadow-[#A30D2D]/30">
                        <Users className="w-4 h-4" />
                      </span>
                      <div>
                        <span className="text-gray-500 block">
                          Approved Intake
                        </span>
                        <strong className="text-sm text-[#A30D2D]">
                          {prog.intake}
                        </strong>
                      </div>
                    </div>
                    <div className="pt-3 flex items-start gap-3">
                      <span className="mt-0.5 w-8 h-8 shrink-0 rounded-lg bg-[#F9EDEF] text-[#A30D2D] flex items-center justify-center">
                        <Landmark className="w-4 h-4" />
                      </span>
                      <div>
                        <span className="text-gray-500 block">Affiliation</span>
                        <strong className="text-xs text-[#242126]">
                          {prog.affiliation}
                        </strong>
                      </div>
                    </div>
                    <div className="pt-3 flex items-start gap-3">
                      <span className="mt-0.5 w-8 h-8 shrink-0 rounded-lg bg-[#F9EDEF] text-[#A30D2D] flex items-center justify-center">
                        <FileText className="w-4 h-4" />
                      </span>
                      <div>
                        <span className="text-gray-500 block">Eligibility</span>
                        <p className="text-[11px] text-gray-700 leading-snug mt-1">
                          {prog.eligibility}
                        </p>
                      </div>
                    </div>
                  </div>

                  <Link
                    href="/admissions/apply"
                    className="group/btn w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#A30D2D] to-[#7A0A22] hover:from-[#8C0B26] hover:to-[#650819] text-white text-xs font-bold py-3.5 px-4 rounded-xl text-center transition-all shadow-lg shadow-[#A30D2D]/25 hover:shadow-xl hover:-translate-y-0.5"
                  >
                    Apply for MBA Hospital Admin
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}