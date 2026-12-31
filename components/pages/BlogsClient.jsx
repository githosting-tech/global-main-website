"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Calendar,
  User,
  ArrowRight,
  Search,
  BookOpen,
  ChevronRight,
  Home,
  Sparkles,
  Newspaper,
  CheckCircle2,
} from "lucide-react";
import { blogsData } from "@/lib/data/extraPagesData";

/* Decorative patterns matching the FAQ page design system */
const gridPattern = {
  backgroundImage:
    "linear-gradient(rgba(197,161,91,0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(197,161,91,0.14) 1px, transparent 1px)",
  backgroundSize: "44px 44px",
  maskImage: "radial-gradient(ellipse at 70% 40%, black 25%, transparent 75%)",
  WebkitMaskImage:
    "radial-gradient(ellipse at 70% 40%, black 25%, transparent 75%)",
};

const dotPattern = {
  backgroundImage: "radial-gradient(rgba(163,13,45,0.10) 1px, transparent 1px)",
  backgroundSize: "22px 22px",
};

const smallGrid = {
  backgroundImage:
    "linear-gradient(rgba(197,161,91,0.10) 1px, transparent 1px), linear-gradient(90deg, rgba(197,161,91,0.10) 1px, transparent 1px)",
  backgroundSize: "34px 34px",
};

const outlineText = {
  WebkitTextStroke: "1.5px rgba(231,201,135,0.30)",
  color: "transparent",
};

