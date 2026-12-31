"use client";

import { useState, useEffect, useRef } from "react";
import axios from "axios";
import Link from "next/link";
import { 
  MapPin, Phone, Mail, Clock, Send, 
  CheckCircle2, Sparkles, AlertCircle, Building 
} from "lucide-react";
import { useSiteData } from "@/components/providers/SiteDataProvider";

/* Scroll-reveal wrapper (fade + slide up when entering viewport) */
function Reveal({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export default function ContactMapSection({ collegeData: propCollegeData }) {
  const { collegeData: ctxCollegeData } = useSiteData();
  const collegeData = propCollegeData || ctxCollegeData;
  const phones = collegeData?.contact?.phones || [];
  const emails = collegeData?.contact?.emails || {};
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    course: "B.Tech Computer Science & Engineering",
    city: "",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSubmitError("");
    try {
      const res = await axios.post("/api/enquiries", {
        name: formData.fullName,
        phone: formData.phone,
        email: formData.email,
        subject: formData.course || "Admission Enquiry",
        city: formData.city,
        message: formData.message,
      });
      if (!res?.data?.success) {
        throw new Error(res?.data?.message || "Unable to submit enquiry.");
      }
      setSubmitted(true);
    } catch (err) {
      setSubmitError(
        err?.response?.data?.message ||
          err?.message ||
          "Unable to submit enquiry right now. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full px-4 py-3 rounded-xl border border-[#E6D9C3] bg-white/90 text-xs text-[#242126] placeholder:text-gray-400 shadow-sm transition-all duration-300 hover:border-[#C5A15B]/70 focus:outline-none focus:border-[#A30D2D] focus:ring-2 focus:ring-[#A30D2D]/20 focus:bg-white focus:shadow-[0_8px_24px_-10px_rgba(163,13,45,0.35)]";

  return (
    <section
      className="relative py-20 lg:py-28 bg-gradient-to-br from-[#FFFFFF] via-[#FCF8F3] to-[#F8ECEE] overflow-hidden"
      id="contact-section"
    >
      {/* Custom animations */}
      <style>{`
        @keyframes floatSlow { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-20px) } }
        @keyframes shimmer { 0% { transform: translateX(-150%) skewX(-20deg) } 100% { transform: translateX(300%) skewX(-20deg) } }
        @keyframes gradientMove { 0% { background-position: 0% 50% } 50% { background-position: 100% 50% } 100% { background-position: 0% 50% } }
        @keyframes pulseRing { 0% { box-shadow: 0 0 0 0 rgba(197,161,91,.6) } 70% { box-shadow: 0 0 0 16px rgba(197,161,91,0) } 100% { box-shadow: 0 0 0 0 rgba(197,161,91,0) } }
        @keyframes spinSlow { to { transform: rotate(360deg) } }
        @keyframes iconFloat { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-4px) } }
        @keyframes popIn { 0% { opacity: 0; transform: scale(.9) translateY(10px) } 100% { opacity: 1; transform: scale(1) translateY(0) } }
        @keyframes spinLoader { to { transform: rotate(360deg) } }
        .animate-float-slow { animation: floatSlow 9s ease-in-out infinite; }
        .animate-float-slower { animation: floatSlow 14s ease-in-out infinite reverse; }
        .animate-gradient-text { background-size: 200% 200%; animation: gradientMove 6s ease infinite; }
        .animate-gradient-border { background-size: 250% 250%; animation: gradientMove 5s ease infinite; }
        .animate-spin-slow { animation: spinSlow 18s linear infinite; }
        .animate-pulse-ring { animation: pulseRing 2.6s ease-out infinite; }
        .animate-icon-float { animation: iconFloat 3.4s ease-in-out infinite; }
        .animate-pop-in { animation: popIn .6s cubic-bezier(.22,.8,.26,1) both; }
        .animate-loader { animation: spinLoader .8s linear infinite; }
        .btn-shine::after {
          content: ""; position: absolute; top: 0; left: 0; width: 40%; height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,.5), transparent);
          transform: translateX(-120%) skewX(-20deg);
        }
        .btn-shine:hover::after { animation: shimmer 0.9s ease; }
        .card-shine::before {
          content: ""; position: absolute; top: 0; left: 0; width: 35%; height: 100%; z-index: 5; pointer-events: none;
          background: linear-gradient(90deg, transparent, rgba(197,161,91,.25), transparent);
          transform: translateX(-160%) skewX(-20deg);
        }
        .card-shine:hover::before { animation: shimmer 1.3s ease; }
      `}</style>

      {/* Decorative background layers */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 -left-32 w-[32rem] h-[32rem] rounded-full bg-[#A30D2D]/10 blur-3xl animate-float-slow" />
        <div className="absolute top-1/2 -right-40 w-[34rem] h-[34rem] rounded-full bg-[#C5A15B]/20 blur-3xl animate-float-slower" />
        <div className="absolute -bottom-40 left-1/3 w-[28rem] h-[28rem] rounded-full bg-[#720D27]/10 blur-3xl animate-float-slow" />
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage: "radial-gradient(rgba(114,13,39,0.12) 1px, transparent 1px)",
            backgroundSize: "26px 26px",
            maskImage: "radial-gradient(ellipse at center, black 30%, transparent 80%)",
            WebkitMaskImage: "radial-gradient(ellipse at center, black 30%, transparent 80%)",
          }}
        />
      </div>

      {/* Top gold accent line */}
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#C5A15B] to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <Reveal>
          <div className="text-center max-w-3xl mx-auto mb-14 lg:mb-16">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#F9EDEF] to-[#FBF3E3] text-[#A30D2D] text-xs font-bold uppercase tracking-[0.18em] px-4 py-1.5 rounded-full border border-[#C5A15B]/40 shadow-sm mb-5">
              <Sparkles className="w-3.5 h-3.5 text-[#C5A15B]" />
              Connect &amp; Visit Campus
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#242126] font-serif tracking-tight leading-[1.15]">
              <span className="animate-gradient-text bg-gradient-to-r from-[#720D27] via-[#A30D2D] to-[#C5A15B] bg-clip-text text-transparent">
                Campus Location &amp; Admission Enquiry
              </span>
            </h2>
            <div className="flex items-center justify-center gap-3 pt-5">
              <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#C5A15B]" />
              <span className="h-2.5 w-2.5 rotate-45 border border-[#C5A15B] bg-[#A30D2D] animate-spin-slow" />
              <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#C5A15B]" />
            </div>
            <p className="mt-5 text-sm sm:text-base text-[#77727A] leading-relaxed">
              Have questions regarding DTE online counseling, seat availability, or campus visits? Our admission counselors are at your service.
            </p>
          </div>
        </Reveal>

        {/* 2-Column Layout: Left Form, Right Contact & Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Interactive Enquiry Form (Span 6) */}
          <Reveal delay={100} className="lg:col-span-6">
            <div className="group rounded-[32px] p-[2px] bg-gradient-to-br from-[#C5A15B] via-[#A30D2D] to-[#C5A15B] animate-gradient-border shadow-[0_40px_80px_-30px_rgba(163,13,45,0.45)]">
              <div className="relative overflow-hidden rounded-[30px] bg-gradient-to-br from-white via-[#FFFEFC] to-[#FBF2E4] p-6 sm:p-9 space-y-6">
                
                {/* Decorative glows */}
                <div className="pointer-events-none absolute -top-16 -right-16 h-52 w-52 rounded-full bg-[#C5A15B]/25 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-20 -left-16 h-52 w-52 rounded-full bg-[#A30D2D]/10 blur-3xl" />
                <Send className="pointer-events-none absolute right-6 top-6 h-24 w-24 text-[#A30D2D]/[0.05] -rotate-12" />
                <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-[#A30D2D] via-[#C5A15B] to-[#720D27]" />

                <div className="relative flex items-start gap-4">
                  <div className="animate-icon-float flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#C5A15B]/60 bg-gradient-to-br from-[#A30D2D] to-[#65091D] shadow-[0_4px_0_#3a0610,0_12px_22px_rgba(163,13,45,0.35)]">
                    <Send className="h-6 w-6 text-[#F8D990]" />
                  </div>
                  <div>
                    <span className="inline-block text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#A30D2D] bg-gradient-to-r from-[#F9EDEF] to-[#FBF3E3] px-3 py-1 rounded-full border border-[#C5A15B]/40">
                      Quick Response Desk
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-black text-[#242126] mt-2">
                      Send an Admission Enquiry
                    </h3>
                    <div className="mt-2 flex items-center gap-1.5">
                      <span className="h-[3px] w-12 rounded-full bg-gradient-to-r from-[#A30D2D] to-[#C5A15B]" />
                      <span className="h-[3px] w-2 rounded-full bg-[#C5A15B]/70" />
                    </div>
                    <p className="text-xs sm:text-[13px] text-[#77727A] mt-3 leading-relaxed">
                      Fill out the form below. Our counseling officers will contact you within 24 working hours.
                    </p>
                  </div>
                </div>

                {submitted ? (
                  <div className="animate-pop-in relative p-7 bg-white rounded-2xl border-2 border-green-500/30 text-center space-y-3 shadow-[0_20px_40px_-20px_rgba(22,163,74,0.35)]">
                    <div className="animate-pulse-ring w-14 h-14 rounded-full bg-green-100 text-green-600 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <h4 className="text-base font-bold text-gray-900">
                      Enquiry Submitted Successfully!
                    </h4>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      Thank you, <strong>{formData.fullName}</strong>. Your enquiry for <strong>{formData.course}</strong> has been registered. An admission counselor will contact you shortly on <strong>{formData.phone}</strong>.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({
                          fullName: "",
                          phone: "",
                          email: "",
                          course: "B.Tech Computer Science & Engineering",
                          city: "",
                          message: ""
                        });
                      }}
                      className="text-xs font-bold text-[#A30D2D] hover:underline pt-2 block mx-auto"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="relative space-y-4 text-xs">
                    <div>
                      <label className="block font-bold text-[#242126] mb-1.5">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder="Enter candidate's full name"
                        className={inputClass}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block font-bold text-[#242126] mb-1.5">
                          Mobile Number <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+91 98765 43210"
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label className="block font-bold text-[#242126] mb-1.5">
                          Email Address
                        </label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="name@example.com"
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block font-bold text-[#242126] mb-1.5">
                          Programme of Interest <span className="text-red-500">*</span>
                        </label>
                        <select
                          value={formData.course}
                          onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                          className={inputClass}
                        >
                          <option>B.Tech Computer Science &amp; Engineering</option>
                          <option>B.Tech CSE (AI &amp; Machine Learning)</option>
                          <option>B.Tech CSE (IoT &amp; Cyber Security including Blockchain)</option>
                          <option>B.Tech CSE (Data Science)</option>
                          <option>B.Tech Civil Engineering</option>
                          <option>B.Tech Mechanical Engineering</option>
                          <option>B.Tech Electronics &amp; Communication Engineering</option>

                          <option>MBA (Dual Specialization: Mkt, Fin, HR)</option>
                          <option>MBA (Hospital Administration)</option>

                          <option>M.Tech Computer Science &amp; Engineering</option>
                          <option>M.Tech Structural Engineering</option>
                          <option>M.Tech Embedded Systems</option>
                          <option>M.Tech Data Sciences</option>

                          <option>Polytechnic Diploma in Computer Science</option>
                          <option>Polytechnic Diploma in Mechanical Engineering</option>
                        </select>
                      </div>

                      <div>
                        <label className="block font-bold text-[#242126] mb-1.5">
                          City / Domicile State
                        </label>
                        <input
                          type="text"
                          value={formData.city}
                          onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                          placeholder="e.g. Jabalpur, MP"
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-bold text-[#242126] mb-1.5">
                        Your Query or Counseling Requirement
                      </label>
                      <textarea
                        rows={3}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Ask about cutoff, fee schedule, bus routes, or hostel facilities..."
                        className={inputClass}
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
                      className="btn-shine group/btn relative overflow-hidden w-full bg-gradient-to-r from-[#A30D2D] via-[#8C0B26] to-[#720D27] text-white font-bold py-4 px-4 rounded-xl shadow-lg shadow-[#A30D2D]/30 ring-1 ring-[#C5A15B]/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#A30D2D]/40 disabled:opacity-80 disabled:hover:translate-y-0 flex items-center justify-center gap-2 text-xs"
                    >
                      {loading ? (
                        <span className="animate-loader relative z-10 h-3.5 w-3.5 rounded-full border-2 border-white/40 border-t-white" />
                      ) : (
                        <Send className="relative z-10 w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-0.5" />
                      )}
                      <span className="relative z-10">{loading ? "Registering Enquiry..." : "Submit Admission Enquiry"}</span>
                    </button>

                    <p className="text-[11px] text-gray-500 text-center pt-1">
                      Your contact information is confidential and utilized strictly for academic admissions counseling.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </Reveal>

          {/* Right Column: Contact Cards & Google Maps Embed (Span 6) */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* 3 Quick Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              
              <Reveal delay={150} className="h-full">
                <div className="group h-full rounded-[24px] p-[1.5px] bg-gradient-to-br from-[#C5A15B]/60 via-[#EBDDDF] to-[#C5A15B]/40 shadow-[0_14px_35px_-16px_rgba(50,25,25,0.3)] transition-all duration-500 hover:-translate-y-3 hover:from-[#C5A15B] hover:via-[#A30D2D] hover:to-[#C5A15B] hover:shadow-[0_35px_70px_-22px_rgba(163,13,45,0.5)]">
                  <div className="card-shine relative h-full overflow-hidden rounded-[22px] bg-gradient-to-br from-white via-[#FFFEFC] to-[#FBF2E4] p-5 space-y-3">
                    <div className="absolute top-0 left-0 h-1 w-0 bg-gradient-to-r from-[#A30D2D] via-[#C5A15B] to-[#720D27] transition-all duration-700 group-hover:w-full" />
                    <div className="pointer-events-none absolute -top-10 -right-10 h-32 w-32 rounded-full bg-[#C5A15B]/15 blur-3xl transition-all duration-700 group-hover:scale-150 group-hover:bg-[#C5A15B]/30" />
                    <Phone className="pointer-events-none absolute -bottom-3 -right-3 h-24 w-24 text-[#A30D2D]/[0.05] transition-all duration-700 group-hover:rotate-12 group-hover:scale-125 group-hover:text-[#C5A15B]/[0.15]" />

                    <div className="relative w-11 h-11 rounded-xl border border-[#C5A15B]/60 bg-gradient-to-br from-[#A30D2D] to-[#65091D] shadow-[0_4px_0_#3a0610,0_10px_18px_rgba(163,13,45,0.3)] flex items-center justify-center transition-all duration-500 group-hover:-translate-y-1 group-hover:-rotate-6 group-hover:scale-105">
                      <Phone className="w-5 h-5 text-[#F8D990]" />
                    </div>
                    <h4 className="relative text-xs font-extrabold text-[#242126] uppercase tracking-wide group-hover:text-[#A30D2D] transition-colors duration-300">
                      Direct Phone Helplines
                    </h4>
                    <div className="relative h-[3px] w-8 rounded-full bg-gradient-to-r from-[#A30D2D] to-[#C5A15B] transition-all duration-500 group-hover:w-16" />
                    <div className="relative text-xs text-gray-700 space-y-0.5">
                      <a href={phones[0] ? `tel:${phones[0]}` : "#"} className="block font-bold text-[#A30D2D] hover:underline">
                        {phones[0] || ""}
                      </a>
                      <a href={phones[1] ? `tel:${phones[1]}` : "#"} className="block hover:underline">
                        {phones[1] || ""}
                      </a>
                      <span className="text-[11px] text-gray-500 block">Landline: 0761-4062300</span>
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={250} className="h-full">
                <div className="group h-full rounded-[24px] p-[1.5px] bg-gradient-to-br from-[#C5A15B]/60 via-[#EBDDDF] to-[#C5A15B]/40 shadow-[0_14px_35px_-16px_rgba(50,25,25,0.3)] transition-all duration-500 hover:-translate-y-3 hover:from-[#C5A15B] hover:via-[#A30D2D] hover:to-[#C5A15B] hover:shadow-[0_35px_70px_-22px_rgba(163,13,45,0.5)]">
                  <div className="card-shine relative h-full overflow-hidden rounded-[22px] bg-gradient-to-br from-white via-[#FFFEFC] to-[#FBF2E4] p-5 space-y-3">
                    <div className="absolute top-0 left-0 h-1 w-0 bg-gradient-to-r from-[#A30D2D] via-[#C5A15B] to-[#720D27] transition-all duration-700 group-hover:w-full" />
                    <div className="pointer-events-none absolute -top-10 -right-10 h-32 w-32 rounded-full bg-[#C5A15B]/15 blur-3xl transition-all duration-700 group-hover:scale-150 group-hover:bg-[#C5A15B]/30" />
                    <Mail className="pointer-events-none absolute -bottom-3 -right-3 h-24 w-24 text-[#A30D2D]/[0.05] transition-all duration-700 group-hover:rotate-12 group-hover:scale-125 group-hover:text-[#C5A15B]/[0.15]" />

                    <div className="relative w-11 h-11 rounded-xl border border-[#C5A15B]/60 bg-gradient-to-br from-[#A30D2D] to-[#65091D] shadow-[0_4px_0_#3a0610,0_10px_18px_rgba(163,13,45,0.3)] flex items-center justify-center transition-all duration-500 group-hover:-translate-y-1 group-hover:-rotate-6 group-hover:scale-105">
                      <Mail className="w-5 h-5 text-[#F8D990]" />
                    </div>
                    <h4 className="relative text-xs font-extrabold text-[#242126] uppercase tracking-wide group-hover:text-[#A30D2D] transition-colors duration-300">
                      Official Email Desks
                    </h4>
                    <div className="relative h-[3px] w-8 rounded-full bg-gradient-to-r from-[#A30D2D] to-[#C5A15B] transition-all duration-500 group-hover:w-16" />
                    <div className="relative text-xs text-gray-700 space-y-0.5">
                      <a href={emails.admissions ? `mailto:${emails.admissions}` : "#"} className="block font-bold text-[#A30D2D] hover:underline break-all">
                        {emails.admissions || ""}
                      </a>
                      <a href={emails.general ? `mailto:${emails.general}` : "#"} className="block text-gray-600 hover:underline break-all">
                        {emails.general || ""}
                      </a>
                      <span className="text-[11px] text-gray-500 block break-all">Placements: {emails.placements || ""}</span>
                    </div>
                  </div>
                </div>
              </Reveal>

            </div>

            {/* Campus Address Box */}
            <Reveal delay={350}>
              <div className="group rounded-[24px] p-[1.5px] bg-gradient-to-br from-[#C5A15B]/60 via-[#EBDDDF] to-[#C5A15B]/40 shadow-[0_14px_35px_-16px_rgba(50,25,25,0.3)] transition-all duration-500 hover:-translate-y-2 hover:from-[#C5A15B] hover:via-[#A30D2D] hover:to-[#C5A15B] hover:shadow-[0_35px_70px_-22px_rgba(163,13,45,0.5)]">
                <div className="card-shine relative overflow-hidden rounded-[22px] bg-gradient-to-br from-white via-[#FFFEFC] to-[#FBF2E4] p-5 sm:p-6 flex items-start gap-4">
                  <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-[#A30D2D] via-[#C5A15B] to-[#720D27]" />
                  <div className="pointer-events-none absolute -top-12 -right-12 h-40 w-40 rounded-full bg-[#C5A15B]/15 blur-3xl transition-all duration-700 group-hover:scale-150 group-hover:bg-[#C5A15B]/30" />
                  <Building className="pointer-events-none absolute -bottom-4 -right-3 h-28 w-28 text-[#A30D2D]/[0.05] transition-all duration-700 group-hover:rotate-6 group-hover:scale-110 group-hover:text-[#C5A15B]/[0.15]" />

                  <div className="animate-pulse-ring relative ml-1 w-12 h-12 rounded-2xl border border-[#C5A15B]/60 bg-gradient-to-br from-[#A30D2D] to-[#65091D] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-[0_4px_0_#3a0610,0_10px_18px_rgba(163,13,45,0.3)] transition-all duration-500 group-hover:-rotate-6 group-hover:scale-105">
                    <MapPin className="w-5 h-5 text-[#F8D990]" />
                  </div>
                  <div className="relative text-xs space-y-1">
                    <h4 className="font-serif font-black text-[#242126] text-base group-hover:text-[#A30D2D] transition-colors duration-300">
                      Campus Address
                    </h4>
                    <div className="flex items-center gap-1.5 pb-1">
                      <span className="h-[3px] w-10 rounded-full bg-gradient-to-r from-[#A30D2D] to-[#C5A15B]" />
                      <span className="h-[3px] w-2 rounded-full bg-[#C5A15B]/70" />
                    </div>
                    <p className="text-gray-600 leading-relaxed">
                      <strong>Baderia Global Institute of Engineering and Management (Global Engineering College)</strong><br />
                      Global Square, Patan Bypass, Raigwan, Jabalpur, Madhya Pradesh – 482002, India
                    </p>
                    <div className="inline-flex items-center gap-1.5 text-[11px] text-[#8A672E] font-bold bg-gradient-to-r from-[#FBF3E3] to-[#F4E4BD] border border-[#C5A15B]/40 px-3 py-1.5 rounded-full shadow-sm mt-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#C5A15B]" />
                      <span>{collegeData?.contact?.workingHours || ""}</span>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Responsive Google Maps Embed */}
            <Reveal delay={450}>
              <div className="group rounded-[28px] p-[2px] bg-gradient-to-br from-[#C5A15B] via-[#A30D2D] to-[#C5A15B] animate-gradient-border shadow-[0_35px_70px_-25px_rgba(163,13,45,0.5)]">
                <div className="relative rounded-[26px] overflow-hidden h-64 sm:h-72 w-full bg-white">
                  <iframe
                    title="Baderia Global Engineering College Jabalpur Map Location"
                    src="https://maps.google.com/maps?q=Global+Engineering+College+Jabalpur+Patan+Bypass&t=&z=14&ie=UTF8&iwloc=&output=embed"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full"
                  />
                  <div className="pointer-events-none absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-[#C5A15B]/50 bg-white/90 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-[#A30D2D] shadow-md backdrop-blur">
                    <MapPin className="h-3 w-3 text-[#C5A15B]" />
                    Find Us on Map
                  </div>
                </div>
              </div>
            </Reveal>

          </div>

        </div>

      </div>

      {/* Bottom gold accent line */}
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#C5A15B]/80 to-transparent" />
    </section>
  );
}