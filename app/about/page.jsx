/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import {
  Home,
  ChevronRight,
  ArrowRight,
  ShieldCheck,
  Award,
  GraduationCap,
  Eye,
  Users,
  Landmark,
  MapPin,
  Phone,
  Building2,
} from "lucide-react";
import CountUp from "@/components/about/CountUp";
import Reveal from "@/components/about/Reveal";
import JourneyTabs from "@/components/about/JourneyTabs";
import StorySection from "@/components/about/StorySection";
import StorySectionV2 from "@/components/about/StorySectionV2"
import { getPageSeo } from "@/lib/seo/pageMetadata";

export const metadata = getPageSeo("/about");

/* ------------------------------------------------------------------ */
/* MEDIA                                                               */
/* These point at the old website so the page works right away.        */
/* Download them into /public/media/ and change the paths below        */
/* before launch, so the new site doesn't depend on the old one.       */
/* ------------------------------------------------------------------ */
const VIDEO = "/videos/global-video.mp4";
const IMG = {
  hero: "/images/about/banner-3.webp",
  campus: "images/about/building(1).webp",
  student: "/images/about/banner-1.webp",
  dubey: "/images/about/dubeyji.jpg",
  baderia: "/images/about/SB.jpg",
  khatri: "/images/director-sir.webp",
};

/* ------------------------------------------------------------------ */
/* CONTENT (from the old site and your existing pages)                 */
/* ------------------------------------------------------------------ */
const ticker = [
  "AICTE approved",
  "NAAC accredited",
  "Affiliated to RGPV, Bhopal",
  "Affiliated to RDVV, Jabalpur",
  "1 MP Armored Squadron NCC",
  "Highest package ₹46.71 LPA",
];

const journey = [
  {
    year: "1999",
    title: "The trust is founded",
    text: "Global Nature Care Sangathan (GNCS), Jabalpur is founded to promote quality education in technical, medical and management fields.",
  },
  {
    year: "2009",
    title: "The college opens",
    text: "Baderia Global Institute of Engineering & Management is established under the trust.",
  },
  {
    year: "2009",
    title: "Electronics & Communication begins",
    text: "The institute starts its Electronics and Communication department.",
  },
  {
    year: "2024–27",
    title: "AICTE three-year approval",
    text: "AICTE grants an Extension of Approval covering 2024-25 to 2026-27.",
  },
  {
    year: "Today",
    title: "NAAC accredited",
    text: "Five departments, 16 programmes, and a highest placement package of ₹46.71 LPA (Gitpod).",
  },
];

const leaders = [
  { name: "Late Dr. S. N. Dubey", role: "Founder Group Director", img: IMG.dubey },
  { name: "Mr. Saurabh Baderia", role: "Chairman", img: IMG.baderia },
  { name: "Dr. Rajiv Khatri", role: "Director", img: IMG.khatri },
];

const groupInstitutes = [
  "Metro Hospital Cardiac & Cancer Research Center",
  "Amarjyoti Institute of Nursing Science & Research",
  "Balashree Institute of Paramedical Sciences",
  "Sardar Patel Institute of Education",
  "Regional Institute of Nursing",
];

const css = `
  @keyframes about-marquee { to { transform: translateX(-50%); } }
  @keyframes about-spin    { to { transform: rotate(360deg); } }
  @keyframes about-float   { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
  @keyframes about-fade    { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }
  @keyframes about-rise    { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }
  @media (prefers-reduced-motion: no-preference) {
    html { scroll-behavior: smooth; }
    .about-marquee { animation: about-marquee 40s linear infinite; }
    .about-marquee:hover { animation-play-state: paused; }
    .about-spin  { animation: about-spin 28s linear infinite; }
    .about-float { animation: about-float 7s ease-in-out infinite; }
    .about-fade  { animation: about-fade .5s ease both; }
    .about-rise  { animation: about-rise .9s cubic-bezier(.2,.7,.2,1) both; animation-delay: calc(var(--i, 0) * 120ms); }
  }
`;

