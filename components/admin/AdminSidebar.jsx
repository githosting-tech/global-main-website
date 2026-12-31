"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard, Building2, BookOpen, Users, GraduationCap, MessageSquarePlus,
  UserCheck, IndianRupee, Landmark, Briefcase, CalendarDays, Images, FolderOpen,
  BellRing, Globe, ShieldCheck, Settings, UserCog, LogOut, X, ChevronLeft, ChevronRight,
} from "lucide-react";
import { adminNavigationGroups } from "@/lib/admin/adminNavigation";
import { logoutAdmin } from "@/services/adminApi";
import { useAdmin } from "./AdminThemeContext";

const ICON_COMPONENTS = {
  LayoutDashboard, Building2, BookOpen, Users, GraduationCap, MessageSquarePlus,
  UserCheck, IndianRupee, Landmark, Briefcase, CalendarDays, Images, FolderOpen,
  BellRing, Globe, ShieldCheck, Settings, UserCog,
};

export default function AdminSidebar({ collapsed, onToggleCollapse, mobileOpen, onCloseMobile }) {
  const pathname = usePathname() || "/admin";
  const router = useRouter();
  const { user, showToast } = useAdmin();

  const isRouteActive = (item) => {
    if (item.href === "/admin") {
      return pathname === "/admin" || pathname === "/admin/dashboard";
    }
    return pathname === item.href || pathname.startsWith(`${item.href}/`);
  };

  async function handleLogout() {
    try {
      await logoutAdmin();
      showToast("Signed out safely.", "info");
      router.replace("/login");
      router.refresh();
    } catch {
      router.replace("/login");
    }
  }

  const sidebarContent = (isMobile = false) => {
    const compact = collapsed && !isMobile;

    return (
      <div className="relative flex h-full min-h-0 flex-col overflow-hidden border-r border-cyan-400/20 bg-gradient-to-b from-[#07162C]/98 via-[#050F21]/98 to-[#030916] text-slate-200 select-none shadow-[10px_0_40px_-24px_rgba(6,182,212,0.45)]">
        {/* Top ambient glow */}
        <div aria-hidden="true" className="pointer-events-none absolute -top-24 -left-16 h-60 w-60 rounded-full bg-cyan-500/22 blur-3xl" />

        {/* Bottom swirling cyan ribbon glow matching reference */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-56 overflow-hidden">
          <div className="absolute -bottom-12 -left-10 h-44 w-56 rounded-full bg-cyan-400/20 blur-3xl" />
          <div className="absolute bottom-6 right-0 h-32 w-40 rounded-full bg-teal-400/15 blur-3xl" />
          <svg viewBox="0 0 280 200" preserveAspectRatio="none" className="h-full w-full opacity-75">
            <defs>
              <linearGradient id="sidebar-wave" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.65" />
                <stop offset="55%" stopColor="#22D3EE" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M -20 155 Q 65 85 145 128 T 300 72" fill="none" stroke="url(#sidebar-wave)" strokeWidth="2.5" />
            <path d="M -20 175 Q 75 110 165 142 T 300 95" fill="none" stroke="url(#sidebar-wave)" strokeWidth="1.2" opacity="0.65" />
            <path d="M -20 135 Q 55 125 130 96 T 300 112" fill="none" stroke="url(#sidebar-wave)" strokeWidth="0.9" opacity="0.45" />
          </svg>
        </div>

        <div className="relative flex h-16 shrink-0 items-center justify-between gap-2 px-4">
          <Link href="/admin" onClick={isMobile ? onCloseMobile : undefined} className="flex items-center gap-3 min-w-0">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white ring-2 ring-cyan-400/60 shadow-[0_0_22px_rgba(34,211,238,0.5)]">
              <Image src="/images/logo1.png" alt="BGIEM" width={40} height={40} className="h-full w-full object-cover" />
            </div>
            {!compact && (
              <div className="min-w-0">
                <p className="truncate text-[15px] font-black tracking-tight text-white">
                  BGIEM <span className="text-cyan-300 drop-shadow-[0_0_10px_rgba(34,211,238,0.65)]">Admin</span>
                </p>
                <p className="truncate text-[11px] font-medium text-slate-400">University Control</p>
              </div>
            )}
          </Link>

          {isMobile ? (
            <button type="button" onClick={onCloseMobile} aria-label="Close navigation menu" className="rounded-lg p-1.5 text-slate-400 hover:bg-cyan-400/10 hover:text-white cursor-pointer">
              <X className="h-5 w-5" />
            </button>
          ) : (
            <button type="button" onClick={onToggleCollapse} aria-label={compact ? "Expand sidebar" : "Collapse sidebar"} className="hidden lg:flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-cyan-400/25 bg-[#0A1A32]/80 text-slate-300 hover:border-cyan-300 hover:text-cyan-200 hover:shadow-[0_0_14px_rgba(34,211,238,0.45)] transition cursor-pointer">
              {compact ? <ChevronRight className="h-3.5 w-3.5" /> : <ChevronLeft className="h-3.5 w-3.5" />}
            </button>
          )}
          <div className="bgx-line absolute inset-x-0 bottom-0 h-px opacity-80" />
        </div>

        <nav aria-label="Admin sidebar navigation" className="relative flex-1 min-h-0 overflow-y-auto overflow-x-hidden px-3 py-4 space-y-5">
          {adminNavigationGroups.map((group) => {
            const visibleItems = group.items.filter(
              (item) => !item.requiresSuperAdmin || user?.role === "Super Admin",
            );
            if (visibleItems.length === 0) return null;

            return (
              <div key={group.group}>
                {!compact ? (
                  <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400/80">{group.group}</p>
                ) : (
                  <div className="my-2 h-px bg-cyan-400/15" />
                )}

                <ul className="space-y-1">
                  {visibleItems.map((item) => {
                    const Icon = ICON_COMPONENTS[item.icon] || LayoutDashboard;
                    const active = isRouteActive(item);

                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={isMobile ? onCloseMobile : undefined}
                          title={compact ? item.title : undefined}
                          className={`group flex items-center gap-3 rounded-2xl px-2.5 py-2 text-xs font-semibold transition-all duration-200 ${
                            active
                              ? "bg-gradient-to-r from-[#0891B2] via-[#06B6D4] to-[#22D3EE] text-white ring-1 ring-cyan-200/45 shadow-[0_0_24px_-2px_rgba(34,211,238,0.65),inset_0_1px_0_rgba(255,255,255,0.28)]"
                              : "text-slate-300/90 hover:bg-cyan-400/[0.08] hover:text-white hover:ring-1 hover:ring-cyan-400/20"
                          } ${compact ? "justify-center" : "hover:pl-3"}`}
                        >
                          <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-xl transition-all ${
                            active
                              ? "bg-white/20 text-white"
                              : "bg-white/[0.04] text-slate-300 group-hover:bg-cyan-400/15 group-hover:text-cyan-300 group-hover:scale-105"
                          }`}>
                            <Icon className="h-4 w-4" />
                          </span>
                          {!compact && (
                            <>
                              <span className="flex-1 truncate">{item.title}</span>
                              {item.status === "unconfigured" && (
                                <span className={`rounded-full px-2 py-0.5 text-[9px] font-bold ${
                                  active
                                    ? "bg-white/25 text-white"
                                    : "bg-amber-400/15 text-amber-300 ring-1 ring-amber-400/35"
                                }`}>
                                  Setup
                                </span>
                              )}
                            </>
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </nav>

        <div className="relative shrink-0 border-t border-cyan-400/15 p-3 space-y-2 backdrop-blur-sm">
          {!compact && user && (
            <Link
              href="/admin/profile"
              onClick={isMobile ? onCloseMobile : undefined}
              className="group flex items-center gap-2.5 rounded-2xl border border-cyan-400/35 bg-[#081A33]/75 px-3 py-2.5 shadow-[0_0_22px_-10px_rgba(34,211,238,0.55)] backdrop-blur-md transition hover:border-cyan-300/65"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-sky-500 text-xs font-black text-[#041020] shadow-[0_0_14px_rgba(34,211,238,0.5)]">
                {user.name?.charAt(0)?.toUpperCase() || "A"}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-bold text-white">{user.name}</p>
                <p className="truncate text-[10px] font-semibold text-cyan-300">{user.role}</p>
              </div>
              <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-cyan-300" />
            </Link>
          )}
          <button
            type="button"
            onClick={handleLogout}
            title={compact ? "Logout" : undefined}
            className={`flex w-full items-center gap-2.5 rounded-2xl border border-rose-400/35 bg-gradient-to-r from-rose-500/18 via-rose-500/10 to-purple-500/10 px-3 py-2.5 text-xs font-bold text-rose-300 backdrop-blur-md transition hover:border-rose-400/60 hover:bg-rose-500 hover:text-white cursor-pointer ${compact ? "justify-center px-2" : ""}`}
          >
            <LogOut className="h-4 w-4 shrink-0" />
            {!compact && <span>Sign Out</span>}
          </button>
        </div>
      </div>
    );
  };

  return (
    <>
      <aside
        className={`hidden lg:block fixed inset-y-0 left-0 z-40 h-screen transition-all duration-300 ${
          collapsed ? "w-[80px]" : "w-[272px]"
        }`}
      >
        {sidebarContent(false)}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm" onClick={onCloseMobile} aria-hidden="true" />
          <aside className="bgx-slide fixed inset-y-0 left-0 z-10 h-screen w-[280px] max-w-[85vw] shadow-2xl">
            {sidebarContent(true)}
          </aside>
        </div>
      )}
    </>
  );
}