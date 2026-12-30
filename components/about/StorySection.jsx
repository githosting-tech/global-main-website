// Drop-in replacement for the <section id="story"> block.
// Uses the same Reveal, IMG and `about-spin` CSS you already have. Only new icon imports needed:
import { MapPin, Train, Bus, ShieldCheck, Landmark } from "lucide-react";
import Reveal from "@/components/about/Reveal";   
const OLD = "https://www.globalengineeringcollege.com/uploads/images";

const IMG = {
  hero: "/images/about/banner-3.webp",
  campus: "/images/about/building(1).webp",
  student: "/images/about/banner-1.webp",
}

const ACCREDITATION = [
  "AICTE Approved",
  "RGPV Bhopal",
  "RDVV Jabalpur",
  "Govt. of Madhya Pradesh",
];

const TRAVEL = [
  { icon: Train, title: "Jabalpur Railway Station", note: "About 8 km from campus" },
  { icon: Bus, title: "Main Bus Stand", note: "About 3 km from campus" },
];

export default function StorySection() {
  return (
    <section id="story" className="relative scroll-mt-4 overflow-hidden bg-white py-14 sm:py-20">
      {/* quiet background depth */}
      <div className="pointer-events-none absolute -right-40 top-10 h-[28rem] w-[28rem] rounded-full bg-[#F9EDEF] blur-3xl" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:radial-gradient(#C5A15B_1px,transparent_1px)] [background-size:26px_26px] [mask-image:linear-gradient(to_bottom_right,transparent_55%,black)]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* ---------- Collage ---------- */}
        <Reveal className="lg:col-span-6">
          <div className="relative mx-auto h-[26rem] w-full max-w-md sm:h-[34rem] sm:max-w-lg">
            {/* gold offset frame behind the arch */}
            <div className="absolute left-4 top-4 h-[86%] w-[72%] rounded-t-full rounded-b-[2rem] border-2 border-[#C5A15B]/70 sm:left-5 sm:top-5" />

            {/* main arch photo */}
            <div className="absolute left-0 top-0 h-[86%] w-[72%] overflow-hidden rounded-t-full rounded-b-[2rem] bg-[#F9EDEF] shadow-2xl shadow-[#720D27]/25">
              <img
                src={IMG.campus}
                alt="Main academic building of Baderia Global Institute, Jabalpur"
                width={900}
                height={1100}
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#50071A]/60 to-transparent" />
            </div>

            {/* secondary photo */}
            <div className="absolute bottom-0 right-0 h-[42%] w-[50%] overflow-hidden rounded-3xl border-[6px] border-white bg-[#F9EDEF] shadow-2xl">
              <img
                src={IMG.student}
                alt="Students at Baderia Global Institute"
                width={700}
                height={700}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>

            {/* rotating seal */}
            <div className="absolute right-0 top-6 flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-[#A30D2D] to-[#50071A] text-white shadow-xl ring-4 ring-white sm:h-36 sm:w-36">
              <svg viewBox="0 0 200 200" className="about-spin absolute inset-0 h-full w-full" aria-hidden="true">
                <defs>
                  <path id="about-seal-path" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" />
                </defs>
                <text fontSize="11" fontWeight="700" letterSpacing="2" fill="#DFC285">
                  <textPath href="#about-seal-path" textLength="490" lengthAdjust="spacing">
                    TRUST FOUNDED 2009 ◆ GLOBAL NATURE CARE SANGATHAN ◆
                  </textPath>
                </text>
              </svg>
              <span className="font-serif text-xl font-black sm:text-2xl">2009</span>
            </div>

            {/* floating years card */}
            <div className="absolute bottom-6 left-2 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-xl ring-1 ring-black/5 sm:left-0">
              <span className="font-serif text-4xl font-black leading-none text-[#A30D2D]">${new Date().getFullYear() - 2009}+</span>
              <span className="text-xs font-semibold leading-tight text-[#14070B]">
                years of
                <br />
                academic excellence
              </span>
            </div>
          </div>
        </Reveal>

        {/* ---------- Content ---------- */}
        <div className="lg:col-span-6">
          <Reveal>
            <h2 className="font-serif text-3xl font-extrabold leading-[1.15] text-[#14070B] sm:text-4xl xl:text-[2.6rem]">
            Over {new Date().getFullYear() - 2009}+ years of transforming young minds in Central India
          </h2>
            <div className="mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-[#A30D2D] to-[#C5A15B]" />
          </Reveal>

          <Reveal delay={120}>
            <div className="mt-6 max-w-prose space-y-4 text-[15px] leading-7 text-[#5f5a62] sm:text-base sm:leading-8">
              <p className="text-base leading-8 text-[#2b2328] sm:text-lg">
                <strong className="text-[#14070B]">
                  Baderia Global Institute of Engineering &amp; Management
                </strong>{" "}
                was established by{" "}
                <strong className="text-[#14070B]">Global Nature Care Sangathan (GNCS), Jabalpur</strong>{" "}
                to promote quality education in technical, medical and management fields. The trust
                was founded in 2009 and has set up several educational institutes since.
              </p>
              <p>
                The college is self-financed and affiliated to{" "}
                <strong className="text-[#14070B]">Rajiv Gandhi Proudyogiki Vishwavidyalaya (RGPV), Bhopal</strong>{" "}
                and{" "}
                <strong className="text-[#14070B]">Rani Durgavati Vishwavidyalaya (RDVV), Jabalpur</strong>.
                It is recognised by{" "}
                <strong className="text-[#14070B]">AICTE and the Government of Madhya Pradesh</strong>.
                The campus is landscaped, with spacious buildings in natural surroundings that suit
                study.
              </p>
            </div>

            {/* accreditation chips */}
            <ul className="mt-5 flex flex-wrap gap-2">
              {ACCREDITATION.map((t) => (
                <li
                  key={t}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#F9EDEF] px-3 py-1.5 text-xs font-semibold text-[#720D27] ring-1 ring-[#A30D2D]/15"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-[#A30D2D]" />
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>

          {/* pull quote */}
          <Reveal delay={200}>
            <figure className="mt-7 rounded-2xl bg-gradient-to-br from-[#720D27] to-[#50071A] p-5 text-white shadow-xl shadow-[#720D27]/20 sm:p-6">
              <Landmark className="h-5 w-5 text-[#DFC285]" />
              <blockquote className="mt-3 font-serif text-lg leading-snug sm:text-xl">
                At Global, we are committed to an environment of academic freedom, where each mind can
                discover, learn and grow.
              </blockquote>
            </figure>
          </Reveal>

          {/* travel */}
          <Reveal delay={280}>
            <dl className="mt-6 grid gap-3 sm:grid-cols-2">
              {TRAVEL.map(({ icon: Icon, title, note }) => (
                <div
                  key={title}
                  className="group flex items-center gap-3 rounded-2xl border border-gray-200 bg-white p-3.5 transition hover:border-[#C5A15B] hover:shadow-md"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F9EDEF] text-[#A30D2D] transition group-hover:bg-[#A30D2D] group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <dt className="truncate text-sm font-bold text-[#14070B]">{title}</dt>
                    <dd className="flex items-center gap-1 text-xs text-[#5f5a62]">
                      <MapPin className="h-3 w-3 shrink-0 text-[#C5A15B]" />
                      {note}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
