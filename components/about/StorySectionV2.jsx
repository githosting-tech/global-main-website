
import {
  ArrowUpRight,
  ShieldCheck,
  Train,
  Bus,
} from "lucide-react";

import Reveal from "@/components/about/Reveal";

const OLD = "https://www.globalengineeringcollege.com/uploads/images";

const IMG = {
  campus: "/images/about/building(1).webp",
  student: "/images/about/banner-1.webp",
};

const AFFILIATIONS = [
  ["RGPV, Bhopal", "Rajiv Gandhi Proudyogiki Vishwavidyalaya"],
  ["RDVV, Jabalpur", "Rani Durgavati Vishwavidyalaya"],
  ["AICTE", "Recognised by AICTE"],
  ["Govt. of Madhya Pradesh", "Recognised by the state government"],
];

const TRAVEL = [
  { icon: Train, title: "Jabalpur Railway Station", note: "About 8 km" },
  { icon: Bus, title: "Main Bus Stand", note: "About 3 km" },
];

export default function StorySection() {
  return (
    <section
      id="story"
      className="relative overflow-hidden bg-[#F8F6F1] py-12 sm:py-16 lg:py-[76px]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* INTRODUCTION */}
        <Reveal>
          <div className="mb-8 flex flex-col justify-between gap-5 border-b border-[#DED6C9] pb-7 md:flex-row md:items-end lg:mb-10">

            <div className="max-w-2xl">
              <div className="mb-3 flex items-center gap-3">
                <span className="h-[2px] w-8 bg-[#941B36]" />
                <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#941B36]">
                  Baderia Global Institute
                </span>
              </div>

              <h2 className="font-serif text-[32px] font-bold leading-[1.13] tracking-tight text-[#26171B] sm:text-[40px] lg:text-[46px]">
                Education that shapes.
                <span className="block font-normal italic text-[#941B36]">
                  A legacy that inspires.
                </span>
              </h2>
            </div>

            <p className="max-w-md text-[13px] leading-7 text-[#70666A] sm:text-sm">
              Established by Global Nature Care Sangathan (GNCS), Jabalpur,
              Baderia Global Institute of Engineering &amp; Management
              strives to promote quality education in technical,
              medical and management fields.
            </p>
          </div>
        </Reveal>

        {/* FEATURE AREA */}
        <div className="grid gap-7 lg:grid-cols-12 lg:gap-9">

          {/* LARGE CAMPUS IMAGE */}
          <Reveal className="lg:col-span-7">
            <div className="group relative h-[330px] overflow-hidden sm:h-[430px] lg:h-[475px]">

              <img
                src={IMG.campus}
                alt="Baderia Global Institute campus"
                width={1200}
                height={900}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.035]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#190910]/80 via-transparent to-transparent" />

              {/* ESTABLISHMENT */}
              <div className="absolute right-4 top-4 flex h-[78px] w-[78px] flex-col items-center justify-center rounded-full border border-[#E5C58B]/80 bg-[#32131E]/80 text-[#E5C58B] backdrop-blur-md sm:right-6 sm:top-6 sm:h-[92px] sm:w-[92px]">
                <span className="text-[8px] uppercase tracking-[0.16em]">
                  Founded
                </span>
                <span className="font-serif text-[25px] font-bold">
                  1999
                </span>
                <span className="text-[7px] tracking-widest">
                  GNCS
                </span>
              </div>

              {/* IMAGE CAPTION */}
              <div className="absolute bottom-0 left-0 max-w-lg p-5 sm:p-8">
                <span className="mb-3 block text-[10px] font-bold uppercase tracking-[0.2em] text-[#E7C98F]">
                  Our campus · Our identity
                </span>

                <h3 className="font-serif text-[24px] font-bold leading-tight text-white sm:text-[32px]">
                  A place to discover potential and create possibilities.
                </h3>
              </div>
            </div>

            {/* IMAGE FOOTER */}
            <div className="mt-3 flex items-center justify-between border-b border-[#DED6C9] pb-3">
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#827579]">
                Baderia Global · Jabalpur
              </span>
              <span className="text-[10px] font-medium text-[#827579]">
                Excellence through education
              </span>
            </div>
          </Reveal>

          {/* INFORMATION SIDE */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5 lg:py-1">

            {/* LEGACY */}
            <Reveal delay={100}>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#941B36]">
                  01 / Our legacy
                </span>

                <div className="mt-3 flex items-end gap-3">
                  <span className="font-serif text-[62px] font-bold leading-none tracking-tight text-[#941B36] sm:text-[70px]">
                    ${new Date().getFullYear() - 2009}+
                  </span>
                  <span className="pb-2 text-[12px] leading-5 text-[#74686A]">
                    Years of institutional<br />journey
                  </span>
                </div>

                <p className="mt-4 max-w-sm text-[13px] leading-7 text-[#74686A]">
                  A self-financed institution built on academic freedom,
                  dedication and a commitment to quality education.
                </p>
              </div>
            </Reveal>

            <div className="h-px bg-[#DED6C9]" />

            {/* FOUNDATION */}
            <Reveal delay={160}>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#941B36]">
                  02 / Our foundation
                </span>

                <h3 className="mt-3 font-serif text-[25px] font-bold text-[#28191E]">
                  Built on trust. Driven by vision.
                </h3>

                <p className="mt-3 text-[13px] leading-7 text-[#74686A]">
                  Global Nature Care Sangathan has been instrumental
                  in establishing educational institutions dedicated
                  to knowledge and societal development.
                </p>
              </div>
            </Reveal>

            <div className="h-px bg-[#DED6C9]" />

            {/* STUDENT IMAGE */}
            <Reveal delay={220}>
              <div className="group relative h-[145px] overflow-hidden sm:h-[170px]">
                <img
                  src={IMG.student}
                  alt="Students at Baderia Global Institute"
                  width={800}
                  height={450}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-r from-[#200C15]/80 to-transparent" />

                <div className="absolute bottom-0 left-0 p-5">
                  <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#E8CA90]">
                    The Global experience
                  </span>
                  <h3 className="mt-1 font-serif text-[22px] font-bold text-white">
                    Discover. Learn. Grow.
                  </h3>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* AFFILIATION STRIP */}
        <Reveal delay={100}>
          <div className="mt-9 border-y border-[#DED6C9] py-6 sm:mt-11">

            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#941B36]">
                  Institutional recognition
                </span>
                <h3 className="mt-1 font-serif text-xl font-bold text-[#28191E]">
                  Affiliated &amp; recognised
                </h3>
              </div>

              <ShieldCheck size={23} className="text-[#B08A53]" />
            </div>

            <div className="grid grid-cols-2 gap-x-5 gap-y-5 lg:grid-cols-4">
              {AFFILIATIONS.map(([name, sub], index) => (
                <div
                  key={name}
                  className="border-l-2 border-[#D6BC8D] pl-3"
                >
                  <span className="text-[9px] font-semibold tracking-wider text-[#A18B77]">
                    0{index + 1}
                  </span>
                  <p className="mt-1 text-[13px] font-bold text-[#35252A]">
                    {name}
                  </p>
                  <p className="mt-1 text-[10px] leading-5 text-[#827579]">
                    {sub}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* PHILOSOPHY */}
        <Reveal delay={120}>
          <div className="relative mt-8 overflow-hidden bg-[#29141E] px-6 py-8 sm:px-9 sm:py-10">

            <div className="absolute right-5 top-0 font-serif text-[130px] leading-none text-white/[0.045]">
              "
            </div>

            <div className="relative grid gap-5 md:grid-cols-12 md:items-center">

              <div className="md:col-span-8">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E4C58A]">
                  Our philosophy
                </span>

                <h3 className="mt-3 max-w-2xl font-serif text-[21px] font-medium leading-[1.5] text-white sm:text-[26px]">
                  At Global, we are committed to an environment of academic
                  freedom, where each mind can discover, learn and grow.
                </h3>
              </div>

              <div className="flex items-center gap-3 md:col-span-4 md:justify-end">
                <span className="h-px w-8 bg-[#D8B875]" />
                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#E4C58A]">
                  Baderia Global Institute
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* CAMPUS CONNECTIVITY */}
        <Reveal delay={150}>
          <div className="mt-7 flex flex-col gap-5 border-b border-[#DED6C9] pb-5 sm:flex-row sm:items-center sm:justify-between">

            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#941B36]">
                Find us
              </span>
              <h3 className="mt-1 font-serif text-xl font-bold text-[#28191E]">
                Getting to our campus
              </h3>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 sm:gap-7">
              {TRAVEL.map(({ icon: Icon, title, note }) => (
                <div key={title} className="flex items-center gap-3">
                  <Icon size={19} className="text-[#941B36]" />

                  <div>
                    <p className="text-[12px] font-bold text-[#35252A]">
                      {title}
                    </p>
                    <p className="text-[10px] text-[#827579]">
                      {note}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

      </div>
    </section>
  );
}