export default function BlogsClient({ blogs = blogsData }) {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const categories = useMemo(
    () => [
      "All",
      ...Array.from(new Set(blogs.map((b) => b.category).filter(Boolean))),
    ],
    [blogs]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return blogs.filter((b) => {
      if (category !== "All" && b.category !== category) return false;
      if (!q) return true;
      return (
        String(b.title || "").toLowerCase().includes(q) ||
        String(b.excerpt || "").toLowerCase().includes(q) ||
        String(b.category || "").toLowerCase().includes(q)
      );
    });
  }, [blogs, category, query]);

  const featured = filtered[0];
  const rest = filtered.slice(1);

  const countFor = (cat) =>
    cat === "All"
      ? blogs.length
      : blogs.filter((b) => b.category === cat).length;

  const pad = (n) => String(n).padStart(2, "0");

  const quickHighlights = [
    { label: "Total Posts", value: String(blogs.length) },
    { label: "Categories", value: String(categories.length - 1) },
    { label: "Campus Hub", value: "Global" },
  ];

  return (
    <>
      {/* Hero & page animations (respect reduced motion) */}
      <style>{`
        @keyframes heroFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-7px); }
        }
        @keyframes heroFloatReverse {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(6px); }
        }
        @keyframes heroSpin { to { transform: rotate(360deg); } }
        @keyframes heroSpinReverse { to { transform: rotate(-360deg); } }
        @keyframes heroSweep {
          0% { transform: translateX(-120%) skewX(-20deg); }
          60%, 100% { transform: translateX(320%) skewX(-20deg); }
        }
        @keyframes heroPulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(231,201,135,0.5); }
          50% { box-shadow: 0 0 0 12px rgba(231,201,135,0); }
        }
        @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes popIn { from { opacity: 0; transform: translateY(28px) scale(.97); } to { opacity: 1; transform: translateY(0) scale(1); } }
        @keyframes wiggle { 0%, 100% { transform: rotate(-6deg); } 50% { transform: rotate(-2deg); } }

        .hero-float { animation: heroFloat 5s ease-in-out infinite; }
        .hero-float-rev { animation: heroFloatReverse 6s ease-in-out infinite; }
        .hero-spin { animation: heroSpin 65s linear infinite; }
        .hero-spin-rev { animation: heroSpinReverse 45s linear infinite; }
        .hero-sweep { animation: heroSweep 4.5s ease-in-out infinite; }
        .hero-pulse { animation: heroPulse 2.8s ease-out infinite; }
        .blog-marquee { animation: marquee 28s linear infinite; }
        .blog-marquee:hover { animation-play-state: paused; }
        .blog-pop { animation: popIn .65s cubic-bezier(.2,.8,.2,1) both; }
        .blog-wiggle { animation: wiggle 3.5s ease-in-out infinite; }

        @media (prefers-reduced-motion: reduce) {
          .hero-float, .hero-float-rev, .hero-spin, .hero-spin-rev, .hero-sweep, .hero-pulse, .blog-marquee, .blog-pop, .blog-wiggle { animation: none; }
        }
      `}</style>

      {/* ================= SHOWSTOPPER COMPACT HERO ================= */}
      <header className="relative isolate overflow-hidden bg-[#1B0A10] text-white min-h-[355px] sm:min-h-[385px] lg:h-[385px] flex items-center py-8 lg:py-0">
        {/* Multi-layered luxury background */}
        <div className="absolute inset-0 -z-10" aria-hidden="true">
          <div className="absolute inset-0 bg-gradient-to-br from-[#2A0610] via-[#8C0B26] to-[#1B0A10]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(231,201,135,0.45),transparent_48%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_12%_95%,rgba(0,0,0,0.75),transparent_55%)]" />
          <div className="absolute inset-0" style={gridPattern} />

          {/* Diagonal champagne-gold light beams */}
          <div className="absolute -top-20 left-[36%] h-[155%] w-24 rotate-[20deg] bg-gradient-to-b from-[#E7C987]/28 via-[#E7C987]/5 to-transparent blur-xl" />
          <div className="absolute -top-20 left-[45%] h-[155%] w-7 rotate-[20deg] bg-gradient-to-b from-white/25 via-white/5 to-transparent blur-md" />
          <div className="absolute -top-20 right-[16%] h-[155%] w-16 rotate-[20deg] bg-gradient-to-b from-[#C5A15B]/20 via-transparent to-transparent blur-xl" />

          {/* Aurora glow blobs */}
          <div className="absolute -top-24 right-8 w-[380px] h-[380px] rounded-full bg-[#C5A15B]/25 blur-3xl" />
          <div className="absolute -bottom-32 -left-20 w-[340px] h-[340px] rounded-full bg-[#A30D2D]/55 blur-3xl" />

          {/* Outlined architectural watermark */}
          <span
            className="absolute -bottom-6 left-4 sm:left-10 font-serif font-black leading-none select-none text-[82px] sm:text-[135px] lg:text-[175px] whitespace-nowrap"
            style={outlineText}
          >
            JOURNALS
          </span>
        </div>

        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-4">
              {/* Top Row: Breadcrumbs + Gold Sweep Badge */}
              <div className="flex flex-wrap items-center gap-2.5">
                <nav
                  aria-label="Breadcrumb"
                  className="inline-flex items-center gap-1.5 text-[11px] font-medium text-white/80 bg-white/10 backdrop-blur-md border border-white/15 rounded-full px-3.5 py-1.5"
                >
                  <Link
                    href="/"
                    className="flex items-center gap-1 hover:text-[#E7C987] transition-colors"
                  >
                    <Home className="w-3 h-3" />
                    Home
                  </Link>

                  <ChevronRight className="w-3 h-3 text-white/40" />

                  <Link
                    href="/admissions"
                    className="hover:text-[#E7C987] transition-colors"
                  >
                    Admissions
                  </Link>

                  <ChevronRight className="w-3 h-3 text-white/40" />

                  <span className="text-[#E7C987] font-semibold">Blogs</span>
                </nav>

                <span className="relative overflow-hidden inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#1B0A10] bg-gradient-to-r from-[#E7C987] via-[#C5A15B] to-[#E7C987] px-4 py-1.5 rounded-full shadow-lg shadow-[#C5A15B]/35">
                  <span
                    className="hero-sweep absolute inset-y-0 left-0 w-10 bg-white/60 blur-sm"
                    aria-hidden="true"
                  />
                  <Sparkles className="relative w-3 h-3" />
                  <span className="relative">Campus Insights</span>
                </span>
              </div>

              {/* Title */}
              <h1 className="font-serif font-extrabold leading-[1.06] tracking-tight text-2xl sm:text-4xl lg:text-[2.85rem]">
                <span className="bg-gradient-to-b from-white via-white to-[#F3DDE2] bg-clip-text text-transparent">
                  Campus Blogs & Articles
                </span>
              </h1>

              {/* Gold divider */}
              <div className="flex items-center gap-2" aria-hidden="true">
                <span className="h-[3px] w-24 rounded-full bg-gradient-to-r from-[#E7C987] to-[#C5A15B]" />
                <span className="h-[3px] w-5 rounded-full bg-[#C5A15B]/70" />
                <span className="h-[3px] w-1.5 rounded-full bg-[#C5A15B]/40" />
              </div>

              {/* Subtitle */}
              <p className="max-w-xl text-xs sm:text-sm leading-relaxed text-white/85 border-l-2 border-[#E7C987]/75 pl-4 line-clamp-2">
                Explore perspectives, technical guides, and academic stories
                across Computer Science and campus life.
              </p>
            </div>

            {/* Right: Floating Glassmorphic Knowledge Hub Card */}
            <div className="lg:col-span-5 hidden lg:block" aria-hidden="true">
              <div className="relative ml-auto w-[340px]">
                {/* Floating top-right mini pill */}
                <div className="hero-float-rev absolute -top-4 -right-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#E7C987] to-[#C5A15B] text-[#1B0A10] px-3 py-1 text-[10px] font-extrabold shadow-lg shadow-black/40">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>{blogs.length} Published Stories</span>
                </div>

                {/* Main Glassmorphic Card */}
                <div className="hero-float rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 p-4 shadow-2xl shadow-black/45 space-y-3.5">
                  <div className="flex items-center gap-3 border-b border-white/15 pb-3">
                    <span className="hero-pulse w-10 h-10 rounded-xl bg-gradient-to-br from-[#E7C987] to-[#B8903F] text-[#2A0610] flex items-center justify-center shadow-md shrink-0">
                      <Newspaper className="w-5 h-5" />
                    </span>
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-[#E7C987] font-bold">
                        Editorial Desk
                      </p>
                      <p className="text-xs font-serif font-bold text-white">
                        Tech & Academic Dispatches
                      </p>
                    </div>
                  </div>

                  {/* Quick Highlight Chips */}
                  <div className="grid grid-cols-3 gap-2">
                    {quickHighlights.map((item, i) => (
                      <div
                        key={i}
                        className="rounded-xl bg-black/30 border border-white/10 px-2.5 py-2 text-center"
                      >
                        <p className="text-[11px] font-extrabold font-serif text-[#E7C987] leading-tight">
                          {item.value}
                        </p>
                        <p className="text-[9px] text-white/75 mt-0.5 font-medium">
                          {item.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Slanted bottom edge + glowing gold hairline */}
        <div className="absolute bottom-0 inset-x-0" aria-hidden="true">
          <div className="h-[2.5px] bg-gradient-to-r from-transparent via-[#E7C987] to-transparent" />
          <svg
            viewBox="0 0 1440 50"
            preserveAspectRatio="none"
            className="block w-full h-8 sm:h-11 text-white"
          >
            <path fill="currentColor" d="M0,50 L0,30 L1440,0 L1440,50 Z" />
          </svg>
        </div>
      </header>

      {/* ================= CONTENT SECTION ================= */}
      <section className="relative overflow-hidden py-16 sm:py-20 bg-gradient-to-b from-white via-[#FDFBFB] to-white border-b border-gray-200">
        {/* Background decoration matching design system */}
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
        >
          <div
            className="absolute inset-x-0 top-0 h-[480px] opacity-70"
            style={dotPattern}
          />
          <div className="absolute -top-32 -left-32 w-[420px] h-[420px] rounded-full bg-[#A30D2D]/10 blur-3xl" />
          <div className="absolute top-1/3 -right-40 w-[460px] h-[460px] rounded-full bg-[#C5A15B]/15 blur-3xl" />
          <div className="absolute bottom-0 left-1/4 w-[380px] h-[380px] rounded-full bg-[#A30D2D]/5 blur-3xl" />
          <BookOpen
            className="absolute top-28 right-8 w-56 h-56 text-[#A30D2D]/[0.04] -rotate-12 hidden lg:block"
            strokeWidth={1}
          />
        </div>

        <div className="relative mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          {/* ================= TICKER ================= */}
          <div className="-rotate-1 overflow-hidden rounded-2xl border-2 border-[#12395B] bg-[#12395B] py-3 shadow-[6px_6px_0_0_#A30D2D]">
            <div className="blog-marquee flex w-max items-center gap-10 whitespace-nowrap">
              {[...Array(2)].map((_, loop) => (
                <div key={loop} className="flex items-center gap-10">
                  {[
                    ...categories.slice(1),
                    ...categories.slice(1),
                    ...categories.slice(1),
                  ].map((c, i) => (
                    <span
                      key={`${loop}-${i}`}
                      className="flex items-center gap-10 font-serif text-lg font-black uppercase tracking-[0.2em] text-[#F7E3A8]"
                    >
                      {c}
                      <BookOpen className="h-5 w-5 text-[#E6C677]" />
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* ================= FILTER & SEARCH ================= */}
          <div className="flex flex-col gap-5 rounded-3xl border-2 border-[#12395B] bg-white p-5 shadow-[8px_8px_0_0_#C5A15B] md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap gap-3">
              {categories.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`group inline-flex cursor-pointer items-center gap-2 rounded-full border-2 px-4 py-2 text-xs font-extrabold transition-all duration-200 ${
                      active
                        ? "-translate-y-0.5 border-[#12395B] bg-[#A30D2D] text-white shadow-[3px_3px_0_0_#12395B]"
                        : "border-[#12395B]/20 bg-[#FAF8F8] text-[#12395B] hover:-translate-y-0.5 hover:border-[#12395B] hover:bg-[#FFF6DD] hover:shadow-[3px_3px_0_0_#12395B]"
                    }`}
                  >
                    {cat}
                    <span
                      className={`flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[10px] font-black ${
                        active
                          ? "bg-[#F7E3A8] text-[#640619]"
                          : "bg-[#12395B] text-white"
                      }`}
                    >
                      {countFor(cat)}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3 rounded-2xl border-2 border-[#12395B] bg-[#FFFCF7] px-4 py-2.5 text-xs transition-all focus-within:-translate-y-0.5 focus-within:shadow-[4px_4px_0_0_#A30D2D] md:w-80">
              <Search className="h-4 w-4 shrink-0 text-[#A30D2D]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles..."
                className="w-full bg-transparent font-semibold text-[#12395B] outline-none placeholder:font-medium placeholder:text-gray-400"
              />
            </div>
          </div>

          {/* Result counter */}
          <div className="flex items-center gap-4">
            <span className="h-0.5 flex-1 bg-gradient-to-r from-[#12395B] to-transparent" />
            <p className="text-[11px] font-black uppercase tracking-[0.3em] text-[#12395B]">
              {filtered.length} {filtered.length === 1 ? "Article" : "Articles"}
            </p>
            <span className="h-0.5 flex-1 bg-gradient-to-l from-[#12395B] to-transparent" />
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-3xl border-2 border-dashed border-[#12395B]/40 bg-white p-14 text-center text-sm font-semibold text-gray-500">
              No blog articles match your filter.
            </div>
          ) : (
            <div key={`${category}-${query}`} className="space-y-12">
              {/* ================= FEATURED ================= */}
              {featured && (
                <article className="blog-pop group relative">
                  {/* Sticker */}
                  <div className="blog-wiggle absolute -top-5 left-6 z-20 rounded-xl border-2 border-[#12395B] bg-[#E6C677] px-4 py-1.5 text-[11px] font-black uppercase tracking-[0.2em] text-[#12395B] shadow-[3px_3px_0_0_#12395B]">
                    ★ Top Story
                  </div>

                  <div className="overflow-hidden rounded-[2rem] border-2 border-[#12395B] bg-white shadow-[10px_10px_0_0_#12395B] transition-all duration-300 group-hover:-translate-x-1 group-hover:-translate-y-1 group-hover:shadow-[14px_14px_0_0_#A30D2D]">
                    <div className="grid grid-cols-1 lg:grid-cols-12">
                      <div className="relative min-h-[280px] h-64 overflow-hidden border-b-2 border-[#12395B] sm:h-80 lg:col-span-6 lg:h-auto lg:border-b-0 lg:border-r-2">
                        <Image
                          src={featured.image}
                          alt={featured.title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1"
                          priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#12395B]/50 via-transparent to-transparent" />
                        <span className="absolute bottom-4 left-4 rounded-full border-2 border-[#12395B] bg-[#A30D2D] px-4 py-1.5 text-[11px] font-extrabold text-white shadow-[3px_3px_0_0_#12395B]">
                          {featured.category}
                        </span>
                      </div>

                      <div className="relative flex flex-col justify-between space-y-6 bg-gradient-to-br from-white via-[#FFF9EC] to-[#FFF1D6] p-7 sm:p-10 lg:col-span-6">
                        {/* Big outlined number */}
                        <span
                          className="pointer-events-none absolute right-5 top-2 select-none font-serif text-[7rem] font-black leading-none text-transparent sm:text-[9rem]"
                          style={{
                            WebkitTextStroke: "2px rgba(18,57,91,0.15)",
                          }}
                        >
                          01
                        </span>

                        <div className="relative space-y-4">
                          <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-[#12395B]">
                            <span className="inline-flex items-center gap-1.5 rounded-lg border-2 border-[#12395B]/20 bg-white px-3 py-1.5">
                              <Calendar className="h-3.5 w-3.5 text-[#C5A15B]" />
                              {featured.date}
                            </span>
                            <span className="inline-flex items-center gap-1.5 rounded-lg border-2 border-[#12395B]/20 bg-white px-3 py-1.5">
                              <User className="h-3.5 w-3.5 text-[#A30D2D]" />
                              {featured.author}
                            </span>
                          </div>

                          <h2 className="font-serif text-2xl font-black leading-tight text-[#12395B] transition-colors group-hover:text-[#A30D2D] sm:text-4xl">
                            <Link href={`/blogs/${featured.slug}`}>
                              {featured.title}
                            </Link>
                          </h2>

                          <div className="h-1.5 w-20 rounded-full bg-gradient-to-r from-[#A30D2D] to-[#E6C677]" />

                          <p className="text-sm leading-relaxed text-[#5f5a62] sm:text-base">
                            {featured.excerpt}
                          </p>
                        </div>

                        <div className="relative">
                          <Link
                            href={`/blogs/${featured.slug}`}
                            className="group/btn inline-flex items-center gap-3 rounded-full border-2 border-[#12395B] bg-[#A30D2D] py-2 pl-6 pr-2 text-xs font-extrabold text-white shadow-[4px_4px_0_0_#12395B] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_#12395B]"
                          >
                            Read Full Article
                            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F7E3A8] text-[#640619] transition-transform duration-300 group-hover/btn:translate-x-1 group-hover/btn:-rotate-45">
                              <ArrowRight className="h-4 w-4" />
                            </span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              )}

              {/* ================= GRID ================= */}
              {rest.length > 0 && (
                <div className="grid grid-cols-1 gap-9 md:grid-cols-2 lg:grid-cols-3">
                  {rest.map((post, i) => (
                    <article
                      key={post.slug}
                      style={{ animationDelay: `${i * 90}ms` }}
                      className="blog-pop group relative flex flex-col justify-between overflow-hidden rounded-3xl border-2 border-[#12395B] bg-white shadow-[7px_7px_0_0_#C5A15B] transition-all duration-300 hover:-translate-x-1 hover:-translate-y-1.5 hover:shadow-[11px_11px_0_0_#A30D2D]"
                    >
                      <div>
                        <div className="relative h-56 w-full overflow-hidden border-b-2 border-[#12395B]">
                          <Image
                            src={post.image}
                            alt={post.title}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="object-cover transition-transform duration-700 group-hover:scale-110 group-hover:-rotate-1"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#12395B]/40 via-transparent to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-100" />

                          <span className="absolute left-3 top-3 rounded-full border-2 border-[#12395B] bg-[#A30D2D] px-3 py-1 text-[10px] font-extrabold text-white shadow-[2px_2px_0_0_#12395B]">
                            {post.category}
                          </span>

                          {/* Index badge */}
                          <span className="absolute -bottom-0.5 right-0 rounded-tl-2xl border-l-2 border-t-2 border-[#12395B] bg-[#E6C677] px-4 py-1.5 font-serif text-lg font-black text-[#12395B]">
                            {pad(i + 2)}
                          </span>
                        </div>

                        <div className="space-y-3.5 p-6">
                          <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold text-[#12395B]">
                            <span className="inline-flex items-center gap-1 rounded-md bg-[#FFF6DD] px-2 py-1">
                              <Calendar className="h-3.5 w-3.5 text-[#C5A15B]" />
                              {post.date}
                            </span>
                            <span className="inline-flex min-w-0 items-center gap-1 rounded-md bg-[#F9EDEF] px-2 py-1">
                              <BookOpen className="h-3.5 w-3.5 shrink-0 text-[#A30D2D]" />
                              <span className="truncate">{post.author}</span>
                            </span>
                          </div>

                          <h3 className="font-serif text-xl font-black leading-snug text-[#12395B] transition-colors group-hover:text-[#A30D2D]">
                            <Link href={`/blogs/${post.slug}`}>
                              {post.title}
                            </Link>
                          </h3>

                          <p className="line-clamp-3 text-xs leading-relaxed text-[#5f5a62] sm:text-[13px]">
                            {post.excerpt}
                          </p>
                        </div>
                      </div>

                      <div className="mx-6 mb-6 mt-1 flex items-center justify-between border-t-2 border-dashed border-[#12395B]/25 pt-4">
                        <Link
                          href={`/blogs/${post.slug}`}
                          className="text-xs font-extrabold uppercase tracking-wider text-[#A30D2D] transition-colors hover:text-[#12395B]"
                        >
                          Read More
                        </Link>
                        <Link
                          href={`/blogs/${post.slug}`}
                          aria-label={`Read ${post.title}`}
                          className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#12395B] bg-[#F7E3A8] text-[#12395B] shadow-[2px_2px_0_0_#12395B] transition-all duration-300 group-hover:rotate-[-45deg] group-hover:bg-[#A30D2D] group-hover:text-white"
                        >
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ================= BOTTOM CTA BANNER ================= */}
          <div className="relative overflow-hidden isolate rounded-[32px] border border-[#C5A15B]/50 bg-gradient-to-br from-[#3B0615] via-[#A30D2D] to-[#2A0610] text-white p-7 sm:p-10 text-center space-y-4 shadow-2xl shadow-[#A30D2D]/25">
            <div className="absolute inset-0 -z-10" aria-hidden="true">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(197,161,91,0.40),transparent_55%)]" />
              <div className="absolute inset-0 opacity-40" style={smallGrid} />
              <BookOpen
                className="absolute -right-6 -bottom-8 w-48 h-48 text-white/[0.06]"
                strokeWidth={1}
              />
            </div>

            <span className="text-[11px] font-bold uppercase tracking-wider text-[#2A0610] bg-gradient-to-r from-[#E7C987] to-[#C5A15B] px-3.5 py-1 rounded-full inline-flex items-center gap-1.5 shadow-md">
              <Sparkles className="w-3 h-3" />
              <span>Campus Publications</span>
            </span>

            <h4 className="text-xl sm:text-2xl font-black text-white font-serif">
              Want to Explore Admissions & Campus Life?
            </h4>

            <p className="text-xs sm:text-sm text-white/85 max-w-lg mx-auto leading-relaxed">
              Check out common admission questions or start an enquiry with our
              campus team.
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href="/admissions/faqs"
                className="bg-gradient-to-r from-[#E7C987] to-[#C5A15B] hover:from-[#F0D699] hover:to-[#D1AE68] text-[#2A0610] font-extrabold text-xs py-3.5 px-6 rounded-xl shadow-xl shadow-black/30 transition-all hover:-translate-y-0.5 flex items-center gap-2"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>View Admission FAQs</span>
              </Link>
              <Link
                href="/admissions/apply"
                className="group/btn bg-white/10 backdrop-blur border border-white/30 hover:bg-white hover:text-[#A30D2D] text-white font-bold text-xs py-3.5 px-6 rounded-xl transition-all inline-flex items-center gap-2"
              >
                <span>Submit Online Enquiry</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
