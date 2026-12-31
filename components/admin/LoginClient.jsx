
"use client";

import { useState } from "react";
import axios from "axios";
import Link from "next/link";
import Image from "next/image";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowLeft,
  ShieldCheck,
  Loader2,
  AlertCircle,
  CheckCircle2,
  X,
} from "lucide-react";

const NETWORK_NODES = [
  { id: "n1", x: 165, y: 175, r: 3.2, pulse: true, delay: "0s" },
  { id: "n2", x: 248, y: 218, r: 4.5, pulse: true, delay: "0.7s" },
  { id: "n3", x: 305, y: 165, r: 2.6, pulse: false, delay: "0s" },
  { id: "n4", x: 332, y: 315, r: 3.6, pulse: true, delay: "1.3s" },
  { id: "n5", x: 472, y: 162, r: 3.8, pulse: true, delay: "0.4s" },
  { id: "n6", x: 545, y: 195, r: 4.2, pulse: true, delay: "1.8s" },
  { id: "n7", x: 525, y: 292, r: 3.0, pulse: false, delay: "0s" },
  { id: "n8", x: 640, y: 228, r: 4.8, pulse: true, delay: "0.9s" },
  { id: "n9", x: 695, y: 185, r: 3.4, pulse: true, delay: "2.1s" },
  { id: "n10", x: 762, y: 238, r: 4.0, pulse: true, delay: "1.1s" },
  { id: "n11", x: 825, y: 342, r: 3.5, pulse: true, delay: "1.6s" },
  { id: "n12", x: 220, y: 270, r: 2.8, pulse: false, delay: "0s" },
  { id: "n13", x: 605, y: 150, r: 2.8, pulse: false, delay: "0s" },
  { id: "n14", x: 735, y: 295, r: 3.0, pulse: true, delay: "2.4s" },
];

const NETWORK_LINKS = [
  [0, 1],
  [1, 2],
  [1, 11],
  [1, 3],
  [2, 4],
  [4, 5],
  [4, 12],
  [5, 6],
  [5, 7],
  [6, 7],
  [7, 8],
  [7, 9],
  [7, 13],
  [8, 9],
  [8, 12],
  [9, 10],
  [9, 13],
  [10, 13],
  [11, 3],
];

