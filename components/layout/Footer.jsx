"use client";

import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  Mail,
  MapPin,
  ExternalLink,
  ArrowRight,
  Award,
  GraduationCap,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";

import { useSiteData } from "@/components/providers/SiteDataProvider";

export default function Footer() {
  const { collegeData } = useSiteData();
  const phones = collegeData?.contact?.phones || [];
  const emails = collegeData?.contact?.emails || {};
  const socialLinks = collegeData?.contact?.socialLinks || {};
  const currentYear = new Date().getFullYear();

  const footerHeading =
    "flex items-center gap-2 border-b border-[#C5A15B]/35 pb-3 text-sm font-extrabold uppercase tracking-[0.13em] text-[#F0D69B]";

  const linkStyle =
    "group flex items-center gap-1.5 text-xs leading-relaxed text-white transition-all duration-300 hover:translate-x-1 hover:text-[#F0D69B]";

  return (
    <footer
      className="relative isolate overflow-hidden border-t-[3px] border-[#C5A15B] bg-[#190A10] bg-cover bg-center bg-no-repeat text-white"
      style={{
        backgroundImage: `
  linear-gradient(
    110deg,
    rgba(20, 5, 12, 0.68) 0%,
    rgba(54, 7, 23, 0.58) 45%,
    rgba(18, 5, 12, 0.70) 100%
  ),
  url('/images/bg-footer.png')
`,
      }}
    >
      {/* ==========================================
          PREMIUM BACKGROUND EFFECTS
      ========================================== */}

      {/* Ambient Burgundy Glow */}
      <div className="pointer-events-none absolute -left-32 top-20 -z-0 h-96 w-96 rounded-full bg-[#A30D2D]/20 blur-[110px]" />

      {/* Ambient Gold Glow */}
      <div className="pointer-events-none absolute -right-32 bottom-10 -z-0 h-96 w-96 rounded-full bg-[#C5A15B]/15 blur-[120px]" />

      {/* Subtle Golden Light */}
      <div className="pointer-events-none absolute left-1/2 top-0 -z-0 h-full w-px bg-gradient-to-b from-transparent via-[#C5A15B]/15 to-transparent" />

      {/* ==========================================
          ACCREDITATION & AFFILIATION BAR
      ========================================== */}

      <div className="relative z-10 border-b border-[#C5A15B]/25 bg-[#16080E]/85 shadow-[0_8px_25px_rgba(0,0,0,0.2)] backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-4 text-center md:grid-cols-4 md:divide-x md:divide-white md:divide-y-0">
            {/* AICTE */}
            <div className="pt-1 md:pt-0 md:px-3">
              <div className="mb-1 flex items-center justify-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-[#E6C984]" />

                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#E6C984]">
                  AICTE Approved
                </span>
              </div>

              <span className="text-xs font-medium leading-relaxed text-white/80">
                All India Council for Technical Education
              </span>
            </div>

            {/* RGPV */}
            <div className="border-t border-white/20 pt-3 min-[420px]:border-t-0 min-[420px]:pt-1 md:pt-0 md:px-3">
              <div className="mb-1 flex items-center justify-center gap-1.5">
                <GraduationCap className="h-3.5 w-3.5 text-[#E6C984]" />

                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#E6C984]">
                  RGPV Affiliated
                </span>
              </div>

              <span className="text-xs font-medium leading-relaxed text-white/80">
                Bhopal (State Technological University)
              </span>
            </div>

            {/* RDVV */}
            <div className="border-t border-white/20 pt-3 md:border-t-0 md:pt-0 md:px-3">
              <div className="mb-1 flex items-center justify-center gap-1.5">
                <Award className="h-3.5 w-3.5 text-[#E6C984]" />

                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#E6C984]">
                  RDVV Affiliated
                </span>
              </div>

              <span className="text-xs font-medium leading-relaxed text-white/80">
                Rani Durgavati Vishwavidyalaya (MBA)
              </span>
            </div>

            {/* DTE */}
            <div className="border-t border-white/20 pt-3 md:border-t-0 md:pt-0 md:px-3">
              <div className="mb-1 flex items-center justify-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-[#E6C984]" />

                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#E6C984]">
                  DTE MP Code
                </span>
              </div>

              <span className="text-xs font-medium leading-relaxed text-white/80">
                Authorized Central Counseling Code: 0188
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ==========================================
          MAIN FOOTER CONTENT
      ========================================== */}

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-9 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* ======================================
              COLUMN 1: INSTITUTIONAL IDENTITY
          ====================================== */}

          <div className="space-y-5 lg:col-span-4">
            {/* College Branding */}
            <div className="group flex items-center gap-3">
              <div className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[#E6C984] bg-white shadow-[0_0_25px_rgba(197,161,91,0.3)] transition-all duration-500 group-hover:rotate-6 group-hover:shadow-[0_0_35px_rgba(197,161,91,0.5)]">
                <Image
                  src="/images/logo1.png"
                  alt="BGIEM Crest"
                  width={56}
                  height={56}
                  className="h-full w-full scale-[1.1] object-contain"
                />
              </div>

              <div className="min-w-0">
                <span className="mb-0.5 block text-[10px] font-black uppercase tracking-[0.22em] text-[#E6C984]">
                  BADERIA GROUP
                </span>

                <span className="block font-serif text-lg font-black leading-tight tracking-tight text-white">
                  GLOBAL ENGINEERING COLLEGE
                </span>

                <span className="mt-1 block text-[10px] leading-relaxed text-[#E6C984]">
                  Baderia Global Institute of Engineering &amp; Management
                </span>
              </div>
            </div>

            {/* College Description */}
            <p className="text-xs leading-[1.9] text-white">
              Established in 2009 under the aegis of Global Nature Care
              Sangathan&apos;s Group of Institutions (GNCSGI), Baderia Global is
              a leading center of technical and managerial education in central
              India, committed to academic rigor, cutting-edge research, and
              premier corporate placements.
            </p>

            {/* Institutional Highlights */}
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="rounded-full border border-[#C5A15B]/35 bg-[#C5A15B]/10 px-3 py-1.5 text-[10px] font-bold text-[#F0D69B] shadow-sm">
              {new Date().getFullYear() - 2009}+ Years Legacy
            </span>

              <span className="rounded-full border border-[#C5A15B]/35 bg-[#720D27]/50 px-3 py-1.5 text-[10px] font-bold text-[#F0D69B] shadow-sm">
                ₹46.71 LPA Highest CTC
              </span>

              <span className="rounded-full border border-white/15 bg-white/[0.07] px-3 py-1.5 text-[10px] font-bold text-white/90">
                1 MP Armored NCC
              </span>
            </div>

            {/* Social Media */}
            <div className="pt-2">
              <div className="mb-3 flex items-center gap-2">
                <Sparkles className="h-3.5 w-3.5 text-[#C5A15B]" />

                <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#E6C984]">
                  Connect With Us
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {Object.entries(socialLinks).map(
                  ([network, url]) => {
                    const socialConfig = {
                      facebook: {
                        Icon: FaFacebookF,
                        bg: "bg-[#1877F2]",
                      },
                      twitter: {
                        Icon: FaTwitter,
                        bg: "bg-[#111820]",
                      },
                      instagram: {
                        Icon: FaInstagram,
                        bg: "bg-gradient-to-br from-[#833AB4] via-[#E1306C] to-[#FCAF45]",
                      },
                      linkedin: {
                        Icon: FaLinkedinIn,
                        bg: "bg-[#0A66C2]",
                      },
                      youtube: {
                        Icon: FaYoutube,
                        bg: "bg-[#FF0000]",
                      },
                    };

                    const config = socialConfig[network.toLowerCase()];
                    if (!config) return null;

                    const { Icon, bg } = config;

                    return (
                      <a
                        key={network}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={network}
                        className={`flex h-11 w-11 items-center justify-center rounded-full
                        ${bg}
                        border border-white/30
                       text-white
                        shadow-[0_3px_8px_rgba(0,0,0,0.25)]
                        transition-all duration-300
                        hover:-translate-y-1
                        hover:scale-110
                        hover:shadow-[0_6px_16px_rgba(0,0,0,0.35)]`}
                      >
                        <Icon size={19} />
                      </a>
                    );
                  },
                )}
              </div>
            </div>
          </div>

          {/* ======================================
              COLUMN 2: ACADEMIC PROGRAMS
          ====================================== */}

          <div className="space-y-4 lg:col-span-3">
            <div className="border-b border-[#C5A15B]/35 pb-3 text-sm font-extrabold uppercase tracking-[0.13em] text-[#F0D69B] flex items-center gap-2">
              <GraduationCap className="h-4 w-4 text-[#E6C984]" />
              Academic Programs
            </div>

            <ul className="space-y-2.5 text-xs">
              <li>
                <Link
                  href="/departments/computer-science"
                  className={linkStyle}
                >
                  <ArrowRight className="h-3 w-3 shrink-0 text-[#C5A15B] transition-transform group-hover:translate-x-1" />
                  Computer Science &amp; Engineering
                </Link>
              </li>

              <li>
                <Link href="/departments/aiml" className={linkStyle}>
                  <ArrowRight className="h-3 w-3 shrink-0 text-[#C5A15B] transition-transform group-hover:translate-x-1" />
                  CSE (AI &amp; Machine Learning)
                </Link>
              </li>

              <li>
                <Link href="/departments/cyber-security" className={linkStyle}>
                  <ArrowRight className="h-3 w-3 shrink-0 text-[#C5A15B] transition-transform group-hover:translate-x-1" />
                  CSE (IoT, Cyber Security &amp; Blockchain)
                </Link>
              </li>

              <li>
                <Link href="/departments/data-science" className={linkStyle}>
                  <ArrowRight className="h-3 w-3 shrink-0 text-[#C5A15B] transition-transform group-hover:translate-x-1" />
                  CSE (Data Science)
                </Link>
              </li>

              <li>
                <Link
                  href="/departments/civil-engineering"
                  className={linkStyle}
                >
                  <ArrowRight className="h-3 w-3 shrink-0 text-[#C5A15B] transition-transform group-hover:translate-x-1" />
                  Civil Engineering
                </Link>
              </li>

              <li>
                <Link
                  href="/departments/mechanical-engineering"
                  className={linkStyle}
                >
                  <ArrowRight className="h-3 w-3 shrink-0 text-[#C5A15B] transition-transform group-hover:translate-x-1" />
                  Mechanical Engineering
                </Link>
              </li>

              <li>
                <Link
                  href="/departments/electronics-communication"
                  className={linkStyle}
                >
                  <ArrowRight className="h-3 w-3 shrink-0 text-[#C5A15B] transition-transform group-hover:translate-x-1" />
                  Electronics &amp; Communication (ECE)
                </Link>
              </li>

              <li>
                <Link href="/departments/mba" className={linkStyle}>
                  <ArrowRight className="h-3 w-3 shrink-0 text-[#C5A15B] transition-transform group-hover:translate-x-1" />
                  MBA (Dual Specialization)
                </Link>
              </li>

              <li>
                <Link
                  href="/departments/mba-hospital-admin"
                  className={linkStyle}
                >
                  <ArrowRight className="h-3 w-3 shrink-0 text-[#C5A15B] transition-transform group-hover:translate-x-1" />
                  MBA in Hospital Administration
                </Link>
              </li>

              <li>
                <Link href="/departments/polytechnic" className={linkStyle}>
                  <ArrowRight className="h-3 w-3 shrink-0 text-[#C5A15B] transition-transform group-hover:translate-x-1" />
                  Polytechnic Diploma Programs
                </Link>
              </li>
            </ul>
          </div>

          {/* ======================================
              COLUMN 3: QUICK LINKS
          ====================================== */}

          <div className="space-y-4 lg:col-span-2">
            <div className="border-b border-[#C5A15B]/35 pb-3 text-sm font-extrabold uppercase tracking-[0.13em] text-[#F0D69B] flex items-center gap-2">
              <Award className="h-4 w-4 text-[#E6C984]" />
              Quick Links
            </div>

            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/admissions" className={linkStyle}>
                  Admission Procedure
                </Link>
              </li>

              <li>
                <Link href="/admissions/fees" className={linkStyle}>
                  Fee Structure &amp; Scholarship
                </Link>
              </li>

              <li>
                <Link href="/placements" className={linkStyle}>
                  Placement Statistics
                </Link>
              </li>

              <li>
                <Link href="/campus" className={linkStyle}>
                  Campus Facilities
                </Link>
              </li>

              <li>
                <Link href="/campus/ncc" className={linkStyle}>
                  NCC Unit (1 MP Armored)
                </Link>
              </li>

              <li>
                <Link href="/events/global-garba" className={linkStyle}>
                  Grand Global Garba
                </Link>
              </li>

              <li>
                <Link href="/gallery" className={linkStyle}>
                  Photo &amp; Video Gallery
                </Link>
              </li>

              <li>
                <Link href="/mandatory-disclosures" className={linkStyle}>
                  Mandatory Disclosures
                </Link>
              </li>

              <li>
                <Link href="/student-support/grievance" className={linkStyle}>
                  Student Grievance Cell
                </Link>
              </li>

              <li>
                <Link href="/downloads" className={linkStyle}>
                  Downloads &amp; Syllabi
                </Link>
              </li>
            </ul>
          </div>

          {/* ======================================
              COLUMN 4: CAMPUS LOCATION
          ====================================== */}

          <div className="space-y-4 lg:col-span-3">
            <div className="border-b border-[#C5A15B]/35 pb-3 text-sm font-extrabold uppercase tracking-[0.13em] text-[#F0D69B] flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#E6C984]" />
              Campus Location
            </div>

            <div className="space-y-4 text-xs text-white/80">
              {/* Address */}
              <div className="flex items-start gap-2.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#C5A15B]/25 bg-[#C5A15B]/10">
                  <MapPin className="h-3.5 w-3.5 text-[#E6C984]" />
                </span>

                <span className="leading-relaxed">
                  <strong className="font-bold text-white">
                    Global Square, Patan Bypass Road
                  </strong>
                  , Raigwan, Jabalpur, Madhya Pradesh – 482002, India
                </span>
              </div>

              {/* Phone Numbers */}
              <div className="flex items-start gap-2.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#C5A15B]/25 bg-[#C5A15B]/10">
                  <Phone className="h-3.5 w-3.5 text-[#E6C984]" />
                </span>

                <div className="space-y-1">
                  <a
                    href={phones[0] ? `tel:${phones[0]}` : "#"}
                    className="block font-semibold text-white/90 transition-colors hover:text-[#E6C984]"
                  >
                    {phones[0] || ""}
                  </a>

                  <a
                    href={phones[1] ? `tel:${phones[1]}` : "#"}
                    className="block font-semibold text-white/90 transition-colors hover:text-[#E6C984]"
                  >
                    {phones[1] || ""}
                  </a>

                  <span className="block text-[11px] text-white/60">
                    Tel: 0761-4062300, 3077200
                  </span>
                </div>
              </div>

              {/* Emails */}
              <div className="flex items-start gap-2.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#C5A15B]/25 bg-[#C5A15B]/10">
                  <Mail className="h-3.5 w-3.5 text-[#E6C984]" />
                </span>

                <div className="min-w-0 space-y-1">
                  <a
                    href={emails.admissions ? `mailto:${emails.admissions}` : "#"}
                    className="block break-all font-medium text-white/90 transition-colors hover:text-[#E6C984]"
                  >
                    {emails.admissions || ""}
                  </a>

                  <a
                    href={emails.general ? `mailto:${emails.general}` : "#"}
                    className="block break-all text-white/60 transition-colors hover:text-[#E6C984]"
                  >
                    {emails.general || ""}
                  </a>
                </div>
              </div>

              {/* Working Hours */}
              <div className="rounded-xl border border-[#C5A15B]/25 bg-gradient-to-br from-white/[0.09] to-white/[0.025] p-3.5 shadow-[0_5px_20px_rgba(0,0,0,0.15)] backdrop-blur-md">
                <span className="mb-1 block text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#E6C984]">
                  Campus Working Hours
                </span>

                <span className="text-[11px] leading-relaxed text-white">
                  {collegeData?.contact?.workingHours || ""}
                </span>
              </div>

              {/* Direction Button */}
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-lg border border-[#C5A15B]/35 bg-[#C5A15B]/10 px-3.5 py-2.5 text-xs font-bold text-[#E6C984] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E6C984] hover:bg-[#C5A15B]/20 hover:shadow-[0_5px_18px_rgba(197,161,91,0.15)]"
              >
                View Interactive Google Maps
                <ExternalLink className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ==========================================
          COPYRIGHT & LEGAL BAR
      ========================================== */}

      <div className="relative z-10 border-t border-[#C5A15B]/25 bg-[#12070C]/95 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
            {/* Copyright */}
            <div className="text-[11px] leading-relaxed text-white">
              &copy; {2009}{" "}
              <strong className="font-bold text-white">
                Baderia Global Institute of Engineering &amp; Management (GEC)
              </strong>
              . All Rights Reserved.
            </div>

            {/* Legal Links */}
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[10px] font-medium text-white md:justify-end">
              <Link
                href="/mandatory-disclosures"
                className="transition-colors hover:text-[#E6C984]"
              >
                AICTE Disclosures
              </Link>

              <span className="text-[#C5A15B]/50">•</span>

              <Link
                href="/student-support/grievance"
                className="transition-colors hover:text-[#E6C984]"
              >
                Anti-Ragging Committee
              </Link>

              <span className="text-[#C5A15B]/50">•</span>

              <Link
                href="/admissions"
                className="transition-colors hover:text-[#E6C984]"
              >
                DTE MP Counseling Info
              </Link>

              <span className="text-[#C5A15B]/50">•</span>

              <Link
                href="/contact"
                className="transition-colors hover:text-[#E6C984]"
              >
                Campus Directions
              </Link>
            </div>
          </div>
        </div>
            </div>

      {/* ==========================================
          WEBSITE DEVELOPMENT CREDIT BAR
      ========================================== */}

      <div className="relative z-10 border-t border-[#C5A15B]/20 bg-[#0D060A]/95 px-4 py-3">
        <p className="text-center text-[11px] leading-relaxed text-white sm:text-xs">
          Website Designed &amp; Developed by{" "}
          <span className="font-bold text-[#E6C984]">
            Prakhar Upman
          </span>
          <span className="mx-1.5 text-[#C5A15B]">|</span>
          Jabalpur, Madhya Pradesh
        </p>
      </div>
    </footer>
  );
}
