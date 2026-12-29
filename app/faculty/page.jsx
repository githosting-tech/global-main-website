import PageHeader from "@/components/common/PageHeader";
import Link from "next/link";
import {
  UserCheck,
  Award,
  GraduationCap,
  Mail,
  ArrowRight,
  Sparkles,
  BookOpen,
  Star,
  Crown,
  Users,
} from "lucide-react";
import { getDepartments } from "@/services/contentService";
import { getPageSeo } from "@/lib/seo/pageMetadata";

export const metadata = getPageSeo("/faculty");

/* ---------- decorative helpers ---------- */
function Mandala({ className = "", style }) {
  return (
    <svg viewBox="0 0 200 200" className={className} style={style} fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="fc-mg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F7E3A8" />
          <stop offset="100%" stopColor="#C5A15B" />
        </linearGradient>
      </defs>
      <circle cx="100" cy="100" r="96" stroke="url(#fc-mg)" strokeWidth="0.6" strokeDasharray="2 4" />
      <circle cx="100" cy="100" r="78" stroke="url(#fc-mg)" strokeWidth="0.5" />
      <circle cx="100" cy="100" r="40" stroke="url(#fc-mg)" strokeWidth="0.5" />
      {Array.from({ length: 16 }).map((_, i) => (
        <g key={i} transform={`rotate(${i * 22.5} 100 100)`}>
          <path d="M100 8 C108 30 108 52 100 70 C92 52 92 30 100 8Z" stroke="url(#fc-mg)" strokeWidth="0.7" />
          <circle cx="100" cy="82" r="2" fill="url(#fc-mg)" />
        </g>
      ))}
      <circle cx="100" cy="100" r="6" fill="url(#fc-mg)" />
    </svg>
  );
}

function DotGrid({ className = "" }) {
  return (
    <div
      className={`pointer-events-none absolute ${className}`}
      style={{
        backgroundImage: "radial-gradient(circle, #C5A15B 1.5px, transparent 1.7px)",
        backgroundSize: "9px 9px",
        WebkitMaskImage: "linear-gradient(135deg, #000 0%, transparent 75%)",
        maskImage: "linear-gradient(135deg, #000 0%, transparent 75%)",
      }}
    />
  );
}

function Eyebrow({ children, icon: Icon }) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#C5A15B]" />
      <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.22em] text-[#B08A3E]">
        {Icon && <Icon className="h-4 w-4" />}
        {children}
      </span>
      <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#C5A15B]" />
    </div>
  );
}

