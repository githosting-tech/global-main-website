"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  CheckCircle2, ArrowRight, ShieldCheck, Target, 
  Eye, Heart, Award, Sparkles, Quote 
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
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export default function AboutSection({ collegeData: propCollegeData }) {
  const { collegeData: ctxCollegeData } = useSiteData();
  const collegeData = propCollegeData || ctxCollegeData;
  return (
    <section className="relative py-20 lg:py-28 bg-gradient-to-b from-[#FFFFFF] via-[#FAF8F8] to-[#F6EFF0] border-b border-gray-200 overflow-hidden">
      {/* Custom animations */}
      <style>{`
        @keyframes floatSlow { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-18px) } }
        @keyframes shimmer { 0% { transform: translateX(-120%) skewX(-20deg) } 100% { transform: translateX(220%) skewX(-20deg) } }
        @keyframes gradientMove { 0% { background-position: 0% 50% } 50% { background-position: 100% 50% } 100% { background-position: 0% 50% } }
        @keyframes pulseRing { 0% { box-shadow: 0 0 0 0 rgba(197,161,91,.55) } 70% { box-shadow: 0 0 0 12px rgba(197,161,91,0) } 100% { box-shadow: 0 0 0 0 rgba(197,161,91,0) } }
        .animate-float-slow { animation: floatSlow 9s ease-in-out infinite; }
        .animate-float-slower { animation: floatSlow 13s ease-in-out infinite reverse; }
        .animate-gradient-text { background-size: 200% 200%; animation: gradientMove 6s ease infinite; }
        .animate-pulse-ring { animation: pulseRing 2.4s ease-out infinite; }
        .btn-shine::after {
          content: ""; position: absolute; top: 0; left: 0; width: 40%; height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,.45), transparent);
          transform: translateX(-120%) skewX(-20deg);
        }
        .btn-shine:hover::after { animation: shimmer 0.9s ease; }
      `}</style>

      {/* Decorative background layers */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 -left-32 w-[28rem] h-[28rem] rounded-full bg-[#A30D2D]/10 blur-3xl animate-float-slow" />
        <div className="absolute top-1/3 -right-40 w-[32rem] h-[32rem] rounded-full bg-[#C5A15B]/15 blur-3xl animate-float-slower" />
        <div className="absolute -bottom-40 left-1/4 w-[26rem] h-[26rem] rounded-full bg-[#720D27]/10 blur-3xl animate-float-slow" />
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(114,13,39,0.10) 1px, transparent 1px)",
            backgroundSize: "26px 26px",
            maskImage:
              "radial-gradient(ellipse at center, black 35%, transparent 80%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at center, black 35%, transparent 80%)",
          }}
        />
      </div>

      {/* Top gold accent line */}
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#C5A15B] to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Split Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Story, History, Pillars (Span 7) */}
          <div className="lg:col-span-7 space-y-7">
            
            <Reveal>
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#F9EDEF] to-[#FBF3E3] text-[#A30D2D] text-xs font-bold uppercase tracking-[0.18em] px-4 py-1.5 rounded-full border border-[#C5A15B]/40 shadow-sm">
                  <Sparkles className="w-3.5 h-3.5 text-[#C5A15B]" />
                  About Our Institution
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#242126] font-serif tracking-tight leading-[1.15]">
                  {new Date().getFullYear() - 2009}+
                  {" Years of "}
                  <span className="animate-gradient-text bg-gradient-to-r from-[#720D27] via-[#A30D2D] to-[#C5A15B] bg-clip-text text-transparent">
                    Academic Excellence, Innovation & Integrity
                  </span>
                </h2>
                <div className="flex items-center gap-2 pt-1">
                  <span className="h-1 w-16 rounded-full bg-gradient-to-r from-[#A30D2D] to-[#C5A15B]" />
                  <span className="h-1 w-3 rounded-full bg-[#C5A15B]" />
                  <span className="h-1 w-1.5 rounded-full bg-[#C5A15B]/60" />
                </div>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="relative pl-5 border-l-2 border-[#C5A15B]/60">
                <p className="text-sm sm:text-base text-[#77727A] leading-relaxed">
                  Founded in 2009 under the visionary leadership of <strong className="text-[#242126]">Global Nature Care Sangathan&apos;s Group of Institutions (GNCSGI)</strong>, Baderia Global Institute of Engineering &amp; Management has grown into one of Madhya Pradesh&apos;s premier technical education landmarks. Situated on a serene 45-acre green campus along Patan Bypass in Jabalpur, the institute is approved by <strong className="text-[#242126]">AICTE New Delhi</strong> and affiliated to <strong className="text-[#242126]">RGPV Bhopal</strong> and <strong className="text-[#242126]">RDVV Jabalpur</strong>.
                </p>
              </div>
            </Reveal>

            <Reveal delay={200}>
              <p className="text-sm sm:text-base text-[#77727A] leading-relaxed pl-5">
                We empower aspiring engineers, managers, and diploma scholars through rigorous experiential pedagogy, state-of-the-art laboratories, high-impact research, and an exceptional placement network partnering with over 250 leading corporate multinational firms.
              </p>
            </Reveal>

            {/* Vision & Mission Split Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
              
              <Reveal delay={250}>
                <div className="group relative h-full p-5 rounded-2xl bg-white/80 backdrop-blur-md border border-gray-200/80 shadow-[0_8px_30px_-12px_rgba(163,13,45,0.18)] space-y-3 overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_24px_50px_-15px_rgba(163,13,45,0.35)] hover:border-[#A30D2D]/40">
                  <div className="absolute top-0 left-0 h-1 w-0 bg-gradient-to-r from-[#A30D2D] to-[#C5A15B] transition-all duration-500 group-hover:w-full" />
                  <div className="absolute -right-8 -top-8 w-24 h-24 rounded-full bg-[#A30D2D]/5 transition-transform duration-500 group-hover:scale-[2.2]" />
                  <div className="relative flex items-center gap-3 text-[#A30D2D] font-bold text-sm">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#F9EDEF] to-white ring-1 ring-[#A30D2D]/15 shadow-inner flex items-center justify-center transition-all duration-500 group-hover:bg-[#A30D2D] group-hover:rotate-6 group-hover:scale-110">
                      <Eye className="w-4 h-4 text-[#A30D2D] transition-colors duration-500 group-hover:text-white" />
                    </div>
                    <span className="tracking-wide">Our Vision</span>
                  </div>
                  <p className="relative text-xs text-[#77727A] leading-relaxed line-clamp-3">
                    {collegeData?.vision || ""}
                  </p>
                  <Link 
                    href="/about/vision-mission" 
                    className="relative text-xs font-bold text-[#A30D2D] inline-flex items-center gap-1 pt-1 group/link"
                  >
                    <span className="bg-gradient-to-r from-[#A30D2D] to-[#A30D2D] bg-[length:0%_1.5px] bg-left-bottom bg-no-repeat transition-all duration-300 group-hover/link:bg-[length:100%_1.5px] pb-0.5">
                      Read Full Philosophy
                    </span>
                    <ArrowRight className="w-3 h-3 transition-transform duration-300 group-hover/link:translate-x-1.5" />
                  </Link>
                </div>
              </Reveal>

              <Reveal delay={350}>
                <div className="group relative h-full p-5 rounded-2xl bg-white/80 backdrop-blur-md border border-gray-200/80 shadow-[0_8px_30px_-12px_rgba(114,13,39,0.18)] space-y-3 overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_24px_50px_-15px_rgba(114,13,39,0.35)] hover:border-[#720D27]/40">
                  <div className="absolute top-0 left-0 h-1 w-0 bg-gradient-to-r from-[#720D27] to-[#C5A15B] transition-all duration-500 group-hover:w-full" />
                  <div className="absolute -right-8 -top-8 w-24 h-24 rounded-full bg-[#C5A15B]/10 transition-transform duration-500 group-hover:scale-[2.2]" />
                  <div className="relative flex items-center gap-3 text-[#720D27] font-bold text-sm">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#F9EDEF] to-white ring-1 ring-[#720D27]/15 shadow-inner flex items-center justify-center transition-all duration-500 group-hover:bg-[#720D27] group-hover:-rotate-6 group-hover:scale-110">
                      <Target className="w-4 h-4 text-[#720D27] transition-colors duration-500 group-hover:text-white" />
                    </div>
                    <span className="tracking-wide">Our Mission</span>
                  </div>
                  <p className="relative text-xs text-[#77727A] leading-relaxed line-clamp-3">
                    {collegeData?.mission?.[0] || ""}
                  </p>
                  <Link 
                    href="/about/vision-mission" 
                    className="relative text-xs font-bold text-[#A30D2D] inline-flex items-center gap-1 pt-1 group/link"
                  >
                    <span className="bg-gradient-to-r from-[#A30D2D] to-[#A30D2D] bg-[length:0%_1.5px] bg-left-bottom bg-no-repeat transition-all duration-300 group-hover/link:bg-[length:100%_1.5px] pb-0.5">
                      Explore 4 Pillars
                    </span>
                    <ArrowRight className="w-3 h-3 transition-transform duration-300 group-hover/link:translate-x-1.5" />
                  </Link>
                </div>
              </Reveal>

            </div>

            {/* Action buttons */}
            <Reveal delay={450}>
              <div className="flex flex-wrap items-center gap-4 pt-3">
                <Link
                  href="/about"
                  className="btn-shine group relative overflow-hidden inline-flex items-center gap-2 text-xs font-bold text-white bg-gradient-to-r from-[#A30D2D] via-[#8C0B26] to-[#720D27] px-6 py-3.5 rounded-xl shadow-lg shadow-[#A30D2D]/30 ring-1 ring-[#C5A15B]/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#A30D2D]/40"
                >
                  <span className="relative z-10">Read Institutional Profile</span>
                  <ArrowRight className="relative z-10 w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
                </Link>

                <Link
                  href="/about/leadership"
                  className="group relative inline-flex items-center gap-2 text-xs font-bold text-[#242126] hover:text-white bg-white/90 backdrop-blur border border-gray-300 hover:border-transparent px-6 py-3.5 rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#242126]/20"
                >
                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-[#242126] to-[#4a4350] transition-transform duration-500 group-hover:translate-x-0" />
                  <span className="relative z-10">Leadership &amp; Governing Body</span>
                </Link>
              </div>
            </Reveal>

          </div>

          {/* Right Column: Leadership Quote Card & Trust Showcase (Span 5) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Chairman Message Card */}
            <Reveal delay={200}>
              <div className="group relative rounded-3xl p-[2px] bg-gradient-to-br from-[#C5A15B] via-[#720D27] to-[#C5A15B] shadow-[0_30px_70px_-20px_rgba(114,13,39,0.6)] transition-transform duration-500 hover:-translate-y-2 hover:rotate-[0.4deg]">
                <div className="relative bg-gradient-to-br from-[#720D27] via-[#8C0B26] to-[#A30D2D] text-white p-7 sm:p-8 rounded-[22px] overflow-hidden">
                  {/* Decorative glows & pattern */}
                  <div className="absolute -top-16 -right-16 w-52 h-52 rounded-full bg-[#C5A15B]/25 blur-3xl" />
                  <div className="absolute -bottom-20 -left-16 w-52 h-52 rounded-full bg-white/10 blur-3xl" />
                  <div
                    className="absolute inset-0 opacity-[0.07]"
                    style={{
                      backgroundImage:
                        "repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 1px, transparent 14px)",
                    }}
                  />
                  <div className="absolute top-4 right-4 text-[#C5A15B]/25 transition-transform duration-700 group-hover:rotate-12 group-hover:scale-110">
                    <Quote className="w-20 h-20" />
                  </div>

                  <div className="relative z-10 space-y-5">
                    <div className="inline-block bg-gradient-to-r from-[#C5A15B] to-[#E6C984] text-[#242126] text-[10px] font-extrabold uppercase px-3 py-1 rounded-full tracking-[0.18em] shadow-md">
                      Chairman&apos;s Perspective
                    </div>

                    <p className="text-sm sm:text-[15px] italic text-white/95 leading-relaxed font-serif first-letter:text-4xl first-letter:font-bold first-letter:text-[#E6C984] first-letter:mr-1 first-letter:float-left first-letter:leading-none">
                      &ldquo;{collegeData?.leadership?.chairman?.message || ""}&rdquo;
                    </p>

                    <div className="pt-4 border-t border-white/20 flex items-center justify-between">
                      <div>
                        <h3 className="font-extrabold text-base text-white tracking-wide">
                          {collegeData?.leadership?.chairman?.name || ""}
                        </h3>
                        <span className="text-xs text-[#DFC285] block">
                          {collegeData?.leadership?.chairman?.title || ""}
                        </span>
                      </div>
                      <div className="animate-pulse-ring w-12 h-12 rounded-full bg-gradient-to-br from-white/20 to-white/5 border border-[#C5A15B]/60 backdrop-blur flex items-center justify-center text-[#E6C984] font-bold font-serif text-lg">
                        SB
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Director Message Preview */}
            <Reveal delay={350}>
              <div className="group relative bg-white/85 backdrop-blur-md p-6 rounded-2xl border border-gray-200/90 shadow-[0_10px_40px_-15px_rgba(36,33,38,0.25)] space-y-4 overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_28px_55px_-18px_rgba(163,13,45,0.35)] hover:border-[#C5A15B]/60">
                <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-[#A30D2D] via-[#C5A15B] to-[#720D27]" />
                <div className="absolute -right-10 -bottom-10 w-32 h-32 rounded-full bg-[#F9EDEF] transition-transform duration-500 group-hover:scale-150" />

                <div className="relative flex items-center justify-between gap-3">
                  <div>
                    <h3 className="font-extrabold text-sm text-[#242126]">
                      {collegeData?.leadership?.director?.name || ""}
                    </h3>
                    <span className="text-xs text-[#A30D2D] font-semibold">
                      {collegeData?.leadership?.director?.title || ""}
                    </span>
                  </div>
                  <span className="text-[10px] font-bold text-[#8a6a2a] uppercase tracking-wider bg-gradient-to-r from-[#FBF3E3] to-[#F4E4BD] border border-[#C5A15B]/40 px-2.5 py-1 rounded-md whitespace-nowrap">
                    Director's Note
                  </span>
                </div>
                <p className="relative text-xs text-[#77727A] italic leading-relaxed">
                  &ldquo;{collegeData?.leadership?.director?.message || ""}&rdquo;
                </p>
                <Link
                  href="/about/leadership"
                  className="relative text-xs font-bold text-[#A30D2D] inline-flex items-center gap-1 group/link"
                >
                  <span className="bg-gradient-to-r from-[#A30D2D] to-[#A30D2D] bg-[length:0%_1.5px] bg-left-bottom bg-no-repeat transition-all duration-300 group-hover/link:bg-[length:100%_1.5px] pb-0.5">
                    Read Message from Director
                  </span>
                  <ArrowRight className="w-3 h-3 transition-transform duration-300 group-hover/link:translate-x-1.5" />
                </Link>
              </div>
            </Reveal>

          </div>

        </div>

      </div>

      {/* Bottom gold accent line */}
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#C5A15B]/70 to-transparent" />
    </section>
  );
}