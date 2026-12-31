"use client";

import Link from "next/link";
import { UserCheck, Database, ArrowRight, ShieldAlert } from "lucide-react";
import AdminCard from "@/components/admin/AdminCard";
import { useAdmin } from "@/components/admin/AdminThemeContext";

export default function AdminStudentsUnconfiguredPage() {
  const { theme } = useAdmin();
  const isDark = theme === "dark";

  return (
    <div className="space-y-6">
      <AdminCard
        title="Student Records Module — Not Yet Configured"
        subtitle="No student enrollment database or Student Information System (SIS) exists in the current BGIEM website."
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div
              className={`flex items-start gap-3 rounded-2xl border p-4 ${
                isDark
                  ? "border-amber-500/30 bg-amber-500/10 text-amber-200"
                  : "border-amber-200 bg-amber-50 text-amber-900"
              }`}
            >
              <ShieldAlert className="h-5 w-5 shrink-0 text-amber-500 mt-0.5" />
              <div className="text-xs leading-relaxed">
                <p className="font-bold">Zero Fake Student Records</p>
                <p className="mt-1">
                  Per institutional data integrity requirements, this module
                  does not display fabricated student names, fake enrollment
                  numbers, or simulated attendance statistics.
                </p>
              </div>
            </div>

            <div className="space-y-2 text-xs leading-relaxed">
              <p className="font-bold text-sm">
                Required Backend / Database Infrastructure to Enable Students:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-slate-500 dark:text-slate-400">
                <li>
                  <strong>Database Table / Collection:</strong>{" "}
                  <code>students</code> (enrollmentNo, rollNo, fullName,
                  departmentId, courseId, semester, batchYear, status).
                </li>
                <li>
                  <strong>ERP / RGPV Sync API:</strong> Secure server endpoints
                  for student onboarding, semester promotion, and attendance.
                </li>
                <li>
                  <strong>Privacy &amp; Role Access:</strong> Student PII
                  encryption and role-based access controls.
                </li>
              </ul>
            </div>
          </div>

          <div
            className={`lg:col-span-5 rounded-2xl border p-5 space-y-3 ${
              isDark
                ? "border-slate-800 bg-slate-900/70"
                : "border-slate-200 bg-slate-50"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/15 text-blue-500">
                <Database className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-extrabold">Available Related Modules</p>
                <p className="text-[11px] text-slate-400">
                  Manage active institutional data today
                </p>
              </div>
            </div>

            <div className="space-y-2 pt-2">
              {[
                { label: "Courses & Approved Intake", href: "/admin/courses" },
                { label: "Admissions & Counseling", href: "/admin/admissions" },
                { label: "Student Verification", href: "/admin/student-verification" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs font-bold transition-colors ${
                    isDark
                      ? "border-slate-700 bg-slate-800/70 hover:border-cyan-400/50"
                      : "border-slate-200 bg-white hover:border-blue-400 hover:text-blue-600"
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    <UserCheck className="h-3.5 w-3.5 text-cyan-500" />
                    {link.label}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </AdminCard>
    </div>
  );
}

