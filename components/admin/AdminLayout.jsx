"use client";

import { useState } from "react";
import AdminSidebar from "./AdminSidebar";
import AdminHeader from "./AdminHeader";
import { AdminProvider, useAdmin } from "./AdminThemeContext";

const effects = `
@keyframes bgx-drift { 50% { transform: translate(50px, 32px) scale(1.12); } }
@keyframes bgx-rise { from { opacity: 0; transform: translateY(14px); } }
@keyframes bgx-slide { from { transform: translateX(-100%); } }
@keyframes bgx-flow { to { background-position: 200% 0; } }
@keyframes bgx-pulse-glow { 0%, 100% { opacity: .55; } 50% { opacity: .9; } }
.bgx-orb { animation: bgx-drift 18s ease-in-out infinite; }
.bgx-rise { animation: bgx-rise .5s cubic-bezier(.2,.8,.2,1) backwards; }
.bgx-slide { animation: bgx-slide .35s cubic-bezier(.2,.8,.2,1); }
.bgx-line { background: linear-gradient(90deg,transparent,#06b6d4,#22d3ee,#38bdf8,#06b6d4,transparent);
  background-size: 200% 100%; animation: bgx-flow 6s linear infinite; }
.bgx-wave-glow { animation: bgx-pulse-glow 8s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) {
  .bgx-orb,.bgx-rise,.bgx-slide,.bgx-line,.bgx-wave-glow { animation: none; }
}
`;

function AdminShellInner({ children }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme } = useAdmin();
  const isDark = theme === "dark";

  return (
    <div
      className={`relative isolate h-screen w-full overflow-hidden transition-colors duration-500 ${
        isDark
          ? "bg-[#030816] text-slate-100"
          : "bg-[#EEF4FB] text-slate-900"
      }`}
    >
      <style>{effects}</style>

      {/* Ambient luminous background canvas */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        {isDark && (
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 70% 50% at 12% 8%, rgba(6,182,212,0.14), transparent 60%), radial-gradient(ellipse 55% 45% at 88% 12%, rgba(14,165,233,0.11), transparent 62%), radial-gradient(ellipse 60% 45% at 65% 88%, rgba(34,211,238,0.08), transparent 60%), linear-gradient(180deg, #040B1B 0%, #030816 55%, #020612 100%)",
            }}
          />
        )}
        <div
          className={`bgx-orb absolute -top-44 right-0 h-[560px] w-[560px] rounded-full blur-[130px] ${
            isDark ? "bg-cyan-500/18" : "bg-sky-400/25"
          }`}
        />
        <div
          className={`bgx-orb absolute -bottom-24 left-[12%] h-[460px] w-[460px] rounded-full blur-[130px] [animation-delay:-8s] ${
            isDark ? "bg-teal-400/16" : "bg-cyan-300/30"
          }`}
        />
        <div
          className={`bgx-orb absolute top-[35%] left-[48%] h-[380px] w-[380px] rounded-full blur-[140px] [animation-delay:-4s] ${
            isDark ? "bg-blue-600/14" : "bg-indigo-300/20"
          }`}
        />
        {isDark && (
          <svg
            viewBox="0 0 1440 900"
            preserveAspectRatio="none"
            className="bgx-wave-glow absolute inset-0 h-full w-full opacity-55"
          >
            <defs>
              <linearGradient id="bgx-ribbon-1" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.45" />
                <stop offset="45%" stopColor="#22D3EE" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="bgx-ribbon-2" x1="0%" y1="50%" x2="100%" y2="50%">
                <stop offset="0%" stopColor="#22D3EE" stopOpacity="0" />
                <stop offset="50%" stopColor="#06B6D4" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M -60 820 Q 160 660 360 760 T 760 720 T 1200 620 L 1520 560"
              fill="none"
              stroke="url(#bgx-ribbon-1)"
              strokeWidth="2.2"
            />
            <path
              d="M -60 860 Q 190 710 410 795 T 820 750 T 1300 650 L 1520 600"
              fill="none"
              stroke="url(#bgx-ribbon-1)"
              strokeWidth="1.2"
              opacity="0.7"
            />
            <path
              d="M 180 -10 Q 520 120 880 40 T 1500 180"
              fill="none"
              stroke="url(#bgx-ribbon-2)"
              strokeWidth="1.2"
              opacity="0.55"
            />
          </svg>
        )}
      </div>

      <AdminSidebar
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed((v) => !v)}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div
        className={`flex h-screen flex-col min-w-0 overflow-y-auto overflow-x-hidden transition-[margin-left] duration-300 ${
          collapsed ? "lg:ml-[80px]" : "lg:ml-[272px]"
        }`}
      >
        <AdminHeader onOpenMobile={() => setMobileOpen(true)} />
        <main className="bgx-rise flex-1 w-full max-w-[1680px] mx-auto px-4 py-5 sm:px-6 lg:px-7 space-y-6 min-w-0">
          {children}
        </main>
      </div>
    </div>
  );
}

export default function AdminLayout({ children, user }) {
  return (
    <AdminProvider user={user}>
      <AdminShellInner>{children}</AdminShellInner>
    </AdminProvider>
  );
}