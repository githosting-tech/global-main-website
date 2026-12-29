"use client";

import { useState } from "react";
import Image from "next/image";
import PageHeader from "@/components/common/PageHeader";
import {
  Sparkles,
  Image as ImageIcon,
  X,
  ChevronRight,
  ChevronLeft,
  Eye,
  Filter,
  Camera,
} from "lucide-react";
import { EMPTY_GALLERY_RESULT, getGallery } from "@/services/contentService";
import { useApiData } from "@/services/useApiData";

function Eyebrow({ children, icon: Icon }) {
  return (
    <div className="flex items-center justify-center gap-3">
      <span className="h-px w-10 bg-[#C5A15B]" />
      <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.22em] text-[#B08A3E]">
        {Icon && <Icon className="h-4 w-4" />}
        {children}
      </span>
      <span className="h-px w-10 bg-[#C5A15B]" />
    </div>
  );
}

export default function GalleryPage() {
  const { data: galleryResult } = useApiData(getGallery, EMPTY_GALLERY_RESULT);
  const galleryData = galleryResult?.galleryData || [];
  const galleryCategories = galleryResult?.galleryCategories || ["All"];
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);

  const filtered = galleryData.filter((item) => {
    if (activeCategory === "All") return true;
    return item.category === activeCategory;
  });

  const selectedIndex = selectedImage
    ? filtered.findIndex((item) => item.id === selectedImage.id)
    : -1;

  const handlePrev = (e) => {
    e.stopPropagation();
    if (filtered.length === 0) return;
    const prevIdx = (selectedIndex - 1 + filtered.length) % filtered.length;
    setSelectedImage(filtered[prevIdx]);
  };

  const handleNext = (e) => {
    e.stopPropagation();
    if (filtered.length === 0) return;
    const nextIdx = (selectedIndex + 1) % filtered.length;
    setSelectedImage(filtered[nextIdx]);
  };

  return (
    <>
      <style>{`
        @keyframes shine { from { transform: translateX(-120%) skewX(-20deg); } to { transform: translateX(450%) skewX(-20deg); } }
        .shine-card:hover .shine-bar { animation: shine 1.25s ease; }
        @media (prefers-reduced-motion: reduce) {
          .shine-card:hover .shine-bar { animation: none !important; }
        }
      `}</style>

      <PageHeader
        badge="Media Center"
        title="Photo & Video Media Gallery"
        subtitle="Visual snapshots capturing 45+ acres of campus architecture, advanced engineering labs, Grand Global Garba, NCC drills, and placement celebrations."
        breadcrumbs={[
          { label: "Campus Life", href: "/campus" },
          { label: "Gallery" },
        ]}
      />

      <section className="relative overflow-hidden border-b border-[#C5A15B]/20 bg-[#FFFCF7] py-20">
        {/* Ambient Background */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "radial-gradient(circle, #C5A15B33 1px, transparent 1.2px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-[#C5A15B]/10 blur-3xl" />
        <div className="pointer-events-none absolute left-[-8rem] top-1/3 h-[420px] w-[420px] rounded-full bg-[#A30D2D]/5 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-[-8rem] h-[420px] w-[420px] rounded-full bg-[#12395B]/5 blur-3xl" />
        <Camera
          className="pointer-events-none absolute right-10 top-24 hidden h-64 w-64 -rotate-12 text-[#A30D2D]/[0.04] lg:block"
          strokeWidth={1}
        />

        <div className="relative mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          {/* Section Intro */}
          <div className="mx-auto max-w-2xl space-y-3 text-center">
            <Eyebrow icon={Sparkles}>Campus Archives</Eyebrow>
            <h2 className="font-serif text-3xl font-semibold leading-tight text-[#12395B] sm:text-4xl">
              Moments &{" "}
              <span className="italic text-[#B08A3E]">Milestones</span>
            </h2>
          </div>

          {/* Category Filter Bar */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 rounded-3xl border border-[#C5A15B]/25 bg-white/80 p-3 shadow-sm backdrop-blur-sm">
            <span className="mr-1 hidden items-center gap-1.5 px-2 text-[11px] font-bold uppercase tracking-wider text-[#B08A3E] sm:inline-flex">
              <Filter className="h-3.5 w-3.5" />
              Filter:
            </span>
            {galleryCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-gradient-to-r from-[#2A050F] via-[#5E0A1F] to-[#A30D2D] text-[#F7E3A8] shadow-md ring-1 ring-[#E6C677]/50"
                    : "border border-[#C5A15B]/25 bg-[#FFFCF7] text-[#12395B] hover:border-[#C5A15B] hover:bg-[#F7F0E0]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Image Grid */}
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item, idx) => (
              <div
                key={item.id}
                onClick={() => setSelectedImage(item)}
                className="shine-card group cursor-pointer rounded-[1.75rem] bg-gradient-to-br from-[#F7E3A8] via-[#C5A15B]/40 to-[#E6C677] p-[1.5px] shadow-[0_18px_45px_-22px_rgba(18,57,91,0.3)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-20px_rgba(163,13,45,0.4)]"
              >
                <div className="flex h-full flex-col justify-between overflow-hidden rounded-[calc(1.75rem-1.5px)] bg-gradient-to-b from-white via-[#FFFCF7] to-[#F7F0E0]">
                  {/* Visual Preview Area */}
                  <div className="relative flex h-56 flex-col justify-between overflow-hidden p-6">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#2A050F]/90 via-[#2A050F]/20 to-black/20" />
                    <div
                      className="pointer-events-none absolute inset-0 opacity-[0.07]"
                      style={{
                        backgroundImage:
                          "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
                        backgroundSize: "32px 32px",
                      }}
                    />
                    <div
                      className="pointer-events-none absolute inset-0 opacity-20"
                      style={{
                        backgroundImage:
                          "radial-gradient(#F7E3A8 1px, transparent 1px)",
                        backgroundSize: "18px 18px",
                      }}
                    />
                    <div className="shine-bar pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/30 to-transparent" />

                    <div className="relative z-10 flex items-center justify-between">
                      <span className="rounded-full border border-[#E6C677]/45 bg-[#E6C677]/15 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#F7E3A8] backdrop-blur-sm">
                        {item.category}
                      </span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-[#F7E3A8] backdrop-blur-sm transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#E6C677] group-hover:text-[#2A050F]">
                        <Eye className="h-4 w-4" />
                      </span>
                    </div>

                    <div className="relative z-10 space-y-1">
                      <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-[#E6C677]/80">
                        Snapshot #{String(idx + 1).padStart(2, "0")}
                      </span>
                      <h3 className="font-serif text-lg font-bold leading-snug text-white drop-shadow-sm transition-colors group-hover:text-[#F7E3A8]">
                        {item.title}
                      </h3>
                    </div>

                    <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#E6C677]/70 to-transparent" />
                  </div>

                  {/* Caption Footer */}
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <p className="line-clamp-2 text-xs leading-relaxed text-[#6B665F]">
                      {item.caption}
                    </p>
                    <div className="mt-4 flex items-center justify-between border-t border-[#C5A15B]/20 pt-3 text-[11px] font-bold text-[#A30D2D]">
                      <span className="flex items-center gap-1.5">
                        <ImageIcon className="h-3.5 w-3.5 text-[#B08A3E]" />
                        View Snapshot
                      </span>
                      <ChevronRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Lightbox Modal */}
          {selectedImage && (
            <div
              onClick={() => setSelectedImage(null)}
              className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/80 p-3 sm:p-4 backdrop-blur-md"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="relative my-auto w-full max-w-2xl rounded-[1.5rem] sm:rounded-[2rem] bg-gradient-to-br from-[#F7E3A8] via-[#C5A15B]/60 to-[#8C6A22] p-[2px] shadow-2xl"
              >
                <div className="relative max-h-[92dvh] overflow-y-auto rounded-[calc(1.5rem-2px)] sm:rounded-[calc(2rem-2px)] bg-white">
                  <button
                    onClick={() => setSelectedImage(null)}
                    className="absolute right-3 top-3 sm:right-4 sm:top-4 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur transition-colors hover:bg-black"
                    aria-label="Close modal"
                  >
                    <X className="h-4 w-4" />
                  </button>

                  <div className="relative flex h-56 min-[420px]:h-64 sm:h-72 md:h-80 flex-col justify-end overflow-hidden p-5 sm:p-8 text-white">
                    {filtered.length > 1 && (
                      <>
                        <button
                          onClick={handlePrev}
                          className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/45 text-white backdrop-blur transition hover:bg-black/75"
                          aria-label="Previous snapshot"
                        >
                          <ChevronLeft className="h-5 w-5" />
                        </button>
                        <button
                          onClick={handleNext}
                          className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/45 text-white backdrop-blur transition hover:bg-black/75"
                          aria-label="Next snapshot"
                        >
                          <ChevronRight className="h-5 w-5" />
                        </button>
                      </>
                    )}

                    <Image
                      src={selectedImage.image}
                      alt={selectedImage.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 672px"
                      className="object-cover"
                      priority
                    />

                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />

                    <span className="relative z-10 mb-1.5 sm:mb-2 block text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.2em] text-[#E6C677]">
                      {selectedImage.category} • BADERIA GLOBAL JABALPUR
                    </span>

                    <h3 className="relative z-10 font-serif text-xl font-black leading-snug text-white sm:text-3xl">
                      {selectedImage.title}
                    </h3>
                  </div>

                  <div className="space-y-4 bg-gradient-to-b from-white to-[#F7F0E0] p-4 sm:p-6">
                    <p className="text-xs leading-relaxed text-[#242126] sm:text-sm">
                      {selectedImage.caption}
                    </p>
                    <div className="flex items-center justify-between border-t border-[#C5A15B]/25 pt-3 text-xs">
                      <span className="font-medium text-[#6B665F]">
                        Global Engineering College Campus Archive (
                        {selectedIndex + 1}/{filtered.length})
                      </span>
                      <button
                        onClick={() => setSelectedImage(null)}
                        className="font-bold text-[#A30D2D] hover:underline"
                      >
                        Close Window
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
