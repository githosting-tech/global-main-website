"use client";

import { useAdmin } from "./AdminThemeContext";

export default function AdminCard({
  title,
  subtitle,
  action,
  children,
  className = "",
  noPadding = false,
}) {
  const { theme } = useAdmin();
  const isDark = theme === "dark";

  function handleGlow(e) {
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - box.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - box.top}px`);
  }

  return (
    <section
      onMouseMove={handleGlow}
      className={`group relative rounded-[24px] border backdrop-blur-xl transition-all duration-300 ${
        isDark
          ? "border-cyan-400/25 bg-gradient-to-b from-[#0A1931]/90 to-[#051022]/94 text-slate-100 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.88),0_0_24px_-14px_rgba(34,211,238,0.28)] hover:border-cyan-300/50"
          : "border-sky-200/80 bg-white/92 text-slate-900 shadow-[0_20px_50px_-28px_rgba(14,116,144,0.22)] hover:border-cyan-300 hover:shadow-[0_24px_60px_-24px_rgba(14,116,144,0.3)]"
      } ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[24px] opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[radial-gradient(380px_circle_at_var(--x)_var(--y),rgba(34,211,238,0.12),transparent_70%)]"
      />
      <div aria-hidden="true" className="bgx-line absolute inset-x-8 top-0 h-px opacity-75" />

      {(title || subtitle || action) && (
        <div className={`relative flex flex-wrap items-center justify-between gap-3 border-b px-6 py-4 ${isDark ? "border-cyan-400/15" : "border-sky-100"}`}>
          <div className="min-w-0">
            {title && <h2 className="text-sm sm:text-base font-extrabold tracking-tight">{title}</h2>}
            {subtitle && (
              <p className={`mt-1 text-xs ${isDark ? "text-slate-400" : "text-slate-500"}`}>{subtitle}</p>
            )}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      )}
      <div className={`relative ${noPadding ? "" : "p-6"}`}>{children}</div>
    </section>
  );
}