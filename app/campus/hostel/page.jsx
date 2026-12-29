import Link from "next/link";
import {
  Home,
  ShieldCheck,
  CheckCircle2,
  Phone,
  Heart,
  Users,
  Sparkles,
  ChevronRight,
  ArrowRight,
  KeyRound,
  Utensils,
} from "lucide-react";
import { getCollegeData } from "@/services/contentService";
import { getPageSeo } from "@/lib/seo/pageMetadata";

export const metadata = getPageSeo("/campus/hostel");

export default async function HostelPage() {
  const collegeData = await getCollegeData();
  const highlights = [
    {
      title: "Separate Boys & Girls Accommodation",
      desc: "Safe residential hostel tie-ups situated in prime, peaceful localities of Jabalpur with disciplined study ambiance.",
      Icon: Users,
      tag: "Dedicated Wings",
    },
    {
      title: "Nutritious & Pure Vegetarian Mess",
      desc: "Four hygienic meals daily (breakfast, lunch, evening tea/snacks, and dinner) prepared under strict hygiene supervision.",
      Icon: Heart,
      tag: "4 Meals Daily",
    },
    {
      title: "24x7 Security & CCTV Surveillance",
      desc: "Dedicated security guards, biometric entry, CCTV monitoring, and strict night curfew protocols ensuring parent peace of mind.",
      Icon: ShieldCheck,
      tag: "Biometric & CCTV",
    },
    {
      title: "Dedicated College Bus Transit",
      desc: "Daily morning pickup and evening drop-off connecting hostel clusters directly to the Patan Bypass campus.",
      Icon: Home,
      tag: "Doorstep Pickup",
    },
  ];

  const residenceMetrics = [
    { value: "24x7", label: "CCTV & Guard", Icon: ShieldCheck },
    { value: "4 Meals", label: "Pure Veg Mess", Icon: Utensils },
    { value: "Wi-Fi", label: "Study Zones", Icon: CheckCircle2 },
  ];

  return (
    <>
      <style>{`
        @keyframes shine { from { transform: translateX(-120%) skewX(-20deg); } to { transform: translateX(300%) skewX(-20deg); } }
        @keyframes riseIn { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes keyFloat { 0%, 100% { transform: translateY(0px) rotate(-1.5deg); } 50% { transform: translateY(-6px) rotate(0deg); } }
        .shine-card:hover .shine-bar { animation: shine 1.2s ease; }
        .rise { animation: riseIn .75s ease both; }
        .key-float { animation: keyFloat 6s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .shine-card:hover .shine-bar, .rise, .key-float { animation: none !important; }
        }
      `}</style>

      {/* ═════════════ UNIQUE RESIDENTIAL SANCTUARY HERO (COMPACT) ═════════════ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#2A050F] via-[#5E0A1F] to-[#A30D2D] text-white">
        {/* Subtle Architectural Blueprint Grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #E6C677 1px, transparent 1px), linear-gradient(to bottom, #E6C677 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        {/* Warm Ambient Glows */}
        <div className="pointer-events-none absolute -top-28 right-12 h-72 w-72 rounded-full bg-[#C5A15B]/30 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#E6C677]/15 blur-[90px]" />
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
              Hostel & Living
            </span>
          </nav>

          <div className="grid items-center gap-8 lg:grid-cols-12">
            {/* LEFT: Content */}
            <div className="space-y-4 lg:col-span-7">
              <span className="rise inline-flex items-center gap-2 rounded-full border border-[#E6C677]/40 bg-[#E6C677]/10 px-4 py-1 text-[11px] font-bold uppercase tracking-[0.22em] text-[#E6C677] backdrop-blur">
                <Sparkles className="h-3.5 w-3.5" />
                Residential Support
              </span>

              <h1
                className="rise font-serif text-3xl font-extrabold leading-[1.12] text-white sm:text-4xl lg:text-5xl"
                style={{ animationDelay: "0.1s" }}
              >
                Hostel &{" "}
                <span className="bg-gradient-to-r from-[#F7E3A8] via-[#E6C677] to-[#C5A15B] bg-clip-text italic text-transparent">
                  Living Assistance
                </span>
              </h1>

              <p
                className="rise max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base"
                style={{ animationDelay: "0.2s" }}
              >
                Ensuring a safe, comfortable, and supportive second home for
                outstation students relocating to Jabalpur for higher education.
              </p>

              <div
                className="rise flex flex-wrap items-center gap-3 pt-1"
                style={{ animationDelay: "0.3s" }}
              >
                <a
                  href="#hostel-highlights"
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F7E3A8] to-[#C5A15B] px-6 py-2.5 text-sm font-extrabold text-[#2A050F] shadow-xl shadow-black/30 transition-all hover:-translate-y-0.5 hover:shadow-2xl"
                >
                  Explore Amenities
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href={`tel:${collegeData.contact.phones[0]}`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-2.5 text-sm font-semibold text-white backdrop-blur transition-all hover:bg-white/20"
                >
                  <Phone className="h-4 w-4 text-[#E6C677]" />
                  Welfare Desk
                </a>
              </div>
            </div>

            {/* RIGHT: Verified Resident Keycard Stack */}
            <div className="relative hidden lg:col-span-5 lg:block">
              {/* Back decorative card */}
              <div className="absolute -right-2 top-3 h-full w-full rounded-3xl border border-[#E6C677]/20 bg-white/5 backdrop-blur-sm" />

              {/* Front Resident Keycard */}
              <div className="key-float relative mx-auto max-w-md rounded-3xl border border-[#E6C677]/40 bg-white/10 p-5 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.55)] backdrop-blur-xl">
                <div className="flex items-center justify-between border-b border-white/15 pb-3.5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F7E3A8] to-[#C5A15B] text-[#2A050F] shadow-lg">
                      <KeyRound className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-[#E6C677]">
                        Student Welfare Cell
                      </span>
                      <span className="font-serif text-base font-bold text-white">
                        Verified Residence Pass
                      </span>
                    </div>
                  </div>
                  <span className="rounded-full bg-[#E6C677]/20 px-2.5 py-1 text-[10px] font-bold text-[#F7E3A8]">
                    2026
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2.5">
                  {residenceMetrics.map(({ value, label, Icon }) => (
                    <div
                      key={label}
                      className="rounded-2xl border border-white/10 bg-black/25 p-3 text-center transition-colors hover:border-[#E6C677]/40"
                    >
                      <Icon className="mx-auto mb-1 h-4 w-4 text-[#E6C677]" />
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

        {/* Stepped Architectural Gold-Trimmed Bottom Edge */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden leading-none">
          <svg
            viewBox="0 0 1440 32"
            preserveAspectRatio="none"
            className="h-5 w-full sm:h-7"
          >
            <path
              d="M0,32 L0,14 L420,14 L450,0 L990,0 L1020,14 L1440,14 L1440,32 Z"
              fill="#FFFCF7"
            />
            <path
              d="M0,14 L420,14 L450,0 L990,0 L1020,14 L1440,14"
              fill="none"
              stroke="#E6C677"
              strokeWidth="2"
            />
          </svg>
        </div>
      </section>

      {/* ═════════════ HOSTEL & LIVING CONTENT ═════════════ */}
      <section className="relative overflow-hidden border-b border-[#C5A15B]/20 bg-[#FFFCF7] py-20">
        <div className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-[#C5A15B]/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-[-8rem] h-[380px] w-[380px] rounded-full bg-[#A30D2D]/5 blur-3xl" />

        <div className="relative mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
          {/* Student Welfare Heading */}
          <div className="mx-auto max-w-3xl space-y-4 text-center">
            <div className="flex items-center justify-center gap-3">
              <span className="h-px w-10 bg-[#C5A15B]" />
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#B08A3E]">
                Student Welfare
              </span>
              <span className="h-px w-10 bg-[#C5A15B]" />
            </div>
            <h2 className="font-serif text-3xl font-semibold leading-tight text-[#12395B] sm:text-5xl">
              A Secure & Nurturing{" "}
              <span className="italic text-[#B08A3E]">
                Environment Away from Home
              </span>
            </h2>
            <p className="text-sm leading-relaxed text-[#6B665F] sm:text-base">
              For students joining Baderia Global from other districts of
              Madhya Pradesh, Uttar Pradesh, Bihar, Maharashtra, and across
              India, our{" "}
              <strong className="text-[#12395B]">Student Welfare Cell</strong>{" "}
              coordinates verified, vetted residential hostels and paying guest
              (PG) lodgings. With resident wardens, high-speed Wi-Fi, hygienic
              dining, and direct bus connectivity, scholars can focus fully on
              academic excellence.
            </p>
          </div>

          {/* Highlights Grid */}
          <div
            id="hostel-highlights"
            className="grid scroll-mt-6 grid-cols-1 gap-6 md:grid-cols-2"
          >
            {highlights.map(({ title, desc, Icon, tag }, idx) => (
              <div
                key={idx}
                className="shine-card group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#C5A15B]/30 bg-white p-7 shadow-[0_12px_40px_-20px_rgba(0,0,0,0.22)] transition-all duration-500 hover:-translate-y-2 hover:border-[#A30D2D]/40 hover:shadow-[0_30px_60px_-25px_rgba(163,13,45,0.4)]"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#C5A15B] to-transparent opacity-60 transition-opacity group-hover:opacity-100" />
                <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#C5A15B]/10 transition-transform duration-500 group-hover:scale-150" />
                <div className="shine-bar pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/60 to-transparent" />

                <div className="relative space-y-3.5">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-[#F9EDEF] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#A30D2D]">
                      {tag}
                    </span>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#FBF3E2] to-[#F2E3BE] text-[#8C6A22] ring-1 ring-[#C5A15B]/40 transition-all duration-300 group-hover:from-[#A30D2D] group-hover:to-[#5E0A1F] group-hover:text-white group-hover:ring-transparent">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>
                  <h3 className="font-serif text-xl font-bold text-[#12395B] transition-colors group-hover:text-[#A30D2D]">
                    {title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#6B665F] sm:text-sm">
                    {desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Need Hostel Help Card */}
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
                  <Home className="h-7 w-7" />
                </div>
                <div className="space-y-2 text-center md:text-left">
                  <span className="inline-block rounded-full bg-[#E6C677]/15 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#E6C677]">
                    Assistance Desk
                  </span>
                  <h4 className="font-serif text-xl font-bold text-white sm:text-2xl">
                    Need Accommodation Assistance for 2026?
                  </h4>
                  <p className="max-w-xl text-sm leading-relaxed text-white/75">
                    Contact our Student Welfare Officer during admission
                    reporting for verified hostel allocations and fee details.
                  </p>
                </div>
              </div>
              <a
                href={`tel:${collegeData.contact.phones[0]}`}
                className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-[#F7E3A8] to-[#C5A15B] px-8 py-4 text-sm font-extrabold text-[#2A050F] shadow-xl shadow-black/30 transition-all hover:-translate-y-0.5 hover:shadow-2xl"
              >
                <Phone className="h-4 w-4" />
                <span>Call Welfare Desk: {collegeData.contact.phones[0]}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}