
"use client";

import Link from "next/link";
import {
  GraduationCap,
  ArrowRight,
  Phone,
  Download,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import { useSiteData } from "@/components/providers/SiteDataProvider";

export default function AdmissionCtaSection({ collegeData: propCollegeData }) {
  const { collegeData: ctxCollegeData } = useSiteData();
  const collegeData = propCollegeData || ctxCollegeData;
  const primaryPhone = collegeData?.contact?.phones?.[0] || "";
  const benefits = [
    {
      title: "Zero Tuition Fee Burden",
      description:
        "100% Post-Matric State Scholarship facilitation for eligible SC/ST/OBC students.",
      icon: ShieldCheck,
    },
    {
      title: "Education Loan Help",
      description:
        "Authorized loan facilitation with nationalized banks (SBI, PNB, Central Bank).",
      icon: CheckCircle2,
    },
    {
      title: "Free DTE Counseling",
      description:
        "Free choice-filling and verification support at our campus counseling desk.",
      icon: GraduationCap,
    },
  ];

  return (
    <section className="relative isolate overflow-hidden border-b-[3px] border-[#C5A15B] bg-[#310613] py-10 sm:py-12 lg:py-14 text-white">

      {/* ================= BACKGROUND DESIGN ================= */}

      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-[#410819] via-[#850D2B] to-[#27040E]" />

      {/* Golden ambient lights */}
      <div className="pointer-events-none absolute -left-40 -top-40 -z-10 h-[420px] w-[420px] rounded-full bg-[#C5A15B]/15 blur-[110px]" />

      <div className="pointer-events-none absolute -bottom-48 -right-20 -z-10 h-[480px] w-[480px] rounded-full bg-[#E6C984]/10 blur-[120px]" />

      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-full w-px bg-gradient-to-b from-transparent via-[#E6C984]/20 to-transparent" />

      {/* Fine background pattern */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.12]"
        style={{
          backgroundImage:
            "radial-gradient(#E6C984 0.8px, transparent 0.8px)",
          backgroundSize: "26px 26px",
        }}
      />

      {/* ================= MAIN CONTAINER ================= */}

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        <div className="relative overflow-hidden rounded-[28px] border border-[#E6C984]/30 bg-gradient-to-br from-white/[0.09] via-white/[0.035] to-black/[0.12] p-5 shadow-[0_25px_80px_rgba(0,0,0,0.3)] backdrop-blur-sm sm:p-7 lg:p-9">

          {/* Decorative corner glow */}
          <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-[#E6C984]/10 blur-[75px]" />

          <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">

            {/* ================= LEFT CONTENT ================= */}

            <div className="lg:col-span-7">

              {/* Admission status */}
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E6C984]/40 bg-[#C5A15B]/15 px-3.5 py-2 shadow-[0_5px_20px_rgba(0,0,0,0.15)]">

                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E6C984] opacity-70" />
                  <span className="relative h-2 w-2 rounded-full bg-[#E6C984]" />
                </span>

                <Sparkles className="h-3.5 w-3.5 text-[#E6C984]" />

                <span className="text-[9px] font-black uppercase tracking-[0.16em] text-[#F4DCA8] sm:text-[10px]">
                  ENROLLMENT IN PROGRESS • SESSION 2026-27
                </span>

              </div>

              {/* Main Heading */}
              <h2 className="max-w-3xl font-serif text-[30px] font-black leading-[1.13] tracking-tight text-white sm:text-4xl lg:text-[46px]">

                Step Into a World of

                <span className="mt-1 block bg-gradient-to-r from-[#FFF0C5] via-[#E6C984] to-[#C5A15B] bg-clip-text text-transparent drop-shadow-[0_3px_12px_rgba(197,161,91,0.18)]">
                  Engineering Innovation &amp; Leadership
                </span>

              </h2>

              {/* Gold decorative line */}
              <div className="mt-5 flex items-center gap-2">
                <span className="h-[3px] w-14 rounded-full bg-gradient-to-r from-[#E6C984] to-[#C5A15B]" />
                <span className="h-1.5 w-1.5 rotate-45 bg-[#E6C984]" />
                <span className="h-px w-12 bg-[#E6C984]/35" />
              </div>

              {/* Description */}
              <p className="mt-5 max-w-2xl text-[13px] leading-7 text-white/80 sm:text-sm">
                Take the definitive step towards an illustrious career. Join Baderia Global Engineering College through DTE MP Centralized Online Counseling, College Level Counseling (CLC), or Institutional Preference Seats.
              </p>

              {/* ================= ACTION BUTTONS ================= */}

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">

                {/* Primary CTA */}
                <Link
                  href="/admissions/apply"
                  className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl border border-[#F3D58F] bg-gradient-to-r from-[#E6C984] via-[#D5AF61] to-[#BC9146] px-6 py-3.5 text-sm font-black text-[#3B1019] shadow-[0_7px_0_#80602F,0_12px_25px_rgba(0,0,0,0.25)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_9px_0_#80602F,0_18px_30px_rgba(0,0,0,0.3)] active:translate-y-1 active:shadow-none"
                >
                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

                  <span className="relative">
                    Submit Online Admission Enquiry
                  </span>

                  <ArrowRight className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>

                {/* Secondary CTA */}
                <Link
                  href="/admissions"
                  className="group inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/[0.08] px-5 py-3.5 text-sm font-bold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E6C984]/70 hover:bg-white/[0.15]"
                >
                  <GraduationCap className="h-4 w-4 text-[#E6C984] transition-transform duration-300 group-hover:rotate-[-8deg]" />

                  Admission Procedure &amp; Cutoffs
                </Link>

              </div>

              {/* Helpline */}
              <a
                href={primaryPhone ? `tel:${primaryPhone}` : "#"}
                className="mt-5 inline-flex items-center gap-3 rounded-lg border border-white/10 bg-black/10 px-3 py-2.5 transition-all duration-300 hover:border-[#E6C984]/40 hover:bg-black/20"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#C5A15B]/15">
                  <Phone className="h-4 w-4 text-[#E6C984]" />
                </span>

                <span>
                  <span className="block text-[9px] font-bold uppercase tracking-[0.15em] text-white/50">
                    Admissions Helpline
                  </span>

                  <span className="mt-0.5 block text-xs font-extrabold text-white">
                    {primaryPhone}
                  </span>
                </span>

                <ArrowRight className="ml-2 h-3.5 w-3.5 text-[#E6C984] transition-transform group-hover:translate-x-1" />
              </a>

            </div>

            {/* ================= RIGHT BENEFITS PANEL ================= */}

            <div className="relative lg:col-span-5">

              {/* Decorative golden outline */}
              <div className="absolute -inset-2 rounded-[25px] border border-[#E6C984]/20" />

              <div className="relative overflow-hidden rounded-[22px] border border-[#E6C984]/35 bg-gradient-to-br from-[#2A0812]/90 via-[#510B20]/90 to-[#2C0612]/95 p-4 shadow-[0_20px_50px_rgba(0,0,0,0.3)] backdrop-blur-xl sm:p-5">

                {/* Panel glow */}
                <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#C5A15B]/15 blur-[65px]" />

                {/* Panel Header */}
                <div className="relative mb-4 flex items-center justify-between border-b border-white/10 pb-4">

                  <div>
                    <span className="text-[9px] font-black uppercase tracking-[0.22em] text-[#E6C984]">
                      Why Choose Baderia Global?
                    </span>

                    <h3 className="mt-1 font-serif text-xl font-bold text-white sm:text-2xl">
                      Your Future Starts Here
                    </h3>
                  </div>

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E6C984]/50 bg-gradient-to-br from-[#E6C984] to-[#B68A43] shadow-[0_5px_15px_rgba(0,0,0,0.3)]">
                    <GraduationCap className="h-6 w-6 text-[#510B20]" />
                  </div>

                </div>

                {/* Benefits */}
                <div className="relative space-y-3">

                  {benefits.map((benefit, index) => {
                    const Icon = benefit.icon;

                    return (
                      <div
                        key={benefit.title}
                        className="group flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.055] p-3 transition-all duration-300 hover:translate-x-1 hover:border-[#E6C984]/40 hover:bg-white/[0.10]"
                      >

                        {/* Icon */}
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E6C984]/30 bg-gradient-to-br from-[#C5A15B]/25 to-[#E6C984]/10 shadow-inner transition-all duration-300 group-hover:scale-110 group-hover:bg-[#C5A15B]/25">
                          <Icon className="h-4 w-4 text-[#E6C984]" />
                        </div>

                        {/* Text */}
                        <div className="min-w-0 flex-1">

                          <h4 className="text-xs font-extrabold text-[#F4DCA8]">
                            {benefit.title}
                          </h4>

                          <p className="mt-1 text-[10px] leading-relaxed text-white/65 sm:text-[11px]">
                            {benefit.description}
                          </p>

                        </div>

                        <CheckCircle2 className="mt-1 h-3.5 w-3.5 shrink-0 text-[#C5A15B]/70" />

                      </div>
                    );
                  })}

                </div>

                {/* Bottom trust strip */}
                <div className="relative mt-4 flex items-center justify-center gap-2 rounded-lg border border-[#E6C984]/20 bg-[#C5A15B]/[0.08] px-3 py-2.5">

                  <ShieldCheck className="h-4 w-4 text-[#E6C984]" />

                  <span className="text-[9px] font-bold uppercase tracking-[0.12em] text-[#E6C984]">
                    Your Journey. Our Commitment.
                  </span>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
