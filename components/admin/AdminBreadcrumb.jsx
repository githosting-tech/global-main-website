"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Home } from "lucide-react";
import { findNavMeta } from "@/lib/admin/adminNavigation";

export default function AdminBreadcrumb() {
  const pathname = usePathname() || "/admin";
  const meta = findNavMeta(pathname);

  return (
    <nav aria-label="Admin Breadcrumb" className="flex items-center gap-1 text-[11px] font-medium text-slate-400">
      <Link href="/admin" className="inline-flex items-center gap-1 rounded-md px-1 transition-colors hover:bg-cyan-400/10 hover:text-cyan-300">
        <Home className="h-3 w-3 text-cyan-400" />
        <span>Admin</span>
      </Link>
      {meta && meta.href !== "/admin" ? (
        <>
          <ChevronRight className="h-3 w-3 opacity-50" />
          <span className="hidden sm:inline">{meta.group}</span>
          <ChevronRight className="hidden sm:inline h-3 w-3 opacity-50" />
          <span className="rounded-full bg-cyan-400/15 px-2 font-bold text-cyan-300">{meta.title}</span>
        </>
      ) : (
        <>
          <ChevronRight className="h-3 w-3 opacity-50" />
          <span className="text-slate-300/90">Dashboard</span>
        </>
      )}
    </nav>
  );
}