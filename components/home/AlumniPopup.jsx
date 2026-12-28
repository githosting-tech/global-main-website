"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function AlumniPopup() {
  const [isOpen, setIsOpen] = useState(false);

  // Open popup when website loads
  useEffect(() => {
    setIsOpen(true);
  }, []);

  // Close popup and notify HeroSection
  const handleClose = () => {
    setIsOpen(false);

    window.dispatchEvent(
      new Event("alumni-popup-closed")
    );
  };

  // Escape key and background scrolling
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    const handleEscape = (e) => {
      if (e.key === "Escape") {
        handleClose();
      }
    };

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <>
      <div
        className="alumni-backdrop fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto bg-[#100611]/85 p-3 backdrop-blur-sm sm:p-6"
        onClick={handleClose}
        role="presentation"
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Alumni Meet 2027 registration"
          className="alumni-slide-in relative my-auto w-full max-w-[900px]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Golden ambient glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-3 -z-10 rounded-[30px] bg-[radial-gradient(ellipse_at_center,rgba(215,185,181,0.3),rgba(138,10,34,0.2)_55%,transparent_75%)] blur-xl"
          />

          {/* Close button */}
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close Alumni Meet popup"
            className="absolute -right-2 -top-2 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[#F2E8E2]/70 bg-[#38040F] text-2xl leading-none text-white shadow-xl transition-all duration-300 hover:rotate-90 hover:border-white hover:bg-[#8A0A22] sm:-right-4 sm:-top-4 sm:h-12 sm:w-12"
          >
            &times;
          </button>

          {/* Registration poster */}
          <a
            href="https://forms.gle/9vA6tsYCPZV4HUDC6"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Register for Alumni Meet 2027"
            className="block w-full overflow-hidden rounded-2xl border border-[#F2E8E2]/70 bg-[#06142F] shadow-[0_25px_80px_rgba(0,0,0,0.6)]"
          >
            <Image
              src="/images/alumni-meet-2027.webp"
              alt="Baderia Global Alumni Meet 2027"
              width={1200}
              height={1024}
              priority
              unoptimized
              className="block h-auto w-full object-contain"
            />
          </a>
        </div>
      </div>

      <style jsx>{`
        .alumni-backdrop {
          animation: backdropReveal 600ms ease-out both;
        }

        .alumni-slide-in {
          animation: alumniSlideIn 1100ms
            cubic-bezier(0.22, 1, 0.36, 1) both;
          will-change: transform, opacity;
        }

        @keyframes backdropReveal {
          from {
            opacity: 0;
            backdrop-filter: blur(0px);
          }
          to {
            opacity: 1;
            backdrop-filter: blur(5px);
          }
        }

        @keyframes alumniSlideIn {
          0% {
            transform: translateX(-110vw) scale(0.94);
            opacity: 0;
          }

          65% {
            opacity: 1;
          }

          85% {
            transform: translateX(12px) scale(1.005);
          }

          100% {
            transform: translateX(0) scale(1);
            opacity: 1;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .alumni-backdrop,
          .alumni-slide-in {
            animation: none;
          }
        }
      `}</style>
    </>
  );
}