export default function LoginClient({
  nextPath = "/admin",
}) {
  // Login state
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  // UI state
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [showRecoveryModal, setShowRecoveryModal] = useState(false);

  const safeNext =
    typeof nextPath === "string" && nextPath.startsWith("/admin")
      ? nextPath
      : "/admin";

  async function handleLoginSubmit(e) {
    e.preventDefault();

    setError("");
    setSuccessMsg("");

    const trimmedUser = username.trim();

    if (!trimmedUser) {
      setError("Please enter your username or email address.");
      return;
    }

    if (!password) {
      setError("Please enter your password.");
      return;
    }

    setLoading(true);

    try {
      const res = await axios.post(
        "/api/auth/login",
        {
          username: trimmedUser,
          password,
          rememberMe,
        },
        { withCredentials: true }
      );

      if (!res?.data?.success) {
        setError(res?.data?.error || "Invalid administrator credentials.");
        setLoading(false);
        return;
      }

      setSuccessMsg(
        "Authenticated! Entering BGIEM Admin Portal..."
      );

      window.location.assign(safeNext);
    } catch (err) {
      setError(
        err?.response?.data?.error ||
          "Network error while verifying credentials. Please try again."
      );

      setLoading(false);
    }
  }

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#030A1A] flex flex-col items-center justify-center px-4 py-8 sm:px-6">

      <style>{`
        @keyframes nodePulse {
          0%, 100% {
            opacity: 0.45;
            transform: scale(1);
          }
          50% {
            opacity: 1;
            transform: scale(1.35);
          }
        }

        @keyframes auroraSweep {
          0%, 100% {
            transform: translate(0, 0) scale(1);
            opacity: 0.55;
          }
          50% {
            transform: translate(24px, -16px) scale(1.08);
            opacity: 0.85;
          }
        }

        @keyframes orbitSpin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        .net-pulse {
          transform-box: fill-box;
          transform-origin: center;
          animation: nodePulse 3.6s ease-in-out infinite;
        }

        .aurora-glow {
          animation: auroraSweep 14s ease-in-out infinite;
        }

        .orbit-ring {
          animation: orbitSpin 18s linear infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .net-pulse,
          .aurora-glow,
          .orbit-ring {
            animation: none;
          }
        }
      `}</style>

      {/* Deep Midnight World Map & Constellation Background */}

      <div
        className="pointer-events-none fixed inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#0B2149_0%,#051028_50%,#020714_100%)]" />

        {/* Ambient Blue / Cyan Map Illumination */}

        <div className="aurora-glow absolute top-[14%] left-[12%] h-[360px] w-[360px] rounded-full bg-cyan-500/15 blur-[110px]" />

        <div
          className="aurora-glow absolute bottom-[12%] right-[12%] h-[420px] w-[420px] rounded-full bg-blue-600/20 blur-[130px]"
          style={{ animationDelay: "3s" }}
        />

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[540px] w-[540px] rounded-full bg-sky-400/10 blur-[140px]" />

        {/* Stylized Vector World Map & Glowing Constellation Network */}

        <svg
          viewBox="0 0 1000 500"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full opacity-90"
        >
          <defs>
            <radialGradient
              id="nodeGlow"
              cx="50%"
              cy="50%"
              r="50%"
            >
              <stop
                offset="0%"
                stopColor="#67E8F9"
                stopOpacity="1"
              />
              <stop
                offset="35%"
                stopColor="#38BDF8"
                stopOpacity="0.55"
              />
              <stop
                offset="100%"
                stopColor="#0284C7"
                stopOpacity="0"
              />
            </radialGradient>

            <linearGradient
              id="continentFill"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop
                offset="0%"
                stopColor="#123060"
                stopOpacity="0.65"
              />
              <stop
                offset="100%"
                stopColor="#091A3B"
                stopOpacity="0.45"
              />
            </linearGradient>

            <pattern
              id="mapDots"
              width="8"
              height="8"
              patternUnits="userSpaceOnUse"
            >
              <circle
                cx="2"
                cy="2"
                r="1"
                fill="#38BDF8"
                fillOpacity="0.22"
              />
            </pattern>
          </defs>

          {/* Subtle Continent Silhouettes */}

          <g
            fill="url(#continentFill)"
            stroke="#38BDF8"
            strokeOpacity="0.14"
            strokeWidth="0.8"
          >
            <path d="M95,118 L155,95 L235,92 L292,122 L310,152 L272,188 L250,218 L222,235 L205,252 L182,238 L158,205 L125,180 L98,148 Z" />

            <path d="M312,68 L368,62 L388,88 L355,112 L322,102 Z" />

            <path d="M258,258 L310,255 L348,295 L340,348 L305,402 L278,432 L262,402 L265,342 L248,295 Z" />

            <path d="M448,108 L515,96 L562,115 L568,148 L528,168 L480,174 L445,152 Z" />

            <path d="M452,186 L525,182 L568,215 L575,265 L545,335 L508,378 L478,342 L465,278 L438,236 Z" />

            <path d="M568,102 L685,88 L792,104 L848,142 L826,188 L790,224 L758,262 L702,258 L658,236 L618,225 L572,186 L558,145 Z" />

            <path d="M625,212 L668,215 L678,255 L648,288 L628,254 Z" />

            <path d="M768,312 L845,305 L872,348 L842,388 L778,378 L758,346 Z" />
          </g>

          {/* Subtle dotted overlay across continents */}

          <g fill="url(#mapDots)" opacity="0.75">
            <path d="M95,118 L155,95 L235,92 L292,122 L310,152 L272,188 L250,218 L222,235 L205,252 L182,238 L158,205 L125,180 L98,148 Z" />

            <path d="M258,258 L310,255 L348,295 L340,348 L305,402 L278,432 L262,402 L265,342 L248,295 Z" />

            <path d="M448,108 L515,96 L562,115 L568,148 L528,168 L480,174 L445,152 Z" />

            <path d="M452,186 L525,182 L568,215 L575,265 L545,335 L508,378 L478,342 L465,278 L438,236 Z" />

            <path d="M568,102 L685,88 L792,104 L848,142 L826,188 L790,224 L758,262 L702,258 L658,236 L618,225 L572,186 L558,145 Z" />

            <path d="M768,312 L845,305 L872,348 L842,388 L778,378 L758,346 Z" />
          </g>

          {/* Constellation Connection Lines */}

          <g
            stroke="#38BDF8"
            strokeOpacity="0.28"
            strokeWidth="1"
          >
            {NETWORK_LINKS.map(([a, b], idx) => {
              const na = NETWORK_NODES[a];
              const nb = NETWORK_NODES[b];

              return (
                <line
                  key={idx}
                  x1={na.x}
                  y1={na.y}
                  x2={nb.x}
                  y2={nb.y}
                />
              );
            })}
          </g>

          {/* Glowing Network Nodes */}

          {NETWORK_NODES.map((node) => (
            <g key={node.id}>
              {node.pulse && (
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={node.r * 6}
                  fill="url(#nodeGlow)"
                  className="net-pulse"
                  style={{
                    animationDelay: node.delay,
                  }}
                />
              )}

              <circle
                cx={node.x}
                cy={node.y}
                r={node.r}
                fill="#E0F2FE"
                opacity="0.92"
              />
            </g>
          ))}
        </svg>
      </div>

      {/* Top Subtle Back Link */}

      <div className="relative z-10 mb-5 w-full max-w-[430px] flex items-center justify-between">

        <Link
          href="/"
          className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-[11px] font-semibold text-slate-200 backdrop-blur-md transition-all hover:border-cyan-300/50 hover:bg-white/[0.12] hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-cyan-300 transition-transform group-hover:-translate-x-0.5" />
          Back to Website
        </Link>

        <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-cyan-200/80">
          <ShieldCheck className="h-3.5 w-3.5 text-cyan-400" />
          BGIEM Portal
        </span>

      </div>

      {/* Centered Frosted Glassmorphism Card */}

      <div className="relative z-10 w-full max-w-[430px]">

        {/* Top-edge Specular Warm/Cyan Light Bloom */}

        <div
          className="pointer-events-none absolute -top-5 left-1/2 -translate-x-1/2 h-12 w-56 rounded-full bg-gradient-to-r from-cyan-400/20 via-amber-100/45 to-cyan-400/20 blur-xl"
          aria-hidden="true"
        />

        {/* Outer Soft Glass Border Shell */}

        <div className="relative rounded-[28px] p-[1px] bg-gradient-to-b from-white/40 via-cyan-300/20 to-white/10 shadow-[0_32px_80px_-12px_rgba(0,0,0,0.85),0_0_50px_-15px_rgba(56,189,248,0.3)]">

          {/* Top Rim Specular Line */}

          <div
            className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[2px] w-40 rounded-full bg-gradient-to-r from-transparent via-white/90 to-transparent"
            aria-hidden="true"
          />

          <div className="relative overflow-hidden rounded-[27px] bg-[#0B1733]/60 px-6 py-8 sm:px-9 sm:py-10 backdrop-blur-2xl">

            {/* Subtle Inner Ambient Highlight */}

            <div
              className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-44 w-72 rounded-full bg-sky-300/10 blur-3xl"
              aria-hidden="true"
            />

            {/* Logo + Brand Lockup */}

            <div className="relative flex items-center justify-center gap-3.5 mb-7">

              <div className="relative flex h-13 w-13 shrink-0 items-center justify-center">

                {/* Orbital Glowing Rings */}

                <span className="orbit-ring pointer-events-none absolute -inset-1.5 rounded-full border border-cyan-300/50 border-t-white/90 border-l-transparent" />

                <span className="pointer-events-none absolute -inset-2.5 rounded-full border border-blue-400/25 rotate-45" />

                <div className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-full shadow-[0_0_24px_rgba(56,189,248,0.45)] ring-1 ring-white/60">

                  <Image
                    src="/images/logo1.png"
                    alt="BGIEM Logo"
                    width={48}
                    height={48}
                    className="h-full w-full rounded-full object-cover"
                    priority
                  />

                </div>
              </div>

              <div className="text-left leading-tight">

                <p className="text-base font-extrabold tracking-[0.14em] text-white uppercase">
                  BGIEM
                </p>

                <p className="text-[11px] font-bold tracking-[0.22em] text-cyan-300/90 uppercase">
                  ADMIN ACCESS
                </p>

              </div>
            </div>

            {/* Welcome Heading */}

            <div className="relative text-center mb-7">

              <h1 className="text-2xl sm:text-[28px] font-extrabold tracking-tight text-white">
                Welcome Back
              </h1>

              <p className="mt-1.5 text-xs sm:text-[13px] font-medium text-slate-300/85">
                Sign in to your university administration portal
              </p>

            </div>

            {/* Error Alert */}

            {error && (
              <div
                role="alert"
                className="mb-4 flex items-start gap-2.5 rounded-xl border border-rose-400/40 bg-rose-500/15 px-3.5 py-2.5 text-xs text-rose-100 backdrop-blur-md"
              >
                <AlertCircle className="h-4 w-4 shrink-0 text-rose-300 mt-0.5" />

                <span>{error}</span>
              </div>
            )}

            {/* Success Alert */}

            {successMsg && (
              <div
                role="status"
                className="mb-4 flex items-start gap-2.5 rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-3.5 py-2.5 text-xs text-emerald-100 backdrop-blur-md"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-300 mt-0.5" />

                <span>{successMsg}</span>
              </div>
            )}

            {/* Login Form */}

            <form
              onSubmit={handleLoginSubmit}
              className="space-y-4"
              noValidate
            >

              {/* Username / Email Field */}

              <div className="group relative flex items-center rounded-xl border border-white/18 bg-[#08132B]/70 px-3.5 transition-all duration-200 focus-within:border-cyan-400/85 focus-within:bg-[#0B1A3A]/85 focus-within:shadow-[0_0_0_3px_rgba(34,211,238,0.18)]">

                <Mail className="h-4 w-4 shrink-0 text-slate-400 transition-colors group-focus-within:text-cyan-300" />

                <input
                  id="username"
                  name="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Username or Email Address"
                  aria-label="Username or Email Address"
                  autoComplete="username"
                  required
                  className="w-full bg-transparent px-3 py-3.5 text-xs sm:text-sm text-white placeholder-slate-400 outline-none"
                />

              </div>

              {/* Password Field */}

              <div className="group relative flex items-center rounded-xl border border-white/18 bg-[#08132B]/70 px-3.5 transition-all duration-200 focus-within:border-cyan-400/85 focus-within:bg-[#0B1A3A]/85 focus-within:shadow-[0_0_0_3px_rgba(34,211,238,0.18)]">

                <Lock className="h-4 w-4 shrink-0 text-slate-400 transition-colors group-focus-within:text-cyan-300" />

                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  aria-label="Password"
                  autoComplete="current-password"
                  required
                  className="w-full bg-transparent px-3 py-3.5 text-xs sm:text-sm text-white placeholder-slate-400 outline-none"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                  className="p-1 text-slate-400 hover:text-cyan-300 transition-colors cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>

              </div>

              {/* Remember Me & Forgot Password */}

              <div className="flex items-center justify-between gap-2 pt-0.5 text-[11px] sm:text-xs">

                <label className="inline-flex items-center gap-2 text-slate-300/90 cursor-pointer select-none">

                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-3.5 w-3.5 rounded border-white/30 bg-white/10 accent-cyan-400 cursor-pointer"
                  />

                  <span>Remember me</span>

                </label>

                <button
                  type="button"
                  onClick={() => {
                    setError("");
                    setSuccessMsg("");
                    setShowRecoveryModal(true);
                  }}
                  className="font-semibold text-cyan-300 hover:text-cyan-200 underline underline-offset-4 decoration-cyan-400/50 transition-colors cursor-pointer"
                >
                  Forgot Password?
                </button>

              </div>

              {/* Luminous Gradient Pill Submit Button */}

              <button
                type="submit"
                disabled={loading}
                className="mt-2 w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#7C3AED] px-6 py-3.5 text-sm font-bold text-white shadow-[0_12px_34px_-6px_rgba(59,130,246,0.75)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-4px_rgba(124,58,237,0.7)] disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0 cursor-pointer"
              >
                {loading ? (
                  <>
                    <span>Signing In</span>
                    <Loader2 className="h-4 w-4 animate-spin" />
                  </>
                ) : (
                  <span>Sign In</span>
                )}
              </button>

            </form>

            {/* Bottom Institutional Line */}

            <div className="mt-6 pt-4 border-t border-white/10 text-center text-[11px] text-slate-300/80">

              <span>
                Baderia Global Institute of Engineering &amp; Mgmt.
              </span>{" "}

              <Link
                href="/contact"
                className="font-semibold text-cyan-300 hover:text-cyan-200 underline underline-offset-4 ml-1 transition-colors"
              >
                Support
              </Link>

            </div>

          </div>
        </div>
      </div>

      {/* Password Recovery Info Modal */}

      {showRecoveryModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="recovery-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setShowRecoveryModal(false);
            }
          }}
        >

          <div className="relative w-full max-w-md rounded-2xl border border-cyan-400/30 bg-[#08152F] p-6 shadow-2xl text-slate-200">

            <button
              type="button"
              onClick={() => setShowRecoveryModal(false)}
              aria-label="Close modal"
              className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-300 ring-1 ring-cyan-400/30">
              <ShieldCheck className="h-5 w-5" />
            </div>

            <h3
              id="recovery-title"
              className="text-lg font-bold text-white"
            >
              Administrator Password Recovery
            </h3>

            <p className="mt-2 text-xs leading-relaxed text-slate-300">
              Automated email password reset is not configured on this server.
              To recover or rotate administrator credentials securely:
            </p>

            <ul className="mt-3 space-y-2 rounded-xl border border-white/10 bg-white/[0.04] p-3.5 text-xs text-slate-300 list-disc pl-6">

              <li>
                Contact your BGIEM system administrator to reset your password
                through the authorized server administration process.
              </li>

              <li>
                If you have server access, update the administrator credentials
                securely in the server environment configuration.
              </li>

            </ul>

            <div className="mt-5 flex justify-end">

              <button
                type="button"
                onClick={() => setShowRecoveryModal(false)}
                className="rounded-full bg-gradient-to-r from-[#2563EB] to-[#7C3AED] px-5 py-2 text-xs font-bold text-white hover:opacity-95 cursor-pointer"
              >
                Got it
              </button>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}
