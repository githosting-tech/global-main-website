import Link from "next/link";
import {
  Building2,
  BookOpen,
  ShieldCheck,
  Bus,
  Coffee,
  Trophy,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Wifi,
  Home,
  ChevronRight,
  Compass,
  MapPin,
} from "lucide-react";
import { getFacilities } from "@/services/contentService";
import { getPageSeo } from "@/lib/seo/pageMetadata";

export const metadata = getPageSeo("/campus");

export default async function CampusOverviewPage() {
  const facilitiesData = await getFacilities();
  const highlights = [
    { value: "45+ Acres", label: "Lush Green Estate", Icon: Compass },
    { value: "50,000+", label: "Library Books & E-Journals", Icon: BookOpen },
    { value: "1 Gbps", label: "Wi-Fi Fiber Backbone", Icon: Wifi },
    { value: "30+ Buses", label: "Fleet Transit Network", Icon: Bus },
  ];

  const facilityIcons = [
    Building2,
    BookOpen,
    Wifi,
    Trophy,
    Bus,
    Coffee,
    ShieldCheck,
  ];

  return (
    <>
      <style>{`
        @keyframes shine { from { transform: translateX(-120%) skewX(-20deg); } to { transform: translateX(300%) skewX(-20deg); } }
        @keyframes riseIn { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes contourSpin { to { transform: rotate(360deg); } }
        .shine-card:hover .shine-bar { animation: shine 1.2s ease; }
        .rise { animation: riseIn .75s ease both; }
        .contour-spin { animation: contourSpin 55s linear infinite; }
        @media (prefers-reduced-motion: reduce) {
          .shine-card:hover .shine-bar, .rise, .contour-spin { animation: none !important; }
        }
      `}</style>

      {/* ═════════════ UNIQUE ARCHITECTURAL ESTATE HERO (COMPACT) ═════════════ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#2A050F] via-[#5E0A1F] to-[#A30D2D] text-white">
        {/* Topographic / Estate Contour Rings */}
        <div className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] opacity-20">
          <svg viewBox="0 0 400 400" className="contour-spin h-full w-full">
            <circle
              cx="200"
              cy="200"
              r="180"
              fill="none"
              stroke="#E6C677"
              strokeWidth="1"
              strokeDasharray="8 10"
            />
            <circle
              cx="200"
              cy="200"
              r="140"
              fill="none"
              stroke="#F7E3A8"
              strokeWidth="1"
              strokeDasharray="4 8"
            />
            <circle
              cx="200"
              cy="200"
              r="100"
              fill="none"
              stroke="#E6C677"
              strokeWidth="1.2"
            />
          </svg>
        </div>

        {/* Fine Architectural Grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "44px 44px",
          }}
        />

        {/* Ambient Glows */}
        <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#E6C677]/15 blur-[95px]" />
        <div className="pointer-events-none absolute right-1/4 top-0 h-56 w-56 rounded-full bg-[#C5A15B]/25 blur-[95px]" />

        {/* Top Gold Hairline */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E6C677] to-transparent" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-14 pt-7 sm:px-6 lg:px-8 lg:pb-16 lg:pt-9">
          {/* Breadcrumbs */}
          <nav className="rise mb-5 flex items-center gap-2 text-xs text-white/70">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 transition hover:text-white"
            >
              <Home className="h-3.5 w-3.5" /> Home
            </Link>
            <ChevronRight className="h-3 w-3 text-white/40" />
            <Link href="/campus" className="transition hover:text-white">
              Campus Life
            </Link>
            <ChevronRight className="h-3 w-3 text-white/40" />
            <span className="font-semibold text-[#E6C677]">
              Infrastructure Overview
            </span>
          </nav>

          <div className="grid items-center gap-8 lg:grid-cols-12">
            {/* LEFT: Title & Narrative */}
            <div className="space-y-4 lg:col-span-7">
              <div className="rise flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#E6C677]/40 bg-[#E6C677]/10 px-4 py-1 text-[11px] font-bold uppercase tracking-[0.22em] text-[#E6C677] backdrop-blur">
                  <Sparkles className="h-3.5 w-3.5" />
                  Campus Life
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[10px] font-semibold text-white/85 backdrop-blur">
                  <MapPin className="h-3 w-3 text-[#E6C677]" />
                  Patan Bypass, Jabalpur
                </span>
              </div>

              <h1
                className="rise font-serif text-3xl font-extrabold leading-[1.12] text-white sm:text-4xl lg:text-5xl"
                style={{ animationDelay: "0.1s" }}
              >
                Campus Infrastructure &{" "}
                <span className="bg-gradient-to-r from-[#F7E3A8] via-[#E6C677] to-[#C5A15B] bg-clip-text italic text-transparent">
                  Living Experience
                </span>
              </h1>

              <p
                className="rise max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base"
                style={{ animationDelay: "0.2s" }}
              >
                Sprawled across 45+ acres along Patan Bypass in Jabalpur,
                blending state-of-the-art academic architecture with pristine
                natural greens.
              </p>

              <div
                className="rise flex flex-wrap items-center gap-3 pt-1"
                style={{ animationDelay: "0.3s" }}
              >
                <a
                  href="#facilities-grid"
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F7E3A8] to-[#C5A15B] px-6 py-2.5 text-sm font-extrabold text-[#2A050F] shadow-xl shadow-black/30 transition-all hover:-translate-y-0.5 hover:shadow-2xl"
                >
                  Explore Facilities
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-2.5 text-sm font-semibold text-white backdrop-blur transition-all hover:bg-white/20"
                >
                  Schedule Campus Visit
                </Link>
              </div>
            </div>

            {/* RIGHT: Staggered Estate Metric Dock */}
            <div
              className="rise grid grid-cols-2 gap-3 lg:col-span-5"
              style={{ animationDelay: "0.25s" }}
            >
              {highlights.map(({ value, label, Icon }, idx) => (
                <div
                  key={label}
                  className={`group relative overflow-hidden rounded-2xl border border-[#E6C677]/30 bg-white/10 p-4 shadow-lg backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#E6C677]/70 hover:bg-white/15 ${
                    idx % 2 === 1 ? "sm:translate-y-2.5" : ""
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#F7E3A8]/25 to-[#C5A15B]/15 text-[#E6C677]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E6C677]" />
                  </div>
                  <div className="mt-2.5 font-serif text-xl font-black text-white sm:text-2xl">
                    {value}
                  </div>
                  <div className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-white/70">
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Smooth Wave-Ribbon Bottom Transition */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden leading-none">
          <svg
            viewBox="0 0 1440 44"
            preserveAspectRatio="none"
            className="h-6 w-full sm:h-9"
          >
            <path
              d="M0,44 L0,22 C360,44 720,0 1080,22 C1260,33 1380,28 1440,22 L1440,44 Z"
              fill="#FFFCF7"
            />
            <path
              d="M0,22 C360,44 720,0 1080,22 C1260,33 1380,28 1440,22"
              fill="none"
              stroke="#E6C677"
              strokeWidth="2"
            />
          </svg>
        </div>
      </section>

      {/* ═════════════ CAMPUS INFRASTRUCTURE & FACILITIES ═════════════ */}
      <section className="relative overflow-hidden border-b border-[#C5A15B]/20 bg-[#FFFCF7] py-20">
        <div className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-[#C5A15B]/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-[-8rem] h-[380px] w-[380px] rounded-full bg-[#A30D2D]/5 blur-3xl" />

        <div className="relative mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
          {/* Overview Narrative */}
          <div className="mx-auto max-w-3xl space-y-4 text-center">
            <div className="flex items-center justify-center gap-3">
              <span className="h-px w-10 bg-[#C5A15B]" />
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#B08A3E]">
                Architectural Environment
              </span>
              <span className="h-px w-10 bg-[#C5A15B]" />
            </div>
            <h2 className="font-serif text-3xl font-semibold leading-tight text-[#12395B] sm:text-5xl">
              A Serene Oasis of Intellect,{" "}
              <span className="italic text-[#B08A3E]">
                Athleticism & Cultural Dynamism
              </span>
            </h2>
            <p className="text-sm leading-relaxed text-[#6B665F] sm:text-base">
              Situated on Patan Bypass, Raigwan, in Jabalpur, the Baderia
              Global campus offers an idyllic environment free from urban
              congestion yet swiftly accessible from every corner of the city.
              The architectural master plan separates academic zones, heavy
              workshop bays, sports pavilions, and leisure cafeterias into
              seamless, interconnected clusters.
            </p>
          </div>

          {/* All Facilities Cards Grid */}
          <div
            id="facilities-grid"
            className="grid scroll-mt-6 grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {facilitiesData.map((fac, idx) => {
              const Icon = facilityIcons[idx % facilityIcons.length];
              return (
                <div
                  key={fac.id}
                  className="shine-card group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#C5A15B]/30 bg-white p-6 shadow-[0_12px_40px_-20px_rgba(0,0,0,0.22)] transition-all duration-500 hover:-translate-y-2 hover:border-[#A30D2D]/40 hover:shadow-[0_30px_60px_-25px_rgba(163,13,45,0.4)]"
                >
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#C5A15B] to-transparent opacity-60 transition-opacity group-hover:opacity-100" />
                  <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#C5A15B]/10 transition-transform duration-500 group-hover:scale-150" />
                  <div className="shine-bar pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/60 to-transparent" />

                  <div className="relative space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-[#F9EDEF] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#A30D2D]">
                        Facility
                      </span>
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#FBF3E2] to-[#F2E3BE] text-[#8C6A22] ring-1 ring-[#C5A15B]/40 transition-all duration-300 group-hover:from-[#A30D2D] group-hover:to-[#5E0A1F] group-hover:text-white group-hover:ring-transparent">
                        <Icon className="h-4 w-4" />
                      </div>
                    </div>

                    <div>
                      <h3 className="font-serif text-lg font-bold text-[#12395B] transition-colors group-hover:text-[#A30D2D]">
                        {fac.title}
                      </h3>
                      <span className="mt-0.5 block text-xs font-semibold text-[#B08A3E]">
                        {fac.tagline}
                      </span>
                    </div>

                    <p className="line-clamp-3 text-xs leading-relaxed text-[#6B665F]">
                      {fac.description}
                    </p>
                  </div>

                  <div className="relative mt-5 flex items-center justify-between border-t border-dashed border-[#C5A15B]/40 pt-4">
                    <Link
                      href={`/campus/${fac.slug}`}
                      className="group/link inline-flex items-center gap-1.5 text-xs font-bold text-[#A30D2D] transition-colors hover:text-[#5E0A1F]"
                    >
                      Explore Facility In-Depth
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-1" />
                    </Link>
                    <span className="font-mono text-[10px] font-semibold text-[#8C6A22]">
                      BGIEM
                    </span>
                  </div>
                </div>
              );
            })}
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
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <div className="space-y-2 text-center md:text-left">
                  <h4 className="font-serif text-xl font-bold text-white sm:text-2xl">
                    Experience Our 45+ Acre Campus in Person
                  </h4>
                  <p className="max-w-xl text-sm leading-relaxed text-white/75">
                    Book a guided tour of our central library, GPU labs, sports
                    complex, and smart classrooms along Patan Bypass, Jabalpur.
                  </p>
                </div>
              </div>
              <Link
                href="/contact"
                className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-[#F7E3A8] to-[#C5A15B] px-8 py-4 text-sm font-extrabold text-[#2A050F] shadow-xl shadow-black/30 transition-all hover:-translate-y-0.5 hover:shadow-2xl"
              >
                Schedule a Visit
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}