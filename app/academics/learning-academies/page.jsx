import Link from "next/link";
import {
  GraduationCap,
  BookOpen,
  Award,
  ArrowRight,
  CheckCircle2,
  Cloud,
  ShieldCheck,
  Code2,
  Cpu,
  Database,
  Users,
  ExternalLink,
  ClipboardList,
  Sparkles,
  Home,
  ChevronRight,
  Image as ImageIcon,
  Globe2,
} from "lucide-react";
import { learningAcademiesData, academyGallery } from "@/lib/data/learningAcademiesData";
import { getPageSeo } from "@/lib/seo/pageMetadata";

export const metadata = getPageSeo("/academics/learning-academies");

const iconByCategory = {
  "Cloud Computing": Cloud,
  "Networking & Cybersecurity": ShieldCheck,
  "Productivity & Cloud": Globe2,
  "Database & Software Development": Database,
  "Software Development": Code2,
  "Programming & Competitive Coding": Code2,
  Cybersecurity: ShieldCheck,
  "Linux & Enterprise Open Source": Code2,
  "Embedded Systems & Electronics": Cpu,
  Networking: Globe2,
  "Robotic Process Automation": Cpu,
  "Process Mining & Analytics": Database,
  "Programming & Career Skills": Code2,
  "Data Analytics": Database,
};

function Eyebrow({ children, icon: Icon }) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-px w-10 bg-[#C5A15B]" />
      <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.22em] text-[#B08A3E]">
        {Icon && <Icon className="h-4 w-4" />}
        {children}
      </span>
      <span className="h-px w-10 bg-[#C5A15B]" />
    </div>
  );
}

function AcademyLogo({ academy }) {
  return (
    <div className="relative flex h-16 w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#C5A15B]/30 bg-white px-2 shadow-sm">
      <span className="text-center text-[11px] font-black tracking-wide text-[#5E0A1F]">
        {academy.shortName}
      </span>
      <div
  role="img"
  aria-label={`${academy.name} logo`}
  className="absolute inset-0 bg-white bg-contain bg-center bg-no-repeat"
  style={{
    backgroundImage: `url("${academy.logo}")`,
  }}
/>
    </div>
  );
}

function WorkshopImage({ image, title, academy, className = "" }) {
  return (
    <div className={`group relative overflow-hidden rounded-2xl border border-[#C5A15B]/30 bg-gradient-to-br from-[#2A050F] via-[#5E0A1F] to-[#12395B] ${className}`}>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-5 text-center text-white/80">
        <ImageIcon className="h-8 w-8 text-[#E6C677]" />
        <span className="text-xs font-bold">{academy}</span>
        <span className="text-[10px] text-white/60">Add approved workshop photograph</span>
      </div>
      <div
  role="img"
  aria-label={title}
  className="relative h-full w-full bg-cover bg-center transition duration-700 group-hover:scale-105"
  style={{
    backgroundImage: `url("${image}")`,
  }}
/>
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2A050F]/90 to-transparent p-4 pt-10">
        <p className="text-sm font-bold text-white">{title}</p>
        <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#E6C677]">{academy}</p>
      </div>
    </div>
  );
}

