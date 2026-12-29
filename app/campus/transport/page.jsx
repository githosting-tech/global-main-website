import Link from "next/link";
import {
  Bus,
  CheckCircle2,
  Clock,
  MapPin,
  ShieldCheck,
  Download,
  Sparkles,
  Home,
  ChevronRight,
  ArrowRight,
  Navigation,
} from "lucide-react";
import { getPageSeo } from "@/lib/seo/pageMetadata";

export const metadata = getPageSeo("/campus/transport");

export default function TransportPage() {
  const routes = [
    {
      route: "Route 1: Wright Town & Napier Town",
      stops:
        "Madan Mahal Station, Wright Town Stadium, Golbazar, Russel Chowk, Teen Patti, Damoh Naka, Patan Bypass Campus.",
    },
    {
      route: "Route 2: Gorakhpur & Cantt Area",
      stops:
        "Gorakhpur Main Market, Rampur Chowk, Gupteshwar, Sadar Cantt, High Court, ISBT Bus Stand, Campus.",
    },
    {
      route: "Route 3: Vijay Nagar & Medical",
      stops:
        "Medical College Gate, Garha, Dhanwantri Nagar, Kachnar City, Shiv Nagar, Vijay Nagar, Deendayal Chowk, Campus.",
    },
    {
      route: "Route 4: Ranjhi & Ghamapur",
      stops:
        "Ranjhi Bada Patthar, Shobhapur, Ghamapur Chowk, Belbagh, City Railway Station Platform 1, Adhartal, Campus.",
    },
    {
      route: "Route 5: Adhartal & Suhagi",
      stops:
        "Suhagi Petrol Pump, Maharajpur, Krishi Upaj Mandi, Adhartal Chowk, Subhash Nagar, Karmeta, Campus.",
    },
    {
      route: "Route 6: Bilhari & Tilhari",
      stops:
        "Tilhari Square, Bilhari Mandir, Mandla Road, Gwarighat Tiraha, Collectorate, Jabalpur Junction, Campus.",
    },
  ];

  const fleetMetrics = [
    { value: "30+", label: "Luxury Buses", Icon: Bus },
    { value: "20+", label: "City Routes", Icon: Navigation },
    { value: "100%", label: "GPS Tracked", Icon: ShieldCheck },
  ];

  return (
    <>
      <style>{`
        @keyframes shine { from { transform: translateX(-120%) skewX(-20deg); } to { transform: translateX(300%) skewX(-20deg); } }
        @keyframes riseIn { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes transitDash { to { stroke-dashoffset: -48; } }
        .shine-card:hover .shine-bar { animation: shine 1.2s ease; }
        .rise { animation: riseIn .75s ease both; }
        .transit-dash { animation: transitDash 3s linear infinite; }
        @media (prefers-reduced-motion: reduce) {
          .shine-card:hover .shine-bar, .rise, .transit-dash { animation: none !important; }
        }
      `}</style>

      {/* ═════════════ UNIQUE TRANSIT ROUTE-MAP HERO (COMPACT) ═════════════ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#2A050F] via-[#5E0A1F] to-[#A30D2D] text-white">
        {/* Animated SVG Route-Line Network Background */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 360"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
        >
          <path
            d="M-40,90 C280,90 420,210 760,210 C1100,210 1220,70 1480,70"
            fill="none"
            stroke="#E6C677"
            strokeWidth="2"
            strokeDasharray="10 14"
            className="transit-dash"
          />
          <path
            d="M-40,260 C320,260 480,140 840,140 C1160,140 1280,270 1480,270"
            fill="none"
            stroke="#F7E3A8"
            strokeWidth="1.5"
            strokeDasharray="6 12"
            className="transit-dash"
          />
        </svg>

        {/* Ambient Glows */}
        <div className="pointer-events-none absolute -top-28 right-12 h-72 w-72 rounded-full bg-[#C5A15B]/25 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#E6C677]/15 blur-[90px]" />
        {/* Top Gold Hairline */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E6C677] to-transparent" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-12 pt-7 sm:px-6 lg:px-8 lg:pb-14 lg:pt-9">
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
              Transportation
            </span>
          </nav>

          <div className="grid items-center gap-8 lg:grid-cols-12">
            {/* LEFT: Content */}
            <div className="space-y-4 lg:col-span-7">
              <span className="rise inline-flex items-center gap-2 rounded-full border border-[#E6C677]/40 bg-[#E6C677]/10 px-4 py-1 text-[11px] font-bold uppercase tracking-[0.22em] text-[#E6C677] backdrop-blur">
                <Sparkles className="h-3.5 w-3.5" />
                Daily Commute
              </span>

              <h1
                className="rise font-serif text-3xl font-extrabold leading-[1.12] text-white sm:text-4xl lg:text-5xl"
                style={{ animationDelay: "0.1s" }}
              >
                Fleet Transportation &{" "}
                <span className="bg-gradient-to-r from-[#F7E3A8] via-[#E6C677] to-[#C5A15B] bg-clip-text italic text-transparent">
                  Bus Routes
                </span>
              </h1>

              <p
                className="rise max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base"
                style={{ animationDelay: "0.2s" }}
              >
                Ensuring safe, punctual, and comfortable daily transit for
                day-scholars across every corner of Jabalpur through 30+
                GPS-tracked buses.
              </p>

              <div
                className="rise flex flex-wrap items-center gap-3 pt-1"
                style={{ animationDelay: "0.3s" }}
              >
                <a
                  href="#bus-routes"
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F7E3A8] to-[#C5A15B] px-6 py-2.5 text-sm font-extrabold text-[#2A050F] shadow-xl shadow-black/30 transition-all hover:-translate-y-0.5 hover:shadow-2xl"
                >
                  Explore Bus Routes
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <Link
                  href="/downloads"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-2.5 text-sm font-semibold text-white backdrop-blur transition-all hover:bg-white/20"
                >
                  <Download className="h-4 w-4 text-[#E6C677]" />
                  Route Timetable PDF
                </Link>
              </div>
            </div>

            {/* RIGHT: Metro-Style Live Transit Tracker Card */}
            <div className="relative hidden lg:col-span-5 lg:block">
              <div className="relative mx-auto max-w-md rounded-3xl border border-[#E6C677]/35 bg-white/10 p-5 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.5)] backdrop-blur-xl">
                {/* Route Header */}
                <div className="flex items-center justify-between border-b border-white/15 pb-3.5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#F7E3A8] to-[#C5A15B] text-[#2A050F] shadow">
                      <Bus className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-[#E6C677]">
                        Jabalpur City Network
                      </span>
                      <span className="font-serif text-sm font-bold text-white">
                        Patan Bypass Campus Express
                      </span>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    GPS Live
                  </span>
                </div>

                {/* Horizontal Route Node Track */}
                <div className="my-4 flex items-center justify-between px-2">
                  <div className="text-center">
                    <div className="mx-auto flex h-7 w-7 items-center justify-center rounded-full border border-[#E6C677] bg-[#2A050F] text-[#E6C677]">
                      <MapPin className="h-3.5 w-3.5" />
                    </div>
                    <span className="mt-1 block text-[10px] font-semibold text-white/80">
                      City Stops
                    </span>
                  </div>

                  <div className="mx-2 h-px flex-1 border-t-2 border-dashed border-[#E6C677]/50" />

                  <div className="text-center">
                    <div className="mx-auto flex h-7 w-7 items-center justify-center rounded-full border border-[#E6C677] bg-[#E6C677]/20 text-[#F7E3A8]">
                      <Clock className="h-3.5 w-3.5" />
                    </div>
                    <span className="mt-1 block text-[10px] font-semibold text-[#E6C677]">
                      8:45 AM
                    </span>
                  </div>

                  <div className="mx-2 h-px flex-1 border-t-2 border-dashed border-[#E6C677]/50" />

                  <div className="text-center">
                    <div className="mx-auto flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#F7E3A8] to-[#C5A15B] text-[#2A050F] shadow">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    </div>
                    <span className="mt-1 block text-[10px] font-semibold text-white/80">
                      Campus
                    </span>
                  </div>
                </div>

                {/* 3-Column Fleet Metrics */}
                <div className="grid grid-cols-3 gap-2">
                  {fleetMetrics.map(({ value, label, Icon }) => (
                    <div
                      key={label}
                      className="rounded-2xl border border-white/10 bg-black/25 p-2.5 text-center transition-colors hover:border-[#E6C677]/40"
                    >
                      <Icon className="mx-auto mb-1 h-3.5 w-3.5 text-[#E6C677]" />
                      <div className="font-serif text-sm font-black text-white">
                        {value}
                      </div>
                      <div className="mt-0.5 text-[9px] font-semibold uppercase tracking-wider text-white/65">
                        {label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Gold Edge */}
        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-transparent via-[#E6C677] to-transparent" />
      </section>

      {/* ═════════════ TRANSPORT ROUTES & SCHEDULE ═════════════ */}
      <section className="relative overflow-hidden border-b border-[#C5A15B]/20 bg-[#FFFCF7] py-20">
        <div className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-[#C5A15B]/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-[-8rem] h-[380px] w-[380px] rounded-full bg-[#A30D2D]/5 blur-3xl" />

        <div className="relative mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
          {/* Intro Heading */}
          <div className="mx-auto max-w-3xl space-y-4 text-center">
            <div className="flex items-center justify-center gap-3">
              <span className="h-px w-10 bg-[#C5A15B]" />
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#B08A3E]">
                Safe & Punctual Transit
              </span>
              <span className="h-px w-10 bg-[#C5A15B]" />
            </div>
            <h2 className="font-serif text-3xl font-semibold leading-tight text-[#12395B] sm:text-5xl">
              Comprehensive City-Wide{" "}
              <span className="italic text-[#B08A3E]">Bus Transit Network</span>
            </h2>
            <p className="text-sm leading-relaxed text-[#6B665F] sm:text-base">
              Operating a fleet of over 30 modern luxury buses, the Transport
              Department of Baderia Global covers all primary residential
              sectors, suburbs, and transportation hubs of Jabalpur. Every bus
              is equipped with GPS tracking, speed governors, first-aid kits,
              and designated faculty bus in-charges to guarantee safety.
            </p>
          </div>

          {/* Bus Routes Grid */}
          <div id="bus-routes" className="scroll-mt-6 space-y-8">
            <div className="flex items-center gap-3">
              <Bus className="h-5 w-5 text-[#A30D2D]" />
              <h3 className="font-serif text-2xl font-bold text-[#12395B]">
                Major Commuter Routes & Pickup Points
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {routes.map((r, idx) => (
                <div
                  key={idx}
                  className="shine-card group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#C5A15B]/30 bg-white p-6 shadow-[0_12px_40px_-20px_rgba(0,0,0,0.22)] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#A30D2D]/40 hover:shadow-[0_28px_55px_-22px_rgba(163,13,45,0.38)]"
                >
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#C5A15B] to-transparent opacity-60 transition-opacity group-hover:opacity-100" />
                  <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#C5A15B]/10 transition-transform duration-500 group-hover:scale-150" />
                  <div className="shine-bar pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/60 to-transparent" />

                  <div className="relative space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#FBF3E2] to-[#F2E3BE] text-[#8C6A22] ring-1 ring-[#C5A15B]/40 transition-all duration-300 group-hover:from-[#A30D2D] group-hover:to-[#5E0A1F] group-hover:text-white group-hover:ring-transparent">
                          <Bus className="h-4 w-4" />
                        </div>
                        <h4 className="font-serif text-base font-bold text-[#12395B] transition-colors group-hover:text-[#A30D2D] sm:text-lg">
                          {r.route}
                        </h4>
                      </div>
                      <span className="shrink-0 rounded-full bg-[#F9EDEF] px-2.5 py-0.5 font-serif text-xs font-black text-[#A30D2D]">
                        0{idx + 1}
                      </span>
                    </div>

                    <div className="flex items-start gap-2 border-t border-dashed border-[#C5A15B]/40 pt-3 text-xs leading-relaxed text-[#6B665F]">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B08A3E]" />
                      <p>
                        <strong className="text-[#12395B]">Major Stops:</strong>{" "}
                        {r.stops}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Schedule Info Box */}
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
                  <Clock className="h-7 w-7" />
                </div>
                <div className="space-y-2 text-center md:text-left">
                  <span className="inline-block rounded-full bg-[#E6C677]/15 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#E6C677]">
                    Schedule
                  </span>
                  <h4 className="font-serif text-xl font-bold text-white sm:text-2xl">
                    Morning Campus Arrival: 8:45 AM • Evening Departure: 5:00 PM
                  </h4>
                  <p className="max-w-xl text-sm leading-relaxed text-white/75">
                    Bus passes are issued per academic year. Download the
                    complete route timetable for exact timings at each stop.
                  </p>
                </div>
              </div>
              <Link
                href="/downloads"
                className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-[#F7E3A8] to-[#C5A15B] px-8 py-4 text-sm font-extrabold text-[#2A050F] shadow-xl shadow-black/30 transition-all hover:-translate-y-0.5 hover:shadow-2xl"
              >
                <Download className="h-4 w-4" />
                <span>Download Bus Route PDF</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}