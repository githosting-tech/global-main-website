"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Sparkles,
  BellRing,
  CalendarDays,
  BookOpen,
  Images,
  MessageSquarePlus,
  Activity,
  ArrowUpRight,
  Pin,
  Clock,
  ShieldCheck,
  Inbox,
} from "lucide-react";
import DashboardStats from "./DashboardStats";
import DashboardCharts from "./DashboardCharts";
import { useAdmin } from "./AdminThemeContext";

/* ---------- small helpers ---------- */

const getGreeting = (d) => {
  const h = d.getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
};

const initials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("") || "?";

function SectionHeading({ index, title, subtitle, href, linkLabel, isDark }) {
  return (
    <div className="mb-5 flex items-start justify-between gap-3">
      <div className="flex items-start gap-3">
        <span
          className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-[11px] font-black tracking-wider ${
            isDark
              ? "bg-cyan-400/12 text-cyan-300 ring-1 ring-cyan-400/35 shadow-[0_0_14px_-4px_rgba(34,211,238,0.5)]"
              : "bg-slate-900 text-white"
          }`}
        >
          {index}
        </span>
        <div>
          <h3
            className={`text-sm font-extrabold tracking-tight ${
              isDark ? "text-white" : "text-slate-900"
            }`}
          >
            {title}
          </h3>
          <p className="text-[11px] text-slate-400">{subtitle}</p>
        </div>
      </div>
      {href && (
        <Link
          href={href}
          className={`group inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-bold transition-all ${
            isDark
              ? "bg-cyan-400/10 text-cyan-300 ring-1 ring-cyan-400/25 hover:bg-cyan-400/20 hover:ring-cyan-300/55"
              : "bg-slate-100 text-slate-700 hover:bg-slate-900 hover:text-white"
          }`}
        >
          {linkLabel}
          <ArrowUpRight className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      )}
    </div>
  );
}

function Panel({ children, className = "", isDark }) {
  return (
    <section
      className={`relative overflow-hidden rounded-[24px] p-5 sm:p-6 backdrop-blur-xl transition-all duration-300 ${
        isDark
          ? "bg-gradient-to-b from-[#0A1931]/90 to-[#051022]/94 border border-cyan-400/25 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.88),0_0_24px_-14px_rgba(34,211,238,0.3)] hover:border-cyan-300/45"
          : "bg-white/90 border border-sky-200/80 shadow-[0_20px_50px_-30px_rgba(14,116,144,0.2)] hover:border-cyan-300"
      } ${className}`}
    >
      <div
        className={`pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent ${
          isDark ? "via-cyan-300/70" : "via-cyan-500/45"
        } to-transparent`}
      />
      {children}
    </section>
  );
}

/* ---------- main component ---------- */

export default function DashboardHomeClient({ snapshot }) {
  const { user, theme } = useAdmin();
  const isDark = theme === "dark";

  const [now, setNow] = useState(null);
  useEffect(() => {
    const init = setTimeout(() => setNow(new Date()), 0);
    const t = setInterval(() => setNow(new Date()), 30000);
    return () => {
      clearTimeout(init);
      clearInterval(t);
    };
  }, []);

  const {
    stats,
    placementHighlights,
    packageBands,
    intakeByLevel,
    departmentMetrics,
    galleryBreakdown,
    recentEvents,
    recentNotices,
    recentStudentVerifications = [],
    recentActivity,
  } = snapshot;

  const quickActions = [
    {
      label: "Manage Courses",
      hint: "Programs & syllabus",
      href: "/admin/courses",
      icon: BookOpen,
      color: "from-sky-400 to-blue-600",
      borderDark: "border-cyan-400/45 hover:border-cyan-300/80",
      glow: "hover:shadow-[0_14px_34px_-12px_rgba(34,211,238,0.55)]",
      tint: "from-cyan-500/18",
    },
    {
      label: "Post Notice",
      hint: "Circulars & alerts",
      href: "/admin/notices",
      icon: BellRing,
      color: "from-emerald-400 to-teal-600",
      borderDark: "border-emerald-400/45 hover:border-emerald-300/80",
      glow: "hover:shadow-[0_14px_34px_-12px_rgba(16,185,129,0.55)]",
      tint: "from-emerald-500/18",
    },
    {
      label: "Manage Events",
      hint: "Campus calendar",
      href: "/admin/events",
      icon: CalendarDays,
      color: "from-violet-400 to-purple-600",
      borderDark: "border-violet-400/45 hover:border-violet-300/80",
      glow: "hover:shadow-[0_14px_34px_-12px_rgba(139,92,246,0.55)]",
      tint: "from-violet-500/18",
    },
    {
      label: "Upload Gallery",
      hint: "Photos & media",
      href: "/admin/gallery",
      icon: Images,
      color: "from-pink-400 to-rose-600",
      borderDark: "border-rose-400/45 hover:border-rose-300/80",
      glow: "hover:shadow-[0_14px_34px_-12px_rgba(244,63,94,0.55)]",
      tint: "from-rose-500/18",
    },
    {
      label: "Student Verification",
      hint: "Agency verifications",
      href: "/admin/student-verification",
      icon: ShieldCheck,
      color: "from-amber-400 to-orange-500",
      borderDark: "border-amber-400/45 hover:border-amber-300/80",
      glow: "hover:shadow-[0_14px_34px_-12px_rgba(245,158,11,0.55)]",
      tint: "from-amber-500/18",
    },
  ];

  const text = isDark ? "text-white" : "text-slate-900";
  const subText = isDark ? "text-slate-400" : "text-slate-500";

  return (
    <div className="relative space-y-6">
      {/* Ambient background aurora */}
      <div className="pointer-events-none absolute inset-x-0 -top-10 -z-10 h-[520px] overflow-hidden">
        <div className="absolute left-[10%] top-0 h-72 w-72 rounded-full bg-cyan-500/18 blur-[120px]" />
        <div className="absolute right-[8%] top-10 h-80 w-80 rounded-full bg-sky-500/16 blur-[120px]" />
        <div className="absolute left-[45%] top-40 h-64 w-64 rounded-full bg-teal-500/14 blur-[110px]" />
      </div>

      {/* ============ HERO ============ */}
      <header className="relative overflow-hidden rounded-[28px] border border-cyan-400/40 bg-gradient-to-br from-[#06152B] via-[#061E36] to-[#041122] p-6 sm:p-8 lg:p-9 text-white shadow-[0_0_55px_-16px_rgba(6,182,212,0.55),0_28px_70px_-30px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(165,243,252,0.22)]">
        {/* Authentic BGIEM campus architectural backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-full md:w-[68%] overflow-hidden"
        >
          <img
            src="/images/college-image.png"
            alt=""
            className="h-full w-full object-cover object-center opacity-35 saturate-50 brightness-90 contrast-115 mix-blend-luminosity"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#06152B] via-[#06152B]/72 to-[#051B33]/55" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#051326] via-transparent to-[#06182F]/70" />
          <div className="absolute inset-0 bg-cyan-500/12 mix-blend-color" />
        </div>

        {/* Subtle glowing curved light ribbon along bottom edge */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 180"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 w-full opacity-80"
        >
          <defs>
            <linearGradient id="hero-ribbon" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#06B6D4" stopOpacity="0" />
              <stop offset="48%" stopColor="#06B6D4" stopOpacity="0.28" />
              <stop offset="70%" stopColor="#22D3EE" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M 180 175 Q 520 138 780 95 T 1220 20" fill="none" stroke="url(#hero-ribbon)" strokeWidth="2.8" />
          <path d="M 240 180 Q 580 148 820 112 T 1220 42" fill="none" stroke="url(#hero-ribbon)" strokeWidth="1.2" opacity="0.65" />
        </svg>

        <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-cyan-400/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 left-1/3 h-72 w-72 rounded-full bg-teal-400/18 blur-3xl" />

        <div className="relative grid gap-6 lg:grid-cols-[1.45fr_0.95fr] lg:items-center">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/35 bg-[#0A223D]/70 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-200 backdrop-blur-md">
                <Sparkles className="h-3 w-3 text-cyan-300" />
                BGIEM Executive Overview
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-emerald-300 backdrop-blur-md shadow-[0_0_16px_-4px_rgba(16,185,129,0.5)]">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </span>
                Live
              </span>
            </div>

            <div>
              <p className="text-sm font-medium text-slate-300/90">
                {now ? getGreeting(now) : "Welcome"},
              </p>
              <h2 className="mt-1 bg-gradient-to-r from-white via-cyan-100 to-cyan-400 bg-clip-text text-3xl font-black tracking-tight text-transparent sm:text-5xl drop-shadow-[0_0_24px_rgba(34,211,238,0.22)]">
                {user?.name || "Administrator"}
              </h2>
            </div>

            <p className="max-w-xl text-xs leading-relaxed text-slate-300/80 sm:text-sm">
              Live institutional overview powered by BGIEM&apos;s verified
              academic, placement, campus, media, and communication records.
            </p>
          </div>

          {/* Glass time card */}
          <div className="relative">
            <div className="absolute -inset-px rounded-[24px] bg-gradient-to-br from-cyan-300/55 via-cyan-500/15 to-sky-400/45 opacity-80 blur-[1px]" />
            <div className="relative rounded-[24px] bg-[#081C33]/72 p-5 sm:p-6 ring-1 ring-cyan-300/30 backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-cyan-200/85">
                  Today
                </span>
                <CalendarDays className="h-4 w-4 text-cyan-300" />
              </div>
              <p className="mt-2.5 text-3xl font-black tabular-nums tracking-tight text-white sm:text-[42px] sm:leading-none">
                {now
                  ? now.toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })
                  : "--:--"}
              </p>
              <p className="mt-1.5 text-xs text-slate-300/85">
                {now
                  ? now.toLocaleDateString(undefined, {
                      weekday: "long",
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })
                  : "\u00A0"}
              </p>
              <div className="mt-5 grid grid-cols-1 min-[340px]:grid-cols-3 gap-2 sm:gap-2.5 text-center">
                {[
                  { k: "Notices", v: recentNotices.length },
                  { k: "Events", v: recentEvents.length },
                  { k: "Verifications", v: recentStudentVerifications.length },
                ].map((i) => (
                  <div
                    key={i.k}
                    className="rounded-xl border border-cyan-300/20 bg-[#0D2542]/65 py-2.5 backdrop-blur-sm"
                  >
                    <p className="text-lg font-black tabular-nums text-white">{i.v}</p>
                    <p className="text-[9px] font-bold uppercase tracking-widest text-slate-300/80">
                      {i.k}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ============ QUICK ACTION DOCK ============ */}
      <div className="grid grid-cols-1 min-[400px]:grid-cols-2 gap-3.5 sm:grid-cols-3 xl:grid-cols-5">
        {quickActions.map((qa) => {
          const Icon = qa.icon;
          return (
            <Link
              key={qa.label}
              href={qa.href}
              className={`group relative overflow-hidden rounded-2xl border p-4 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 ${qa.glow} ${
                isDark
                  ? `bg-gradient-to-br ${qa.tint} via-[#08162B]/90 to-[#061124]/95 ${qa.borderDark}`
                  : "border-slate-200 bg-white hover:border-cyan-300 shadow-sm"
              }`}
            >
              <div
                className={`absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br ${qa.color} opacity-20 blur-2xl transition-opacity duration-300 group-hover:opacity-40`}
              />
              <div className="relative flex items-start justify-between">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${qa.color} text-white shadow-lg`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <ArrowUpRight
                  className={`h-4 w-4 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${
                    isDark ? "text-slate-300/80 group-hover:text-white" : subText
                  }`}
                />
              </div>
              <p className={`relative mt-4 text-sm font-extrabold ${text}`}>
                {qa.label}
              </p>
              <p className="relative text-[11px] text-slate-400">{qa.hint}</p>
            </Link>
          );
        })}
      </div>

      {/* ============ STATS ============ */}
      <DashboardStats stats={stats} placementHighlights={placementHighlights} />

      {/* ============ CHARTS ============ */}
      <DashboardCharts
        departmentMetrics={departmentMetrics}
        intakeByLevel={intakeByLevel}
        galleryBreakdown={galleryBreakdown}
        packageBands={packageBands}
      />

      {/* ============ OPERATIONS BENTO ============ */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Notices — timeline */}
        <Panel isDark={isDark} className="lg:col-span-4">
          <SectionHeading
            index="01"
            title="Official Notice Board"
            subtitle="Published academic and admission circulars"
            href="/admin/notices"
            linkLabel="View All"
            isDark={isDark}
          />
          {recentNotices.length === 0 ? (
            <div className="flex flex-col items-center gap-2 py-10 text-center">
              <BellRing className="h-6 w-6 text-slate-400" />
              <p className="text-xs text-slate-400">
                No notices published yet.
              </p>
            </div>
          ) : (
            <ol className="relative ml-3 space-y-5 border-l border-dashed border-slate-300/40 pl-6">
              {recentNotices.map((n) => (
                <li key={n.id} className="relative">
                  <span
                    className={`absolute -left-[37px] top-0.5 flex h-6 w-6 items-center justify-center rounded-full ring-4 ${
                      isDark
                        ? "bg-cyan-500/20 text-cyan-300 ring-[#07152B]"
                        : "bg-sky-50 text-sky-600 ring-white"
                    }`}
                  >
                    <Pin className="h-3 w-3" />
                  </span>
                  <p
                    className={`line-clamp-2 text-xs font-bold leading-snug ${text}`}
                  >
                    {n.title}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1 text-[11px] text-slate-400">
                    <Clock className="h-3 w-3" />
                    {n.date}
                  </p>
                </li>
              ))}
            </ol>
          )}
        </Panel>

        {/* Events — ticket cards */}
        <Panel isDark={isDark} className="lg:col-span-4">
          <SectionHeading
            index="02"
            title="Campus Events & Landmarks"
            subtitle="Cultural, technical & sports calendar"
            href="/admin/events"
            linkLabel="Manage"
            isDark={isDark}
          />
          <div className="space-y-3">
            {recentEvents.length === 0 ? (
              <div className="flex flex-col items-center gap-2 py-10 text-center">
                <CalendarDays className="h-6 w-6 text-slate-400" />
                <p className="text-xs text-slate-400">No events configured.</p>
              </div>
            ) : (
              recentEvents.map((ev) => (
                <div
                  key={ev.id}
                  className={`group flex overflow-hidden rounded-2xl transition-all hover:-translate-y-0.5 ${
                    isDark
                      ? "bg-[#081933]/75 ring-1 ring-cyan-400/20 hover:bg-[#0B2242]/80 hover:ring-cyan-300/45"
                      : "bg-slate-50 ring-1 ring-slate-200 hover:bg-white hover:shadow-lg"
                  }`}
                >
                  {/* ticket stub */}
                  <div className="relative flex w-14 shrink-0 items-center justify-center bg-gradient-to-b from-cyan-500 via-sky-500 to-blue-600 text-lg font-black text-white">
                    {initials(ev.category)}
                    <span
                      className={`absolute -right-1.5 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full ${
                        isDark ? "bg-[#07152B]" : "bg-white"
                      }`}
                    />
                  </div>
                  <div className="min-w-0 flex-1 p-3 pl-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-extrabold uppercase tracking-widest text-cyan-400">
                        {ev.category}
                      </span>
                      <span className="truncate text-[11px] text-slate-400">
                        {ev.date}
                      </span>
                    </div>
                    <p className={`mt-1 truncate text-xs font-bold ${text}`}>
                      {ev.title}
                    </p>
                    {ev.footfall && (
                      <p className="mt-0.5 text-[11px] text-slate-400">
                        {ev.footfall}
                      </p>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </Panel>

        {/* Student Verifications + Activity */}
        <div className="space-y-6 lg:col-span-4">
          <Panel isDark={isDark}>
            <SectionHeading
              index="03"
              title="Student Verifications"
              subtitle="Latest agency verification requests"
              href="/admin/student-verification"
              linkLabel="Open"
              isDark={isDark}
            />
            {recentStudentVerifications.length === 0 ? (
              <div
                className={`flex flex-col items-center gap-1 rounded-2xl border border-dashed p-5 text-center ${
                  isDark ? "border-white/15" : "border-slate-300"
                }`}
              >
                <Inbox className="h-5 w-5 text-slate-400" />
                <p className={`text-xs font-semibold ${text}`}>
                  No verification requests recorded yet.
                </p>
                <p className="text-[11px] text-slate-400">
                  Background verification submissions stored in MySQL will
                  appear here.
                </p>
              </div>
            ) : (
              <ul className="space-y-2.5">
                {recentStudentVerifications.map((ver) => (
                  <li
                    key={ver.id}
                    className={`flex items-center gap-3 rounded-2xl p-2.5 transition-colors ${
                      isDark ? "hover:bg-white/5" : "hover:bg-slate-50"
                    }`}
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 text-xs font-black text-white shadow-md shadow-cyan-500/20">
                      {initials(ver.candidateName)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className={`truncate text-xs font-bold ${text}`}>
                          {ver.candidateName}
                        </span>
                        <span className="rounded-full bg-cyan-500/15 px-2 py-0.5 text-[10px] font-bold uppercase text-cyan-400">
                          {ver.emailStatus || "pending"}
                        </span>
                      </div>
                      <p className="truncate text-[11px] text-slate-400">
                        {ver.enrollNo} • {ver.agencyName}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </Panel>

          <Panel isDark={isDark}>
            <div className="mb-5 flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 text-white">
                  <ShieldCheck className="h-4 w-4" />
                </span>
                <div>
                  <h3
                    className={`text-sm font-extrabold tracking-tight ${text}`}
                  >
                    Administrative Activity
                  </h3>
                  <p className="text-[11px] text-slate-400">
                    Verified portal audit trail
                  </p>
                </div>
              </div>
            </div>

            {recentActivity.length === 0 ? (
              <p className="py-4 text-center text-xs text-slate-400">
                No administrative actions recorded yet.
              </p>
            ) : (
              <ol className="relative ml-3 space-y-4 border-l border-slate-300/30 pl-6">
                {recentActivity.slice(0, 5).map((act) => (
                  <li key={act.id} className="relative">
                    <span
                      className={`absolute -left-[37px] top-0 flex h-6 w-6 items-center justify-center rounded-full ring-4 ${
                        isDark
                          ? "bg-cyan-500/20 text-cyan-300 ring-[#07152B]"
                          : "bg-sky-50 text-sky-600 ring-white"
                      }`}
                    >
                      <Activity className="h-3 w-3" />
                    </span>
                    <p className={`text-xs font-semibold leading-snug ${text}`}>
                      {act.summary}
                    </p>
                    <p className="mt-1 flex items-center gap-1 text-[10px] text-slate-400">
                      <Clock className="h-3 w-3" />
                      <span>
                        {act.actor} •{" "}
                        {new Date(act.createdAt).toLocaleString("en-IN", {
                          day: "2-digit",
                          month: "2-digit",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                          second: "2-digit",
                          hour12: true,
                          timeZone: "Asia/Kolkata",
                        })}
                      </span>
                    </p>
                  </li>
                ))}
              </ol>
            )}
          </Panel>
        </div>
      </div>
    </div>
  );
}