export default function LearningAcademiesPage() {
  return (
    <>
      <style>{`
        @keyframes academyRise { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes academyShine { from { transform: translateX(-130%) skewX(-18deg); } to { transform: translateX(420%) skewX(-18deg); } }
        .academy-rise { animation: academyRise .75s ease both; }
        .academy-card:hover .academy-shine { animation: academyShine 1.2s ease; }
        @media (prefers-reduced-motion: reduce) { .academy-rise { animation: none; } }
      `}</style>

      {/* Hero */}
      <header className="relative overflow-hidden bg-gradient-to-br from-[#2A050F] via-[#5E0A1F] to-[#A30D2D]">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="pointer-events-none absolute -right-32 -top-40 h-[520px] w-[520px] rounded-full bg-[#C5A15B]/25 blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-48 -left-24 h-[420px] w-[420px] rounded-full bg-[#E6C677]/15 blur-[110px]" />
        <GraduationCap className="pointer-events-none absolute -bottom-10 right-[12%] hidden h-72 w-72 rotate-12 text-[#E6C677]/[0.06] xl:block" strokeWidth={1} />

        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:px-8 lg:pb-20 lg:pt-14">
          <nav aria-label="Breadcrumb" className="academy-rise mb-10 flex items-center gap-2 text-xs text-white/70">
            <Link href="/" className="inline-flex items-center gap-1.5 transition hover:text-white">
              <Home className="h-3.5 w-3.5" /> Home
            </Link>
            <ChevronRight className="h-3 w-3 text-white/40" />
            <Link href="/academics" className="transition hover:text-white">Academics</Link>
            <ChevronRight className="h-3 w-3 text-white/40" />
            <span className="font-semibold text-[#E6C677]">Learning Academies</span>
          </nav>

          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="space-y-7 lg:col-span-8">
              <span className="academy-rise inline-flex items-center gap-2 rounded-full border border-[#E6C677]/40 bg-[#E6C677]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#E6C677] backdrop-blur">
                <Sparkles className="h-3.5 w-3.5" />
                Industry-Linked Learning
              </span>
              <h1 className="academy-rise font-serif text-4xl font-extrabold leading-[1.1] text-white sm:text-5xl lg:text-6xl" style={{ animationDelay: ".1s" }}>
                Learning{" "}
                <span className="bg-gradient-to-r from-[#F7E3A8] via-[#E6C677] to-[#C5A15B] bg-clip-text italic text-transparent">
                  Academies
                </span>
              </h1>
              <p className="academy-rise max-w-3xl border-l-2 border-[#C5A15B]/80 pl-4 text-base leading-relaxed text-white/85 sm:text-lg" style={{ animationDelay: ".2s" }}>
                Extend classroom learning through industry-oriented courses, guided practice and technology-focused learning pathways. Explore the academy partners featured in the institute's published materials.
              </p>
              <div className="academy-rise flex flex-wrap gap-3 pt-1" style={{ animationDelay: ".3s" }}>
                <a href="#academies" className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F7E3A8] to-[#C5A15B] px-7 py-3.5 text-sm font-extrabold text-[#2A050F] shadow-xl transition hover:-translate-y-0.5">
                  Explore Academies <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a href="#registration" className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20">
                  <ClipboardList className="h-4 w-4" /> How to Enrol
                </a>
              </div>
              <div className="academy-rise grid max-w-xl grid-cols-2 gap-3 pt-3 sm:grid-cols-3" style={{ animationDelay: ".4s" }}>
                {[
                  { value: `${learningAcademiesData.length}`, label: "Listed academy partners" },
                  { value: "Hands-on", label: "Learning focus" },
                  { value: "Industry", label: "Technology pathways" },
                ].map((item) => (
                  <div key={item.label} className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md">
                    <div className="font-serif text-2xl font-black text-white sm:text-3xl">{item.value}</div>
                    <div className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-white/65">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative hidden lg:col-span-4 lg:block">
              <div className="relative mx-auto flex h-72 w-72 items-center justify-center rounded-full border border-dashed border-[#E6C677]/40">
                <div className="absolute inset-7 rounded-full border border-[#E6C677]/25" />
                <div className="absolute inset-14 rounded-full bg-[#E6C677]/10 blur-2xl" />
                <div className="relative flex h-36 w-36 items-center justify-center rounded-full bg-gradient-to-br from-[#F7E3A8] via-[#C5A15B] to-[#8C6A22] p-1.5 shadow-2xl">
                  <div className="flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-[#5E0A1F] to-[#2A050F] text-[#F7E3A8]">
                    <GraduationCap className="h-16 w-16" />
                  </div>
                </div>
                {[
                  { label: "CLOUD", pos: "left-0 top-10" },
                  { label: "CODING", pos: "right-0 top-10" },
                  { label: "AI & DATA", pos: "bottom-5 left-1/2 -translate-x-1/2" },
                ].map((item) => (
                  <span key={item.label} className={`absolute rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[10px] font-extrabold tracking-widest text-[#F7E3A8] backdrop-blur ${item.pos}`}>
                    {item.label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-[#720D27] via-[#F8D990] to-[#720D27]" />
      </header>

      {/* Intro */}
      <section className="relative overflow-hidden bg-[#FFFCF7] py-16 sm:py-20">
        <div className="pointer-events-none absolute -right-24 top-0 h-96 w-96 rounded-full bg-[#C5A15B]/10 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-5 lg:col-span-7">
            <Eyebrow icon={BookOpen}>Beyond the Curriculum</Eyebrow>
            <h2 className="font-serif text-3xl font-semibold leading-tight text-[#12395B] sm:text-4xl">
              Learn with tools and pathways used across the{" "}
              <span className="italic text-[#B08A3E]">technology industry.</span>
            </h2>
            <p className="text-sm leading-[1.9] text-[#6B665F] sm:text-[15px]">
              Learning academies can complement university coursework with structured modules, practical exercises and exposure to current platforms. The available courses, instructor-led batches, assessment methods and certification options may change by academic session.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {["Cloud & DevOps", "Cybersecurity", "Programming", "Data & Analytics", "Embedded Systems", "Automation"].map((tag) => (
                <span key={tag} className="rounded-full border border-[#C5A15B]/40 bg-white px-3.5 py-2 text-xs font-semibold text-[#5E0A1F]">{tag}</span>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-[#C5A15B]/40 bg-white p-7 shadow-[0_24px_60px_-35px_rgba(94,10,31,.4)]">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2A050F] to-[#A30D2D] text-[#F7E3A8]">
                <Award className="h-6 w-6" />
              </div>
              <h3 className="font-serif text-xl font-bold text-[#12395B]">A note on current availability</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#6B665F]">
                The academies below are drawn from the institute's published academy-partner materials and supporting programme records. A listing does not guarantee that a course or certification batch is currently open. Please confirm the current schedule with the relevant department before enrolling.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Academy cards */}
      <section id="academies" className="scroll-mt-8 bg-[#F7F0E0]/55 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div className="space-y-4">
              <Eyebrow icon={GraduationCap}>Explore the Partners</Eyebrow>
              <h2 className="font-serif text-3xl font-semibold text-[#12395B] sm:text-5xl">
                Academy <span className="italic text-[#B08A3E]">Directory</span>
              </h2>
              <p className="max-w-2xl text-sm leading-relaxed text-[#6B665F]">
                Select an academy to explore its learning areas, eligibility, enrolment guidance and student benefits.
              </p>
            </div>
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#C5A15B]/50 bg-white px-4 py-2 text-xs font-bold text-[#5E0A1F]">
              <CheckCircle2 className="h-4 w-4 text-[#B08A3E]" /> {learningAcademiesData.length} listed partners
            </span>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {learningAcademiesData.map((academy, index) => {
              const CategoryIcon = iconByCategory[academy.category] || GraduationCap;
              return (
                <article key={academy.id} className="academy-card group relative flex h-full flex-col overflow-hidden rounded-3xl border border-[#C5A15B]/35 bg-white shadow-[0_16px_45px_-30px_rgba(18,57,91,.45)] transition duration-500 hover:-translate-y-1.5 hover:shadow-[0_28px_55px_-28px_rgba(94,10,31,.35)]">
                  <div className="academy-shine pointer-events-none absolute inset-y-0 left-0 z-10 w-1/3 -translate-x-[130%] bg-gradient-to-r from-transparent via-white/65 to-transparent" />
                  <div className="h-1 bg-gradient-to-r from-[#A30D2D] via-[#E6C677] to-[#A30D2D]" />
                  <div className="flex items-start justify-between gap-4 p-6 pb-4">
                    <AcademyLogo academy={academy} />
                    <span className="rounded-full border border-[#C5A15B]/40 bg-[#FFFCF7] px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider text-[#A30D2D]">
                      {academy.category}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col px-6 pb-6">
                    <h3 className="font-serif text-xl font-bold leading-snug text-[#12395B] transition group-hover:text-[#A30D2D]">{academy.name}</h3>
                    <p className="mt-3 line-clamp-3 text-xs leading-[1.8] text-[#6B665F]">{academy.introduction}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {academy.courses.slice(0, 2).map((course) => (
                        <span key={course} className="rounded-lg bg-[#F7F0E0] px-2.5 py-1.5 text-[10px] font-semibold text-[#5E0A1F]">{course}</span>
                      ))}
                    </div>
                    <div className="mt-auto flex items-center justify-between border-t border-dashed border-[#C5A15B]/40 pt-5 mt-6">
                      <a href={`#${academy.id}`} className="inline-flex items-center gap-2 text-xs font-bold text-[#A30D2D]">
                        Explore details <ArrowRight className="h-3.5 w-3.5" />
                      </a>
                      <CategoryIcon className="h-5 w-5 text-[#C5A15B]" />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Detail sections */}
      <section className="bg-[#FFFCF7] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
          <div className="space-y-4">
            <Eyebrow icon={BookOpen}>Courses, Access & Outcomes</Eyebrow>
            <h2 className="font-serif text-3xl font-semibold text-[#12395B] sm:text-4xl">
              Explore each <span className="italic text-[#B08A3E]">academy pathway</span>
            </h2>
          </div>
          {learningAcademiesData.map((academy, index) => (
            <article id={academy.id} key={academy.id} className="scroll-mt-8 overflow-hidden rounded-3xl border border-[#C5A15B]/35 bg-white shadow-[0_18px_55px_-38px_rgba(18,57,91,.5)]">
              <div className="grid lg:grid-cols-12">
                <div className="relative overflow-hidden bg-gradient-to-br from-[#2A050F] via-[#5E0A1F] to-[#12395B] p-7 text-white lg:col-span-4 lg:p-9">
                  <span className="absolute -bottom-8 -right-5 font-serif text-8xl font-black text-white/[0.05]">{String(index + 1).padStart(2, "0")}</span>
                  <div className="relative space-y-5">
                    <AcademyLogo academy={academy} />
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-[.2em] text-[#E6C677]">{academy.category}</span>
                      <h3 className="mt-2 font-serif text-2xl font-bold leading-tight">{academy.name}</h3>
                    </div>
                    <p className="text-sm leading-relaxed text-white/75">{academy.introduction}</p>
                    <a href={academy.website} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[#E6C677]/50 bg-white/10 px-4 py-2.5 text-xs font-bold text-[#F7E3A8] transition hover:bg-white/20">
                      Official academy website <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
                <div className="space-y-7 p-6 sm:p-8 lg:col-span-8 lg:p-9">
                  <div className="grid gap-7 md:grid-cols-2">
                    <div>
                      <h4 className="flex items-center gap-2 text-sm font-extrabold text-[#12395B]"><BookOpen className="h-4 w-4 text-[#B08A3E]" /> Courses & learning areas</h4>
                      <ul className="mt-3 space-y-2">
                        {academy.courses.map((course) => <li key={course} className="flex gap-2 text-xs leading-relaxed text-[#6B665F]"><CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B08A3E]" />{course}</li>)}
                      </ul>
                    </div>
                    <div>
                      <h4 className="flex items-center gap-2 text-sm font-extrabold text-[#12395B]"><Award className="h-4 w-4 text-[#B08A3E]" /> Certifications</h4>
                      <p className="mt-3 text-xs leading-[1.8] text-[#6B665F]">{academy.certifications.join(" ")}</p>
                    </div>
                    <div>
                      <h4 className="flex items-center gap-2 text-sm font-extrabold text-[#12395B]"><Users className="h-4 w-4 text-[#B08A3E]" /> Who can enrol</h4>
                      <p className="mt-3 text-xs leading-[1.8] text-[#6B665F]">{academy.eligibility}</p>
                    </div>
                    <div>
                      <h4 className="flex items-center gap-2 text-sm font-extrabold text-[#12395B]"><ClipboardList className="h-4 w-4 text-[#B08A3E]" /> How to register</h4>
                      <p className="mt-3 text-xs leading-[1.8] text-[#6B665F]">{academy.registration}</p>
                    </div>
                  </div>
                  <div className="rounded-2xl border border-[#C5A15B]/30 bg-[#FFFCF7] p-5">
                    <h4 className="flex items-center gap-2 text-sm font-extrabold text-[#12395B]"><Sparkles className="h-4 w-4 text-[#B08A3E]" /> How students benefit</h4>
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      {academy.benefits.map((benefit) => (
                        <div key={benefit} className="flex items-start gap-2 text-xs leading-relaxed text-[#6B665F]">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B08A3E]" /> {benefit}
                        </div>
                      ))}
                    </div>
                  </div>
                  <p className="border-l-2 border-[#C5A15B] pl-3 text-[10px] leading-relaxed text-[#8A8175]">{academy.sourceNote} Course and certification availability should be verified for the current session.</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Workshop gallery */}
      <section className="bg-[#F7F0E0]/55 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 space-y-4">
            <Eyebrow icon={ImageIcon}>Learning in Action</Eyebrow>
            <h2 className="font-serif text-3xl font-semibold text-[#12395B] sm:text-4xl">
              Workshops & <span className="italic text-[#B08A3E]">Academy Activities</span>
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-[#6B665F]">
              Add approved photographs from academy workshops, training sessions, certification activities and student projects.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {academyGallery.map((item) => (
              <WorkshopImage key={item.image} image={item.image} title={item.title} academy={item.academy} className="h-64" />
            ))}
          </div>
        </div>
      </section>

      {/* Registration */}
      <section id="registration" className="scroll-mt-8 bg-gradient-to-br from-[#2A050F] via-[#5E0A1F] to-[#A30D2D] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              <Eyebrow icon={ClipboardList}>Getting Started</Eyebrow>
              <h2 className="font-serif text-3xl font-semibold leading-tight text-white sm:text-4xl">
                Ready to explore an <span className="italic text-[#E6C677]">academy pathway?</span>
              </h2>
              <p className="max-w-2xl text-sm leading-[1.9] text-white/75">
                Course schedules, prerequisites, seats, fees and certification exam arrangements can vary. Contact the relevant department to confirm the current offering before registering.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-3 lg:col-span-5">
              {[
                { n: "01", title: "Choose", text: "Explore the academy and its learning areas." },
                { n: "02", title: "Confirm", text: "Check eligibility, schedule and fees with the coordinator." },
                { n: "03", title: "Register", text: "Follow the official enrolment instructions for the current batch." },
              ].map((step) => (
                <div key={step.n} className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur">
                  <span className="font-serif text-2xl font-black text-[#E6C677]">{step.n}</span>
                  <h3 className="mt-2 text-sm font-extrabold text-white">{step.title}</h3>
                  <p className="mt-1 text-[11px] leading-relaxed text-white/65">{step.text}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-10 flex flex-wrap gap-3 border-t border-white/15 pt-7">
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F7E3A8] to-[#C5A15B] px-6 py-3 text-xs font-extrabold text-[#2A050F] transition hover:-translate-y-0.5">
              Contact the Institute <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/academics" className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-xs font-bold text-white transition hover:bg-white/20">
              Back to Academics
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
