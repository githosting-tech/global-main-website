"use client";

import Link from "next/link";
import {
  Building2,
  BookOpen,
  Users,
  Briefcase,
  CalendarDays,
  Images,
  BellRing,
  MessageSquarePlus,
  ArrowUpRight,
} from "lucide-react";
import { useAdmin } from "./AdminThemeContext";

export default function DashboardStats({ stats, placementHighlights = [] }) {
  const { theme } = useAdmin();
  const isDark = theme === "dark";
  const highestCtc = placementHighlights[0]?.value || "₹46.71 LPA";

  const cards = [
    {
      label: "Academic Departments",
      value: stats.totalDepartments,
      detail: `${stats.totalLabs} Specialized Laboratories`,
      href: "/admin/departments",
      icon: Building2,
      iconGrad: "from-indigo-500 to-blue-500",
      borderDark: "border-indigo-400/45 hover:border-indigo-300/80",
      glow: "hover:shadow-[0_14px_34px_-12px_rgba(99,102,241,0.55)]",
      pillDark: "bg-indigo-500/15 text-indigo-300 ring-1 ring-indigo-400/30",
      tint: "from-indigo-500/14",
    },
    {
      label: "Courses & Intake",
      value: stats.totalCourses,
      detail: `${stats.totalIntakeSeats} Approved Seats`,
      href: "/admin/courses",
      icon: BookOpen,
      iconGrad: "from-emerald-500 to-teal-400",
      borderDark: "border-emerald-400/45 hover:border-emerald-300/80",
      glow: "hover:shadow-[0_14px_34px_-12px_rgba(16,185,129,0.55)]",
      pillDark: "bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-400/30",
      tint: "from-emerald-500/14",
    },
    {
      label: "Faculty & Mentors",
      value: stats.totalFaculty,
      detail: "Academic & Placement Team",
      href: "/admin/faculty",
      icon: Users,
      iconGrad: "from-sky-500 to-cyan-400",
      borderDark: "border-cyan-400/45 hover:border-cyan-300/80",
      glow: "hover:shadow-[0_14px_34px_-12px_rgba(34,211,238,0.55)]",
      pillDark: "bg-cyan-500/15 text-cyan-300 ring-1 ring-cyan-400/30",
      tint: "from-cyan-500/14",
    },
    {
      label: "Corporate Recruiters",
      value: stats.totalRecruiters,
      detail: `Highest Package: ${highestCtc}`,
      href: "/admin/placements",
      icon: Briefcase,
      iconGrad: "from-amber-500 to-yellow-400",
      borderDark: "border-amber-400/45 hover:border-amber-300/80",
      glow: "hover:shadow-[0_14px_34px_-12px_rgba(245,158,11,0.55)]",
      pillDark: "bg-amber-500/15 text-amber-300 ring-1 ring-amber-400/30",
      tint: "from-amber-500/14",
    },
    {
      label: "Campus Events",
      value: stats.totalEvents,
      detail: "Cultural, Technical & Sports",
      href: "/admin/events",
      icon: CalendarDays,
      iconGrad: "from-violet-500 to-purple-500",
      borderDark: "border-violet-400/45 hover:border-violet-300/80",
      glow: "hover:shadow-[0_14px_34px_-12px_rgba(139,92,246,0.55)]",
      pillDark: "bg-violet-500/15 text-violet-300 ring-1 ring-violet-400/30",
      tint: "from-violet-500/14",
    },
    {
      label: "Photo Gallery",
      value: stats.totalGallery,
      detail: "Published Visual Archives",
      href: "/admin/gallery",
      icon: Images,
      iconGrad: "from-rose-500 to-pink-500",
      borderDark: "border-rose-400/45 hover:border-rose-300/80",
      glow: "hover:shadow-[0_14px_34px_-12px_rgba(244,63,94,0.55)]",
      pillDark: "bg-rose-500/15 text-rose-300 ring-1 ring-rose-400/30",
      tint: "from-rose-500/14",
    },
    {
      label: "Notices & Bulletins",
      value: stats.totalNotices,
      detail: "Official Circulars & News",
      href: "/admin/notices",
      icon: BellRing,
      iconGrad: "from-teal-500 to-cyan-400",
      borderDark: "border-teal-400/45 hover:border-teal-300/80",
      glow: "hover:shadow-[0_14px_34px_-12px_rgba(20,184,166,0.55)]",
      pillDark: "bg-teal-500/15 text-teal-300 ring-1 ring-teal-400/30",
      tint: "from-teal-500/14",
    },
    {
      label: "Student Verifications",
      value: stats.totalStudentVerifications ?? 0,
      detail: `${stats.totalAdmissions} Admissions • ${stats.totalStudentVerifications ?? 0} Verifications`,
      href: "/admin/student-verification",
      icon: MessageSquarePlus,
      iconGrad: "from-blue-500 to-cyan-400",
      borderDark: "border-sky-400/45 hover:border-sky-300/80",
      glow: "hover:shadow-[0_14px_34px_-12px_rgba(56,189,248,0.55)]",
      pillDark: "bg-sky-500/15 text-sky-300 ring-1 ring-sky-400/30",
      tint: "from-sky-500/14",
    },
  ];

  return (
    <div className="grid grid-cols-1 min-[480px]:grid-cols-2 xl:grid-cols-4 gap-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <Link
            key={card.label}
            href={card.href}
            className={`group relative overflow-hidden rounded-2xl border p-4 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 ${card.glow} ${
              isDark
                ? `bg-gradient-to-br ${card.tint} via-[#08162B]/90 to-[#061124]/95 ${card.borderDark}`
                : "border-slate-200/90 bg-white text-slate-900 shadow-sm hover:border-cyan-300"
            }`}
          >
            <div
              className={`pointer-events-none absolute -left-4 -top-6 h-20 w-20 rounded-full bg-gradient-to-br ${card.iconGrad} opacity-20 blur-2xl transition-transform duration-500 group-hover:scale-125`}
            />

            <div className="relative flex items-start justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${card.iconGrad} text-white shadow-lg`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className={`text-2xl font-black tabular-nums tracking-tight leading-none ${isDark ? "text-white" : "text-slate-900"}`}>
                    {card.value}
                  </p>
                  <p className={`mt-1 text-xs font-bold leading-tight truncate ${isDark ? "text-slate-200" : "text-slate-700"}`}>
                    {card.label}
                  </p>
                </div>
              </div>

              <span
                className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                  isDark ? card.pillDark : "bg-slate-100 text-slate-600"
                }`}
              >
                Manage
                <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>

            <p className={`relative mt-3 pt-2.5 border-t text-[11px] font-medium truncate ${isDark ? "border-white/[0.07] text-slate-400" : "border-slate-100 text-slate-500"}`}>
              {card.detail}
            </p>
          </Link>
        );
      })}
    </div>
  );
}