function Ticker({ items, className = "" }) {
  const row = (hidden) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <li key={t} className="flex items-center whitespace-nowrap">
          <span className="px-8 text-sm font-semibold sm:text-base">{t}</span>
          <span className="text-[#C5A15B]" aria-hidden="true">◆</span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className={`overflow-hidden ${className}`}>
      <div className="about-marquee flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

export default function AboutPage() {
  return (
    <>
      <style>{css}</style>

      {/* ============================ HERO ============================ */}
      <section className="relative isolate flex min-h-[34rem] flex-col lg:min-h-[calc(100svh-6rem)] overflow-hidden bg-[#14070B] text-white">
        {/* picture for visitors who prefer reduced motion, video for everyone else */}
        <img
          src={IMG.hero}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 -z-20 hidden h-full w-full object-cover motion-reduce:block"
        />
        <video
          className="absolute inset-0 -z-20 h-full w-full object-cover motion-reduce:hidden"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={IMG.hero}
          aria-hidden="true"
          tabIndex={-1}
        >
          <source src={VIDEO} type="video/mp4" />
        </video>
        {/* <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#14070B]/95 via-[#50071A]/85 to-[#14070B]/55" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-[#14070B] to-transparent" /> */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#14070B]/85 via-[#50071A]/45 to-[#14070B]/10" />
<div className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-t from-[#14070B]/80 to-transparent" />

        <div className="mx-auto grid w-full max-w-7xl flex-1 items-center gap-8 px-4 pb-10 pt-8 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-8">
            <nav
              aria-label="Breadcrumb"
              className="about-rise inline-flex flex-wrap items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs text-white/80 backdrop-blur-md"
              style={{ "--i": 0 }}
            >
              <Link
                href="/"
                className="flex items-center gap-1 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DFC285]"
              >
                <Home className="h-3.5 w-3.5 text-[#DFC285]" />
                Home
              </Link>
              <ChevronRight className="h-3 w-3 text-white/40" />
              <Link href="/about" className="hover:text-white">
                About Us
              </Link>
              <ChevronRight className="h-3 w-3 text-white/40" />
              <span className="font-semibold text-[#DFC285]" aria-current="page">
                Overview &amp; History
              </span>
            </nav>

            <p
              className="about-rise mt-6 text-sm font-semibold text-[#DFC285] sm:text-base"
              style={{ "--i": 1 }}
            >
              Baderia Global Institute of Engineering &amp; Management, Jabalpur
            </p>

            <h1
              className="about-rise mt-3 font-serif text-[clamp(2.1rem,4.4vw,3.5rem)] font-black leading-[1.05] tracking-tight"
              style={{ "--i": 2 }}
            >
              <span className="sr-only">About Baderia Global Institute of Engineering &amp; Management: </span>
              World-class education
              <span className="block bg-gradient-to-r from-[#DFC285] to-[#C5A15B] bg-clip-text text-transparent">
                for building the future.
              </span>
            </h1>

            <p
              className="about-rise mt-4 max-w-xl text-base leading-7 text-white/80"
              style={{ "--i": 3 }}
            >
              A trust-led college set up to bring quality technical and management
              education to Jabalpur and Central India.
            </p>

            <div className="about-rise mt-6 flex flex-wrap gap-3" style={{ "--i": 4 }}>
              <Link
                href="/admissions/apply"
                className="inline-flex items-center gap-2 rounded-full bg-[#C5A15B] px-6 py-3.5 text-sm font-bold text-[#14070B] shadow-lg shadow-black/30 transition-all hover:bg-[#DFC285] hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Apply for Admissions 2026
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#story"
                className="inline-flex items-center rounded-full border border-white/30 bg-white/5 px-6 py-3.5 text-sm font-semibold backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Read our story
              </a>
            </div>
          </div>

          {/* floating glass cards */}
          <div className="hidden lg:col-span-4 lg:block">
            <div className="about-float ml-auto max-w-sm rounded-3xl border border-white/20 bg-white/10 p-5 shadow-2xl shadow-black/30 backdrop-blur-xl">
              <p className="text-sm font-semibold text-[#DFC285]">Admissions 2026</p>
              <p className="mt-2 font-serif text-xl font-bold leading-snug">
                B.Tech, M.Tech, Diploma and MBA programmes
              </p>
              <Link
                href="/admissions/apply"
                className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-white hover:text-[#DFC285] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Start your application
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="ml-auto mt-4 grid max-w-sm grid-cols-3 gap-3">
              {[
                { icon: ShieldCheck, label: "AICTE approved" },
                { icon: Award, label: "NAAC accredited" },
                { icon: GraduationCap, label: "RGPV and RDVV" },
              ].map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="rounded-2xl border border-white/15 bg-white/[0.07] p-4 text-center backdrop-blur-xl"
                >
                  <Icon className="mx-auto h-6 w-6 text-[#DFC285]" />
                  <p className="mt-2 text-xs font-semibold leading-tight">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <Ticker
          items={ticker}
          className="border-t border-white/15 bg-white/5 py-4 text-white backdrop-blur-md"
        />
      </section>

      {/* =========================== STORY ============================ */}
      {/* <StorySection/> */}
      <StorySectionV2/>

      {/* ========================= NUMBERS ============================ */}
      <section
        aria-label="The institute in numbers"
        className="relative overflow-hidden bg-gradient-to-br from-[#720D27] via-[#A30D2D] to-[#50071A] text-white"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#C5A15B_1px,transparent_1px)] [background-size:26px_26px] opacity-10" />
        <dl className="relative mx-auto grid max-w-7xl grid-cols-2 lg:grid-cols-4">
          {[
            { k: "Trust founded", v: <span className="tabular-nums">1999</span> },
            { k: "Departments", v: <CountUp end={5} /> },
            { k: "Programmes offered", v: <CountUp end={16} /> },
            {
              k: "Highest package (Gitpod)",
              v: (
                <>
                  <CountUp end={46.71} decimals={2} prefix="₹" />
                  <span className="ml-1 text-base sm:text-2xl">LPA</span>
                </>
              ),
            },
          ].map((s, idx) => (
            <div
              key={s.k}
              className={`px-4 py-6 sm:px-6 sm:py-8 md:py-10 ${idx % 2 === 0 ? "border-r border-white/15" : ""} ${
                idx < 2 ? "border-b border-white/15 lg:border-b-0" : ""
              } ${idx === 1 ? "lg:border-r" : ""}`}
            >
              <dd className="font-serif text-2xl min-[400px]:text-3xl font-black text-[#F3DFA9] sm:text-5xl lg:text-6xl">
                {s.v}
              </dd>
              <dt className="mt-3 text-sm font-medium text-white/80 sm:text-base">{s.k}</dt>
            </div>
          ))}
        </dl>
      </section>

      {/* ========================== JOURNEY =========================== */}
      <section id="journey" className="scroll-mt-4 bg-[#14070B] py-12 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-serif text-3xl font-extrabold sm:text-4xl">Our journey</h2>
            <p className="mt-3 max-w-xl text-base leading-7 text-white/70">
              Choose a year to see what changed.
            </p>
          </Reveal>
          <div className="mt-8">
            <JourneyTabs items={journey} />
          </div>
        </div>
      </section>

      {/* ====================== EXPLORE (BENTO) ======================= */}
      <section id="explore" className="scroll-mt-4 bg-[#FAF8F8] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-serif text-3xl font-extrabold text-[#14070B] sm:text-4xl">
              Explore the institute
            </h2>
          </Reveal>

          <div className="mt-8 grid gap-4 lg:grid-cols-12">
            {/* vision: photo tile */}
            <Reveal className="lg:col-span-7">
              <Link
                href="/about/vision-mission"
                className="group relative flex h-full min-h-[18rem] flex-col justify-end overflow-hidden rounded-[2rem] p-6 text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A30D2D] sm:p-8"
              >
                <img
                  src={IMG.hero}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
                />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#50071A] via-[#720D27]/75 to-[#720D27]/30" />
                <Eye className="h-7 w-7 text-[#DFC285]" />
                <p className="mt-4 text-sm font-semibold text-[#DFC285]">Our vision</p>
                <p className="mt-2 max-w-lg font-serif text-2xl font-bold leading-snug sm:text-3xl">
                  Transforming life by providing professional education with excellence.
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold">
                  Vision, mission &amp; values
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1.5" />
                </span>
              </Link>
            </Reveal>

            {/* leadership: portraits */}
            <Reveal className="lg:col-span-5" delay={100}>
              <Link
                href="/about/leadership"
                className="group flex h-full flex-col justify-between rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-gray-200 transition-shadow hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A30D2D]"
              >
                <div>
                  <Users className="h-7 w-7 text-[#A30D2D]" />
                  <p className="mt-4 font-serif text-2xl font-bold text-[#14070B]">Leadership</p>
                  <div className="mt-6 flex -space-x-5">
                    {leaders.map((p) => (
                      <img
                        key={p.name}
                        src={p.img}
                        alt={p.name}
                        width={96}
                        height={96}
                        loading="lazy"
                        className="h-20 w-20 rounded-full bg-[#F9EDEF] object-cover ring-4 ring-white transition-transform duration-500 group-hover:first:-translate-x-1 group-hover:last:translate-x-1 motion-reduce:transition-none"
                      />
                    ))}
                  </div>
                  <p className="mt-5 text-sm leading-7 text-[#5f5a62]">
                    Late Dr. S. N. Dubey, Mr. Saurabh Baderia and Dr. Rajiv Khatri.
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#A30D2D]">
                  Chairman &amp; Director messages
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1.5" />
                </span>
              </Link>
            </Reveal>

            {/* approvals: dark glass chips */}
            <Reveal className="lg:col-span-4" delay={0}>
              <Link
                href="/about/affiliations"
                className="group flex h-full flex-col justify-between rounded-[2rem] bg-[#14070B] p-6 text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A30D2D]"
              >
                <div>
                  <ShieldCheck className="h-7 w-7 text-[#DFC285]" />
                  <p className="mt-4 font-serif text-2xl font-bold">Approvals &amp; affiliations</p>
                  <div className="mt-5 grid grid-cols-2 gap-2">
                    {["AICTE", "RGPV", "RDVV", "NAAC"].map((b) => (
                      <span
                        key={b}
                        className="rounded-xl border border-white/15 bg-white/[0.07] px-3 py-2.5 text-center font-serif text-lg font-black text-[#DFC285]"
                      >
                        {b}
                      </span>
                    ))}
                  </div>
                </div>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold">
                  See all approvals
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1.5" />
                </span>
              </Link>
            </Reveal>

            {/* governing body: maroon */}
            <Reveal className="lg:col-span-4" delay={100}>
              <Link
                href="/about/governing-body"
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#720D27] to-[#A30D2D] p-6 text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A30D2D]"
              >
                <Landmark
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-8 -right-8 h-44 w-44 text-white/10"
                  strokeWidth={1}
                />
                <div className="relative">
                  <Landmark className="h-7 w-7 text-[#DFC285]" />
                  <p className="mt-4 font-serif text-2xl font-bold">Governing council &amp; trust</p>
                  <p className="mt-3 text-sm leading-7 text-white/85">
                    Global Nature Care Sangathan (GNCS), Jabalpur, founded in 1999.
                  </p>
                </div>
                <span className="relative mt-6 inline-flex items-center gap-2 text-sm font-bold">
                  Meet the council
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1.5" />
                </span>
              </Link>
            </Reveal>

            {/* achievements: gold */}
            <Reveal className="lg:col-span-4" delay={200}>
              <Link
                href="/about/achievements"
                className="group flex h-full flex-col justify-between rounded-[2rem] bg-gradient-to-br from-[#DFC285] to-[#C5A15B] p-6 text-[#14070B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A30D2D]"
              >
                <div>
                  <Award className="h-7 w-7" />
                  <p className="mt-4 font-serif text-2xl font-bold">Institutional achievements</p>
                  <p className="mt-3 font-serif text-4xl font-black leading-none">₹46.71</p>
                  <p className="mt-1 text-sm font-semibold">LPA highest package (Gitpod)</p>
                </div>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold">
                  See achievements
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1.5" />
                </span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ========================== SHLOKA BAND ======================= */}
      <section
        className="relative isolate overflow-hidden py-16 text-center text-white sm:py-24"
        aria-label="Guiding verse"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-20 bg-cover bg-center bg-scroll md:bg-fixed motion-reduce:bg-scroll"
          style={{ backgroundImage: `url(${IMG.student})` }}
        />
        <div className="absolute inset-0 -z-10 bg-[#14070B]/80" />
        <div className="mx-auto max-w-5xl px-4">
          <Reveal>
            <p
              lang="sa"
              className="font-serif text-[clamp(2rem,6vw,5rem)] font-black leading-[1.2] text-[#F3DFA9]"
            >
              विद्याधनं सर्वधन प्रधानम्
            </p>
            <p className="mx-auto mt-6 max-w-xl font-serif text-lg italic text-white/85 sm:text-xl">
              The wealth of knowledge is superior to all wealth.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ======================= BADERIA GROUP ======================== */}
      <section className="bg-white py-10 sm:py-14" aria-labelledby="group-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2
              id="group-heading"
              className="font-serif text-2xl font-extrabold text-[#14070B] sm:text-4xl"
            >
              Part of the Baderia Group
            </h2>
          </Reveal>
        </div>
        <div className="mt-8 overflow-hidden">
          <div className="about-marquee flex w-max gap-3 pr-3">
            {[...groupInstitutes, ...groupInstitutes].map((name, idx) => (
              <span
                key={`${name}-${idx}`}
                aria-hidden={idx >= groupInstitutes.length || undefined}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-gray-200 bg-[#FAF8F8] px-5 py-3 text-sm font-semibold text-[#14070B]"
              >
                <Building2 className="h-4 w-4 text-[#A30D2D]" />
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ======================== VISIT + APPLY ======================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#50071A] via-[#720D27] to-[#14070B] py-10 text-white sm:py-14">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#C5A15B]/20 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid gap-10 rounded-[2rem] border border-white/20 bg-white/[0.07] p-6 backdrop-blur-xl sm:p-8 lg:grid-cols-2 lg:items-center">
              <div>
                <h2 className="font-serif text-3xl font-bold leading-snug sm:text-4xl">
                  Visit the campus, or start your application
                </h2>
                <Link
                  href="/admissions/apply"
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#C5A15B] px-6 py-3.5 text-sm font-bold text-[#14070B] transition-colors hover:bg-[#DFC285] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Apply for Admissions 2026
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <address className="space-y-5 not-italic">
                <p className="flex gap-3 text-base leading-7 text-white/90">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#DFC285]" />
                  Baderia Global Institute of Engineering &amp; Management, Global Square,
                  Patan Bypass, Raigwan, Jabalpur, Madhya Pradesh 482002
                </p>
                <p className="flex flex-wrap items-center gap-x-5 gap-y-2 text-base">
                  <Phone className="h-5 w-5 shrink-0 text-[#DFC285]" />
                  <a href="tel:9575300122" className="font-semibold hover:text-[#DFC285]">
                    9575300122
                  </a>
                  <a href="tel:9575300123" className="font-semibold hover:text-[#DFC285]">
                    9575300123
                  </a>
                </p>
              </address>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}