"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, Search, Sun, Moon, ExternalLink, LogOut, UserCog, ChevronDown, Settings } from "lucide-react";
import { flatAdminNavItems, findNavMeta } from "@/lib/admin/adminNavigation";
import { logoutAdmin } from "@/services/adminApi";
import { useAdmin } from "./AdminThemeContext";
import AdminBreadcrumb from "./AdminBreadcrumb";

export default function AdminHeader({ onOpenMobile }) {
  const pathname = usePathname() || "/admin";
  const router = useRouter();
  const { theme, toggleTheme, user, showToast } = useAdmin();
  const isDark = theme === "dark";

  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const searchRef = useRef(null);
  const searchInputRef = useRef(null);
  const menuRef = useRef(null);
  const meta = findNavMeta(pathname);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) setSearchFocused(false);
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false);
    };
    const handleShortcut = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
        setSearchFocused(true);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleShortcut);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleShortcut);
    };
  }, []);

  const searchResults = searchQuery.trim()
    ? flatAdminNavItems.filter(
        (item) =>
          (!item.requiresSuperAdmin || user?.role === "Super Admin") &&
          (item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.group.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : [];

  async function handleLogout() {
    setMenuOpen(false);
    await logoutAdmin().catch(() => {});
    showToast("Signed out successfully.", "info");
    router.replace("/login");
    router.refresh();
  }

  const chip = isDark
    ? "border-cyan-400/25 bg-[#08152B]/80 text-slate-200 hover:border-cyan-300/60 hover:shadow-[0_0_16px_-6px_rgba(34,211,238,0.45)]"
    : "border-sky-200/80 bg-white text-slate-700 hover:border-cyan-500";
  const panel = isDark
    ? "border-cyan-400/30 bg-[#07152B]/98 text-slate-100 shadow-[0_24px_60px_-16px_rgba(0,0,0,0.85),0_0_24px_-12px_rgba(34,211,238,0.35)]"
    : "border-sky-200 bg-white text-slate-900";
  const row = isDark ? "hover:bg-cyan-400/10" : "hover:bg-sky-50";

  return (
    <header className={`sticky top-0 z-30 backdrop-blur-2xl ${isDark ? "bg-[#040D1E]/75 text-slate-100" : "bg-white/75 text-slate-900"}`}>
      <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6 lg:px-7">
        <div className="flex items-center gap-3 min-w-0">
          <button type="button" onClick={onOpenMobile} aria-label="Open admin sidebar" className={`lg:hidden flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border cursor-pointer ${chip}`}>
            <Menu className="h-5 w-5" />
          </button>
          <div className="min-w-0">
            <AdminBreadcrumb />
            <h1 className="truncate text-base sm:text-[19px] font-black tracking-tight">{meta?.title || "Dashboard"}</h1>
          </div>
        </div>

        <div ref={searchRef} className="relative hidden md:block w-full max-w-sm lg:max-w-md">
          <div className={`flex items-center gap-2.5 rounded-full border px-4 py-2 text-xs transition-all focus-within:ring-4 focus-within:ring-cyan-500/20 ${isDark ? "focus-within:border-cyan-300/70" : "focus-within:border-cyan-500"} ${chip}`}>
            <Search className="h-4 w-4 shrink-0 text-cyan-400" />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onFocus={() => setSearchFocused(true)}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSearchFocused(true);
              }}
              placeholder="Jump to module (e.g. Faculty, Fees, Gallery)..."
              className="w-full bg-transparent outline-none placeholder-slate-400"
            />
            <kbd className={`hidden lg:inline-flex shrink-0 items-center rounded-md border px-1.5 py-0.5 text-[10px] font-semibold tracking-tight ${isDark ? "border-cyan-400/25 bg-white/[0.04] text-slate-400" : "border-slate-200 bg-slate-100 text-slate-500"}`}>
              Ctrl + K
            </kbd>
          </div>

          {searchFocused && searchQuery.trim() && (
            <div className={`bgx-rise absolute inset-x-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border shadow-2xl ${panel}`}>
              {searchResults.length === 0 ? (
                <p className="px-4 py-3 text-xs text-slate-400">No matching admin module found.</p>
              ) : (
                <ul className="max-h-72 overflow-y-auto p-1.5">
                  {searchResults.slice(0, 6).map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => {
                          setSearchFocused(false);
                          setSearchQuery("");
                        }}
                        className={`block rounded-xl px-3 py-2 transition-all hover:pl-4 ${row}`}
                      >
                        <p className="text-xs font-bold">{item.title}</p>
                        <p className="truncate text-[11px] text-slate-400">{item.group} • {item.description}</p>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button type="button" onClick={toggleTheme} aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"} className={`group inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-xs font-semibold transition cursor-pointer ${chip}`}>
            {isDark ? (
              <>
                <Sun className="h-4 w-4 text-amber-400 transition-transform duration-500 group-hover:rotate-180" />
                <span className="hidden sm:inline">Light</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 text-indigo-600 transition-transform duration-500 group-hover:-rotate-45" />
                <span className="hidden sm:inline">Dark</span>
              </>
            )}
          </button>

          <Link href="/" target="_blank" rel="noopener noreferrer" className={`hidden sm:inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-bold transition hover:-translate-y-0.5 ${isDark ? "border-cyan-400/35 bg-gradient-to-r from-cyan-500/20 to-sky-500/20 text-cyan-200 shadow-[0_0_20px_-8px_rgba(34,211,238,0.6)] hover:border-cyan-300/70 hover:text-white" : "border-cyan-500/20 bg-gradient-to-r from-cyan-500 to-sky-600 text-white shadow-lg shadow-cyan-500/25"}`}>
            <span>Public Site</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>

          <div ref={menuRef} className="relative">
            <button type="button" onClick={() => setMenuOpen((v) => !v)} className={`flex items-center gap-2.5 rounded-full border p-1 pr-3 text-left transition cursor-pointer ${chip}`}>
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-sky-500 text-xs font-black text-[#041020] shadow-[0_0_12px_rgba(34,211,238,0.5)]">
                {user?.name?.charAt(0)?.toUpperCase() || "A"}
              </div>
              <div className="hidden xl:block">
                <p className="text-xs font-bold leading-tight">{user?.name || "Admin"}</p>
                <p className="text-[10px] font-semibold text-cyan-400">{user?.role || "Administrator"}</p>
              </div>
              <ChevronDown className={`h-3.5 w-3.5 text-slate-400 transition-transform ${menuOpen ? "rotate-180" : ""}`} />
            </button>

            {menuOpen && (
              <div className={`bgx-rise absolute right-0 top-full z-50 mt-2 w-56 overflow-hidden rounded-2xl border shadow-2xl ${panel}`}>
                <div className="bgx-line h-1" />
                <div className="px-4 py-3">
                  <p className="truncate text-xs font-bold">{user?.name}</p>
                  <p className="truncate text-[11px] text-slate-400">{user?.email || user?.username}</p>
                </div>
                <div className="space-y-0.5 p-1.5 text-xs">
                  <Link href="/admin/profile" onClick={() => setMenuOpen(false)} className={`flex items-center gap-2.5 rounded-xl px-3 py-2 font-medium ${row}`}>
                    <UserCog className="h-4 w-4 text-indigo-500" />
                    My Profile &amp; Password
                  </Link>
                  <Link href="/admin/settings" onClick={() => setMenuOpen(false)} className={`flex items-center gap-2.5 rounded-xl px-3 py-2 font-medium ${row}`}>
                    <Settings className="h-4 w-4 text-cyan-500" />
                    Portal Settings
                  </Link>
                  <button type="button" onClick={handleLogout} className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 font-semibold text-rose-500 hover:bg-rose-500/10 cursor-pointer">
                    <LogOut className="h-4 w-4" />
                    Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="bgx-line h-px opacity-70" />
    </header>
  );
}