export default async function FacultyPage() {
  const departmentsData = await getDepartments();
  const totalFaculty = departmentsData.reduce((sum, d) => sum + (d.faculty?.length || 0), 0);

  return (
    <>
      <style>{`
        @property --ang { syntax: '<angle>'; initial-value: 0deg; inherits: false; }
        @keyframes fcRise { from { opacity: 0; transform: translateY(22px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fcSpin { to { transform: rotate(360deg); } }
        @keyframes fcSpinRev { to { transform: rotate(-360deg); } }
        @keyframes fcAng { to { --ang: 360deg; } }
        @keyframes fcShine { from { transform: translateX(-130%) skewX(-20deg); } to { transform: translateX(480%) skewX(-20deg); } }
        @keyframes fcShimmer { 0% { background-position: 0% 50%; } 100% { background-position: 200% 50%; } }
        @keyframes fcTwinkle { 0%,100% { opacity: .35; transform: scale(1) rotate(0); } 50% { opacity: 1; transform: scale(1.25) rotate(14deg); } }
        @keyframes fcPulse { 0% { transform: scale(1); opacity: .55; } 100% { transform: scale(1.9); opacity: 0; } }
        @keyframes fcFloat { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }

        .fc-rise { animation: fcRise .8s cubic-bezier(.2,.8,.2,1) both; }
        .fc-spin { animation: fcSpin 120s linear infinite; }
        .fc-spin-rev { animation: fcSpinRev 80s linear infinite; }
        .fc-gold { background: linear-gradient(90deg,#B08A3E,#F7E3A8,#C5A15B,#8C6A22,#B08A3E); background-size: 200% auto; -webkit-background-clip: text; background-clip: text; color: transparent; animation: fcShimmer 6s linear infinite; }
        .fc-gold-light { background: linear-gradient(90deg,#F7E3A8,#fff,#E6C677,#C5A15B,#F7E3A8); background-size: 200% auto; -webkit-background-clip: text; background-clip: text; color: transparent; animation: fcShimmer 5s linear infinite; }
        .fc-twinkle { animation: fcTwinkle 4s ease-in-out infinite; }
        .fc-pulse { animation: fcPulse 2.6s ease-out infinite; }
        .fc-float { animation: fcFloat 5s ease-in-out infinite; }
        .fc-ring { background: conic-gradient(from var(--ang), #F7E3A8, #A30D2D, #C5A15B, #F7E3A8, #8C6A22, #F7E3A8); animation: fcAng 5s linear infinite; }

        .fc-card { position: relative; transition: transform .5s cubic-bezier(.2,.8,.2,1), box-shadow .5s; }
        .fc-card:hover { transform: translateY(-8px) perspective(900px) rotateX(2.5deg); box-shadow: 0 30px 60px -25px rgba(163,13,45,.45); }
        .fc-card .fc-border { opacity: 0; transition: opacity .4s; }
        .fc-card:hover .fc-border { opacity: 1; }
        .fc-card:hover .fc-sweep { animation: fcShine 1.2s ease; }
        .fc-card:hover .fc-avatar { transform: rotate(360deg) scale(1.06); }
        .fc-avatar { transition: transform .9s cubic-bezier(.2,.8,.2,1); }

        .fc-chip { transition: transform .3s, box-shadow .3s, background .3s, color .3s; }
        .fc-chip:hover { transform: translateY(-3px); box-shadow: 0 12px 25px -10px rgba(163,13,45,.5); }

        @media (prefers-reduced-motion: reduce) {
          .fc-rise,.fc-spin,.fc-spin-rev,.fc-gold,.fc-gold-light,.fc-twinkle,.fc-pulse,.fc-float,.fc-ring,.fc-card:hover .fc-sweep { animation: none !important; }
        }
      `}</style>

      <PageHeader
        badge="Academic Mentorship"
        title="Distinguished Faculty Directory"
        subtitle="Learn under seasoned professors, Ph.D. scholars, and researchers dedicated to technical rigor, innovation, and career mentorship."
        breadcrumbs={[
          { label: "Academics", href: "/academics" },
          { label: "Faculty Directory" },
        ]}
      />

      <section className="relative overflow-hidden border-b border-[#C5A15B]/20 bg-[#FFFCF7] py-20">
        {/* Ambient background */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage: "radial-gradient(circle, #C5A15B33 1px, transparent 1.2px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-[#C5A15B]/15 blur-3xl" />
        <div className="pointer-events-none absolute left-[-8rem] top-1/3 h-[420px] w-[420px] rounded-full bg-[#A30D2D]/8 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-[-8rem] h-[420px] w-[420px] rounded-full bg-[#12395B]/8 blur-3xl" />
        <Mandala className="fc-spin pointer-events-none absolute -right-48 top-24 hidden h-[560px] w-[560px] opacity-[0.12] lg:block" />
        <Mandala className="fc-spin-rev pointer-events-none absolute -left-56 top-[55%] hidden h-[520px] w-[520px] opacity-[0.09] lg:block" />
        <GraduationCap
          className="pointer-events-none absolute right-10 top-[38%] hidden h-64 w-64 -rotate-12 text-[#A30D2D]/[0.04] lg:block"
          strokeWidth={1}
        />
        <BookOpen
          className="pointer-events-none absolute bottom-24 left-6 hidden h-56 w-56 rotate-12 text-[#C5A15B]/[0.08] lg:block"
          strokeWidth={1}
        />

        <div className="relative mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
          {/* ================= INTRO ================= */}
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="fc-rise space-y-5 lg:col-span-8">
              <Eyebrow icon={Award}>Teaching Excellence</Eyebrow>

              <h2 className="font-serif text-3xl font-extrabold leading-tight text-[#242126] sm:text-5xl">
                Scholars, Mentors &amp;{" "}
                <span className="fc-gold italic">Industry Practitioners</span>
              </h2>

              <div className="flex items-center gap-3">
                <span className="h-px w-24 bg-gradient-to-r from-[#C5A15B] to-transparent" />
                <Sparkles className="fc-twinkle h-4 w-4 text-[#C5A15B]" />
                <span className="h-px w-10 bg-gradient-to-r from-[#C5A15B]/50 to-transparent" />
              </div>

              <p className="rounded-2xl border-l-4 border-[#C5A15B] bg-gradient-to-r from-[#F7E3A8]/25 to-transparent py-3 pl-5 pr-3 text-sm leading-[1.9] text-[#77727A] sm:text-[15px]">
                Our faculty members bring decades of deep academic inquiry, Scopus/IEEE journal publications, industrial consultancy, and passionate pedagogical commitment. Maintaining an excellent student-to-faculty ratio, professors provide continuous individual mentoring, research guidance, and campus recruitment training.
              </p>
            </div>

            {/* Count medallion (derived from your data) */}
            <div className="fc-rise flex justify-center lg:col-span-4" style={{ animationDelay: "0.2s" }}>
              <div className="fc-float relative">
                <div className="absolute -inset-6 rounded-full bg-gradient-to-tr from-[#E6C677]/40 via-[#A30D2D]/20 to-[#F7E3A8]/40 blur-2xl" />
                <div className="fc-ring relative rounded-[2rem] p-[2.5px] shadow-[0_35px_70px_-20px_rgba(94,10,31,0.55)]">
                  <div className="relative overflow-hidden rounded-[calc(2rem-2.5px)] bg-gradient-to-br from-[#1C0309] via-[#5E0A1F] to-[#A30D2D] px-9 py-8 text-center text-white">
                    <div
                      className="pointer-events-none absolute inset-0 opacity-[0.12]"
                      style={{
                        backgroundImage: "radial-gradient(#F7E3A8 1.2px, transparent 1.2px)",
                        backgroundSize: "22px 22px",
                      }}
                    />
                    <div className="relative mx-auto mb-3 flex h-12 w-12 items-center justify-center">
                      <span className="fc-pulse absolute inset-0 rounded-2xl bg-[#E6C677]/40" />
                      <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F7E3A8] via-[#C5A15B] to-[#8C6A22] text-[#2A050F] shadow-xl">
                        <Users className="h-5 w-5" />
                      </span>
                    </div>
                    <div className="fc-gold-light relative font-serif text-5xl font-black">{totalFaculty}</div>
                    <div className="relative mt-1 text-[10px] font-extrabold uppercase tracking-[0.3em] text-[#E6C677]">
                      Faculty Members
                    </div>
                    <div className="relative mt-4 flex items-center justify-center gap-2 border-t border-dashed border-[#E6C677]/40 pt-3 text-[10px] font-bold uppercase tracking-[0.25em] text-white/75">
                      <Crown className="h-3.5 w-3.5 text-[#F7E3A8]" />
                      {departmentsData.length} Departments
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ================= DEPARTMENT JUMP CHIPS ================= */}
          <div className="fc-rise flex flex-wrap items-center justify-center gap-3" style={{ animationDelay: "0.3s" }}>
            {departmentsData.map((dept) => (
              <a
                key={dept.id}
                href={`#dept-${dept.id}`}
                className="fc-chip inline-flex items-center gap-2 rounded-full border border-[#C5A15B]/40 bg-white/90 px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-[#A30D2D] shadow-sm backdrop-blur hover:border-[#A30D2D] hover:bg-[#A30D2D] hover:text-[#F7E3A8]"
              >
                <Star className="h-3 w-3 fill-[#C5A15B] text-[#C5A15B]" />
                {dept.shortName}
              </a>
            ))}
          </div>

          {/* ================= DEPARTMENT-WISE FACULTY ================= */}
          <div className="space-y-20">
            {departmentsData.map((dept, dIdx) => (
              <div key={dept.id} id={`dept-${dept.id}`} className="scroll-mt-8 space-y-8">
                {/* Department banner */}
                <div className="fc-ring relative rounded-[1.75rem] p-[2px] shadow-[0_30px_60px_-25px_rgba(94,10,31,0.55)]">
                  <div className="relative overflow-hidden rounded-[calc(1.75rem-2px)] bg-gradient-to-r from-[#1C0309] via-[#5E0A1F] to-[#A30D2D] px-6 py-6 text-white sm:px-9 sm:py-7">
                    <div
                      className="pointer-events-none absolute inset-0 opacity-[0.07]"
                      style={{
                        backgroundImage:
                          "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
                        backgroundSize: "40px 40px",
                      }}
                    />
                    <Mandala className="fc-spin pointer-events-none absolute -right-16 -top-24 h-72 w-72 opacity-30" />
                    <span className="pointer-events-none absolute -bottom-6 left-4 font-serif text-[7rem] font-black leading-none text-[#E6C677]/[0.09]">
                      {String(dIdx + 1).padStart(2, "0")}
                    </span>
                    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E6C677] to-transparent" />

                    <div className="relative flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                      <div className="space-y-2.5">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E6C677]/50 bg-[#E6C677]/15 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#F7E3A8] backdrop-blur">
                          <Sparkles className="h-3 w-3" />
                          {dept.shortName} Department
                        </span>
                        <h3 className="font-serif text-2xl font-black leading-tight text-white sm:text-3xl">
                          {dept.name}
                        </h3>
                      </div>

                      <div className="flex shrink-0 items-center gap-3 rounded-2xl border border-white/20 bg-white/10 px-4 py-3 backdrop-blur-md">
                        <span className="relative flex h-10 w-10 items-center justify-center">
                          <span className="fc-pulse absolute inset-0 rounded-xl bg-[#E6C677]/40" />
                          <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#F7E3A8] via-[#C5A15B] to-[#8C6A22] text-[#2A050F] shadow-lg">
                            <UserCheck className="h-5 w-5" />
                          </span>
                        </span>
                        <span className="text-xs font-semibold text-white/80">
                          HOD:{" "}
                          <strong className="block font-serif text-sm font-bold text-[#F7E3A8]">
                            {dept.hod.name}
                          </strong>
                        </span>
                      </div>
                    </div>

                    <div className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-[#720D27] via-[#F8D990] to-[#720D27]" />
                  </div>
                </div>

                {/* Faculty cards */}
                <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
                  {dept.faculty.map((fac, fIdx) => (
                    <div key={fIdx} className="fc-card group flex h-full">
                      {/* animated border (shows on hover) */}
                      <div className="fc-border fc-ring absolute -inset-[2px] rounded-[1.6rem]" />

                      <div className="relative flex w-full flex-col justify-between overflow-hidden rounded-3xl border border-[#C5A15B]/30 bg-gradient-to-b from-white via-[#FFFCF7] to-[#F7F0E0] p-6 shadow-sm">
                        <DotGrid className="right-3 top-3 h-14 w-20 opacity-50" />
                        <span className="fc-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[130%] bg-gradient-to-r from-transparent via-white/80 to-transparent" />
                        <span className="pointer-events-none absolute -bottom-5 right-2 font-serif text-7xl font-black leading-none text-[#C5A15B]/[0.13] transition-colors duration-500 group-hover:text-[#A30D2D]/[0.13]">
                          {String(fIdx + 1).padStart(2, "0")}
                        </span>
                        <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#C5A15B] via-[#F7E3A8] to-[#C5A15B]" />

                        <div className="relative space-y-4">
                          <div className="flex items-center gap-4">
                            {/* Avatar with gold ring */}
                            <div className="relative shrink-0">
                              <span className="fc-pulse absolute inset-0 rounded-full bg-[#C5A15B]/35 opacity-0 group-hover:opacity-100" />
                              <div className="fc-avatar rounded-full bg-gradient-to-br from-[#F7E3A8] via-[#C5A15B] to-[#8C6A22] p-[2.5px] shadow-lg">
                                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#A30D2D] to-[#2A050F] font-serif text-base font-black text-[#F7E3A8]">
                                  {fac.name
                                    .split(" ")
                                    .slice(1, 3)
                                    .map((n) => n[0])
                                    .join("") || "PR"}
                                </div>
                              </div>
                            </div>

                            <div className="min-w-0">
                              <h4 className="font-serif text-base font-bold leading-tight text-[#242126]">
                                {fac.name}
                              </h4>
                              <span className="mt-1 inline-block rounded-full bg-[#F9EDEF] px-2.5 py-0.5 text-[11px] font-bold text-[#A30D2D]">
                                {fac.role}
                              </span>
                            </div>
                          </div>

                          {/* Specialization / Experience */}
                          <div className="space-y-2.5 rounded-2xl border border-[#C5A15B]/30 bg-white/90 p-3.5 text-xs shadow-sm">
                            <div className="flex items-start gap-2.5 text-gray-700">
                              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#F7E3A8]/60 to-[#C5A15B]/20 text-[#A30D2D]">
                                <BookOpen className="h-3.5 w-3.5" />
                              </span>
                              <span className="leading-relaxed">
                                <span className="font-semibold text-[#242126]">Specialization:</span> {fac.spec}
                              </span>
                            </div>
                            <div className="flex items-start gap-2.5 text-[11px] text-gray-500">
                              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#F7E3A8]/60 to-[#C5A15B]/20 text-[#A30D2D]">
                                <Award className="h-3.5 w-3.5" />
                              </span>
                              <span className="leading-relaxed">
                                <span className="font-semibold text-[#242126]">Experience:</span> {fac.exp}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="relative mt-4 flex items-center justify-between border-t border-dashed border-[#C5A15B]/40 pt-3.5 text-[11px]">
                          <span className="flex items-center gap-1.5 font-medium text-gray-400">
                            <GraduationCap className="h-3.5 w-3.5 text-[#C5A15B]" />
                            Baderia Global Faculty
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#A30D2D] to-[#5E0A1F] px-3 py-1 font-bold text-[#F7E3A8] shadow ring-1 ring-[#E6C677]/50">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#F7E3A8]" />
                            Full-Time
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}