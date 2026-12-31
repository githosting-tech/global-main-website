"use client";

import { useState } from "react";
import axios from "axios";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  Building,
  Sparkles,
  Home,
  ChevronRight,
  ArrowRight,
  Bus,
} from "lucide-react";
import { useSiteData } from "@/components/providers/SiteDataProvider";

export default function ContactPage() {
  const { collegeData } = useSiteData();
  const phones = collegeData?.contact?.phones || [];
  const emails = collegeData?.contact?.emails || {};
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    subject: "Admission & Branch Counseling",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    setLoading(true);
    setSubmitError("");

    try {
      const response = await fetch("/api/contact/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          result.error || "Unable to submit your enquiry. Please try again.",
        );
      }

      setSubmitted(true);
    } catch (error) {
      setSubmitError(
        error.message || "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const contactDesks = [
    {
      title: "Admission & Counseling Desk",
      phone: phones[0] || "",
      altPhone: phones[1] || "",
      email: emails.admissions || "",
      hours: "9:00 AM – 5:30 PM",
    },
    {
      title: "Director / Principal Office",
      phone: "0761-4062300",
      email: emails.director || "",
      hours: "10:00 AM – 4:30 PM",
    },
    {
      title: "Training & Placement Cell",
      phone: "+91-9575300122",
      email: emails.placements || "",
      hours: "9:30 AM – 5:00 PM",
    },
    {
      title: "Registrar & Examination Office",
      phone: "0761-3077200",
      email: emails.registrar || "",
      hours: "9:00 AM – 5:00 PM",
    },
  ];

  const stats = [
    { value: "45 Acres", label: "Green Campus", Icon: Building },
    { value: "4 Desks", label: "Direct Support", Icon: Phone },
    { value: "20 Mins", label: "From Station", Icon: Bus },
  ];

  const spotlight = [
    { title: "Jabalpur Station", sub: "12 km • ~20 mins" },
    { title: "ISBT Bus Stand", sub: "8 km • ~12 mins" },
    { title: "Dumna Airport", sub: "24 km • ~35 mins" },
  ];

  return (
    <>
      <style>{`
        @keyframes floaty { 0%,100% { transform: translateY(0) rotate(var(--r,0deg)); } 50% { transform: translateY(-10px) rotate(var(--r,0deg)); } }
        @keyframes spinSlow { to { transform: rotate(360deg); } }
        @keyframes shine { from { transform: translateX(-120%) skewX(-20deg); } to { transform: translateX(300%) skewX(-20deg); } }
        @keyframes riseIn { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
        .shine-card:hover .shine-bar { animation: shine 1.2s ease; }
        .rise { animation: riseIn .8s ease both; }
        @media (prefers-reduced-motion: reduce) {
          .shine-card:hover .shine-bar, .float-card, .spin-ring, .rise { animation: none !important; }
        }
      `}</style>

      {/* ═════════════ COMPACT PREMIUM HERO ═════════════ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#2A050F] via-[#5E0A1F] to-[#A30D2D]">
        {/* Grid texture */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        {/* Glows */}
        <div className="pointer-events-none absolute -top-36 right-[-6rem] h-[420px] w-[420px] rounded-full bg-[#C5A15B]/30 blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-40 -left-24 h-[360px] w-[360px] rounded-full bg-[#E6C677]/15 blur-[110px]" />
        {/* Gold hairline */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E6C677] to-transparent" />

        <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-8 sm:px-6 lg:px-8 lg:pt-10">
          {/* Breadcrumbs */}
          <nav className="rise mb-6 flex items-center gap-2 text-xs text-white/70">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 transition hover:text-white"
            >
              <Home className="h-3.5 w-3.5" /> Home
            </Link>
            <ChevronRight className="h-3 w-3 text-white/40" />
            <span className="font-semibold text-[#E6C677]">Contact Us</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* LEFT: content */}
            <div className="space-y-5 lg:col-span-7">
              <span className="rise inline-flex items-center gap-2 rounded-full border border-[#E6C677]/40 bg-[#E6C677]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#E6C677] backdrop-blur">
                <Sparkles className="h-3.5 w-3.5" />
                Get in Touch
              </span>

              <h1
                className="rise font-serif text-3xl font-extrabold leading-[1.12] text-white sm:text-4xl lg:text-5xl"
                style={{ animationDelay: "0.1s" }}
              >
                Contact Campus &{" "}
                <span className="bg-gradient-to-r from-[#F7E3A8] via-[#E6C677] to-[#C5A15B] bg-clip-text italic text-transparent">
                  Directions
                </span>
              </h1>

              <p
                className="rise max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base"
                style={{ animationDelay: "0.2s" }}
              >
                Visit our 45-acre green campus along Patan Bypass, Jabalpur, or
                connect with our admission officers and administrative desks.
              </p>

              <div
                className="rise flex flex-wrap items-center gap-4 pt-1"
                style={{ animationDelay: "0.3s" }}
              >
                <a
                  href="#contact-form"
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F7E3A8] to-[#C5A15B] px-6 py-3 text-sm font-extrabold text-[#2A050F] shadow-xl shadow-black/30 transition-all hover:-translate-y-0.5 hover:shadow-2xl"
                >
                  Schedule Campus Visit
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href="#campus-map"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition-all hover:bg-white/20"
                >
                  View Location Map
                </a>
              </div>

              {/* Stats */}
              <div
                className="rise grid max-w-lg grid-cols-1 min-[380px]:grid-cols-3 gap-3 pt-2"
                style={{ animationDelay: "0.4s" }}
              >
                {stats.map(({ value, label, Icon }) => (
                  <div
                    key={label}
                    className="rounded-2xl border border-white/15 bg-white/10 p-3.5 backdrop-blur-md"
                  >
                    <Icon className="mb-1.5 h-4 w-4 text-[#E6C677]" />
                    <div className="font-serif text-xl font-black text-white sm:text-2xl">
                      {value}
                    </div>
                    <div className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-white/65">
                      {label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT: compact visual composition */}
            <div className="relative hidden h-[330px] lg:col-span-5 lg:block">
              <div
                className="spin-ring absolute left-1/2 top-1/2 h-[290px] w-[290px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#E6C677]/40"
                style={{ animation: "spinSlow 40s linear infinite" }}
              />
              <div className="absolute left-1/2 top-1/2 h-[200px] w-[200px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#E6C677]/20" />
              <div className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E6C677]/25 blur-3xl" />

              {/* Center emblem */}
              <div className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-3xl border border-[#E6C677]/50 bg-gradient-to-br from-[#F7E3A8] to-[#C5A15B] text-[#2A050F] shadow-2xl shadow-black/40">
                <MapPin className="h-9 w-9" />
              </div>

              {/* Floating transit cards */}
              {spotlight[0] && (
                <div
                  className="float-card absolute left-0 top-4 w-52 rounded-2xl border border-white/20 bg-white/15 p-3.5 shadow-2xl backdrop-blur-xl"
                  style={{
                    "--r": "-4deg",
                    animation: "floaty 6s ease-in-out infinite",
                  }}
                >
                  <div className="truncate text-xs font-bold text-white">
                    {spotlight[0].title}
                  </div>
                  <div className="truncate text-[11px] font-semibold text-[#E6C677]">
                    {spotlight[0].sub}
                  </div>
                </div>
              )}
              {spotlight[1] && (
                <div
                  className="float-card absolute right-0 top-24 w-52 rounded-2xl border border-white/20 bg-white/15 p-3.5 shadow-2xl backdrop-blur-xl"
                  style={{
                    "--r": "3deg",
                    animation: "floaty 7s ease-in-out 1s infinite",
                  }}
                >
                  <div className="truncate text-xs font-bold text-white">
                    {spotlight[1].title}
                  </div>
                  <div className="truncate text-[11px] font-semibold text-[#E6C677]">
                    {spotlight[1].sub}
                  </div>
                </div>
              )}
              {spotlight[2] && (
                <div
                  className="float-card absolute bottom-2 left-8 w-52 rounded-2xl border border-white/20 bg-white/15 p-3.5 shadow-2xl backdrop-blur-xl"
                  style={{
                    "--r": "-2deg",
                    animation: "floaty 5.5s ease-in-out 0.5s infinite",
                  }}
                >
                  <div className="truncate text-xs font-bold text-white">
                    {spotlight[2].title}
                  </div>
                  <div className="truncate text-[11px] font-semibold text-[#E6C677]">
                    {spotlight[2].sub}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom gold edge */}
        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-transparent via-[#E6C677] to-transparent" />
      </section>

      {/* ═════════════ MAIN CONTACT CONTENT ═════════════ */}
      <section className="relative overflow-hidden border-b border-[#C5A15B]/20 bg-[#FFFCF7] py-20">
        <div className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-[#C5A15B]/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-[-8rem] h-[380px] w-[380px] rounded-full bg-[#A30D2D]/5 blur-3xl" />

        <div className="relative mx-auto max-w-7xl space-y-20 px-4 sm:px-6 lg:px-8">
          {/* 4 Contact Desks Grid */}
          <div className="space-y-8">
            <div className="mx-auto max-w-2xl space-y-3 text-center">
              <div className="flex items-center justify-center gap-3">
                <span className="h-px w-10 bg-[#C5A15B]" />
                <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#B08A3E]">
                  Direct Helplines
                </span>
                <span className="h-px w-10 bg-[#C5A15B]" />
              </div>
              <h2 className="font-serif text-3xl font-semibold leading-tight text-[#12395B] sm:text-4xl">
                Official Administrative{" "}
                <span className="italic text-[#B08A3E]">Contact Desks</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {contactDesks.map((d, idx) => (
                <div
                  key={idx}
                  className="shine-card group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#C5A15B]/30 bg-white p-6 shadow-[0_12px_40px_-20px_rgba(0,0,0,0.2)] transition-all duration-500 hover:-translate-y-2 hover:border-[#A30D2D]/40 hover:shadow-[0_30px_60px_-25px_rgba(163,13,45,0.4)]"
                >
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#C5A15B] to-transparent opacity-60 transition-opacity group-hover:opacity-100" />
                  <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#C5A15B]/10 transition-transform duration-500 group-hover:scale-150" />
                  <div className="shine-bar pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/60 to-transparent" />

                  <div className="relative space-y-3">
                    <span className="inline-block rounded-full bg-[#F9EDEF] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#A30D2D]">
                      Official Desk
                    </span>
                    <h3 className="font-serif text-base font-bold leading-snug text-[#12395B] transition-colors group-hover:text-[#A30D2D]">
                      {d.title}
                    </h3>
                  </div>

                  <div className="relative mt-5 space-y-2 border-t border-dashed border-[#C5A15B]/40 pt-4 text-xs text-[#6B665F]">
                    <div className="flex items-center gap-2 font-bold text-[#A30D2D]">
                      <Phone className="h-3.5 w-3.5 shrink-0" />
                      <a href={`tel:${d.phone}`} className="hover:underline">
                        {d.phone}
                      </a>
                    </div>
                    {d.altPhone && (
                      <div className="pl-5 text-[11px] text-[#77727A]">
                        Alt: {d.altPhone}
                      </div>
                    )}
                    <div className="flex items-center gap-2 pt-0.5 text-[#12395B]">
                      <Mail className="h-3.5 w-3.5 shrink-0 text-[#B08A3E]" />
                      <a
                        href={`mailto:${d.email}`}
                        className="truncate font-semibold hover:text-[#A30D2D] hover:underline"
                      >
                        {d.email}
                      </a>
                    </div>
                    <div className="flex items-center gap-2 pt-0.5 text-[11px] text-[#77727A]">
                      <Clock className="h-3.5 w-3.5 shrink-0 text-[#B08A3E]" />
                      <span>{d.hours}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form & Map Split Grid */}
          <div
            id="contact-form"
            className="grid scroll-mt-6 grid-cols-1 items-start gap-10 lg:grid-cols-12"
          >
            {/* Form Column (Span 6) */}
            <div className="relative overflow-hidden rounded-[2rem] border border-[#C5A15B]/30 bg-white p-7 shadow-[0_18px_45px_-20px_rgba(18,57,91,0.2)] sm:p-9 lg:col-span-6">
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#C5A15B] to-transparent" />

              <div className="mb-6 space-y-1.5">
                <div className="flex items-center gap-2.5">
                  <span className="h-px w-6 bg-[#C5A15B]" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#B08A3E]">
                    Online Messaging
                  </span>
                </div>
                <h3 className="font-serif text-2xl font-bold text-[#12395B]">
                  Schedule a Campus Visit / Send Enquiry
                </h3>
                <p className="text-xs text-[#6B665F]">
                  Fill in your details below and our public relations office
                  will assist you promptly.
                </p>
              </div>

              {submitted ? (
                <div className="space-y-4 rounded-2xl border-2 border-green-500/30 bg-[#FFFCF7] p-8 text-center shadow-sm">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-green-600">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h4 className="font-serif text-lg font-bold text-[#12395B]">
                    Message Sent Successfully
                  </h4>
                  <p className="text-xs leading-relaxed text-[#6B665F] sm:text-sm">
                    Thank you,{" "}
                    <strong className="text-[#12395B]">{formData.name}</strong>.
                    Your message regarding{" "}
                    <strong className="text-[#A30D2D]">
                      {formData.subject}
                    </strong>{" "}
                    has been transmitted. We will respond to{" "}
                    <strong className="text-[#12395B]">
                      {formData.email || formData.phone}
                    </strong>{" "}
                    shortly.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setSubmitError("");
                      setFormData({
                        name: "",
                        phone: "",
                        email: "",
                        subject: "Admission & Branch Counseling",
                        message: "",
                      });
                    }}
                    className="mx-auto block pt-2 text-xs font-bold text-[#A30D2D] hover:underline"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                  {submitError && (
                    <div
                      role="alert"
                      className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700"
                    >
                      {submitError}
                    </div>
                  )}

                  <div>
                    <label className="mb-1.5 block font-bold text-[#12395B]">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="Your name"
                      className="w-full rounded-xl border border-[#C5A15B]/40 bg-[#FFFCF7] px-3.5 py-2.5 text-xs text-[#12395B] transition-colors focus:border-[#A30D2D] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block font-bold text-[#12395B]">
                        Mobile Phone <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        placeholder="+91 98765 43210"
                        className="w-full rounded-xl border border-[#C5A15B]/40 bg-[#FFFCF7] px-3.5 py-2.5 text-xs text-[#12395B] transition-colors focus:border-[#A30D2D] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block font-bold text-[#12395B]">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="name@example.com"
                        className="w-full rounded-xl border border-[#C5A15B]/40 bg-[#FFFCF7] px-3.5 py-2.5 text-xs text-[#12395B] transition-colors focus:border-[#A30D2D] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block font-bold text-[#12395B]">
                      Subject / Purpose of Visit
                    </label>
                    <select
                      value={formData.subject}
                      onChange={(e) =>
                        setFormData({ ...formData, subject: e.target.value })
                      }
                      className="w-full rounded-xl border border-[#C5A15B]/40 bg-[#FFFCF7] px-3.5 py-2.5 text-xs text-[#12395B] transition-colors focus:border-[#A30D2D] focus:bg-white focus:outline-none"
                    >
                      <option>Admission & Branch Counseling</option>
                      <option>Campus Visit & Infrastructure Tour</option>
                      <option>Recruiter / Corporate Placement Tie-up</option>
                      <option>Education Loan & Fee Inquiry</option>
                      <option>Alumni & Other Matters</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block font-bold text-[#12395B]">
                      Message / Remarks <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="Please mention preferred date of visit or specific queries..."
                      className="w-full rounded-xl border border-[#C5A15B]/40 bg-[#FFFCF7] px-3.5 py-2.5 text-xs text-[#12395B] transition-colors focus:border-[#A30D2D] focus:bg-white focus:outline-none"
                    />
                  </div>

                  {submitError && (
                    <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-[11px] font-semibold text-red-700">
                      {submitError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#2A050F] via-[#5E0A1F] to-[#A30D2D] px-6 py-3.5 text-xs font-extrabold uppercase tracking-wider text-white shadow-lg shadow-[#A30D2D]/25 transition-all hover:-translate-y-0.5 hover:shadow-xl disabled:opacity-60"
                  >
                    <Send className="h-3.5 w-3.5 text-[#E6C677]" />
                    <span>
                      {loading
                        ? "Transmitting Message..."
                        : "Send Message to Campus Office"}
                    </span>
                  </button>
                </form>
              )}
            </div>

            {/* Right Column: Address, Map, and Transit Routes (Span 6) */}
            <div
              id="campus-map"
              className="scroll-mt-6 space-y-6 lg:col-span-6"
            >
              <div className="shine-card group relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#E6C677] via-[#C5A15B]/30 to-[#E6C677] p-[1.5px] shadow-[0_18px_45px_-20px_rgba(18,57,91,0.2)]">
                <div className="relative space-y-5 overflow-hidden rounded-[calc(2rem-1.5px)] bg-gradient-to-br from-white via-[#FFFCF7] to-[#F7F0E0] p-6 sm:p-7">
                  <div className="shine-bar pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/70 to-transparent" />

                  <div className="relative flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#A30D2D] to-[#5E0A1F] text-white shadow-md">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div className="space-y-1 text-xs">
                      <h4 className="font-serif text-lg font-bold text-[#12395B]">
                        Campus Physical Address
                      </h4>
                      <p className="leading-relaxed text-[#6B665F]">
                        <strong className="text-[#12395B]">
                          Baderia Global Institute of Engineering and Management
                        </strong>
                        <br />
                        Global Square, Patan Bypass, Raigwan, Jabalpur, Madhya
                        Pradesh – 482002, India
                      </p>
                    </div>
                  </div>

                  {/* Transit Proximity */}
                  <div className="relative grid grid-cols-1 gap-3 border-t border-dashed border-[#C5A15B]/40 pt-4 text-[11px] text-[#6B665F] sm:grid-cols-3">
                    <div className="rounded-xl border border-[#C5A15B]/30 bg-white p-3 shadow-sm">
                      <strong className="block text-[#12395B]">
                        Jabalpur Station:
                      </strong>
                      <span className="font-semibold text-[#A30D2D]">
                        12 km (approx 20 mins)
                      </span>
                    </div>
                    <div className="rounded-xl border border-[#C5A15B]/30 bg-white p-3 shadow-sm">
                      <strong className="block text-[#12395B]">
                        ISBT Bus Stand:
                      </strong>
                      <span className="font-semibold text-[#A30D2D]">
                        8 km (approx 12 mins)
                      </span>
                    </div>
                    <div className="rounded-xl border border-[#C5A15B]/30 bg-white p-3 shadow-sm">
                      <strong className="block text-[#12395B]">
                        Dumna Airport:
                      </strong>
                      <span className="font-semibold text-[#A30D2D]">
                        24 km (approx 35 mins)
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Responsive Google Maps Embed */}
              <div className="relative h-80 w-full overflow-hidden rounded-[2rem] border-2 border-[#C5A15B]/40 shadow-[0_18px_45px_-20px_rgba(18,57,91,0.25)]">
                <iframe
                  title="Baderia Global Engineering College Patan Bypass Jabalpur Map"
                  src="https://maps.google.com/maps?q=Global+Engineering+College+Jabalpur+Patan+Bypass&t=&z=14&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
