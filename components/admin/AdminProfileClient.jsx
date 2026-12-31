"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { UserCog, KeyRound, Save, Loader2, ShieldCheck } from "lucide-react";
import AdminCard from "./AdminCard";
import { useAdmin } from "./AdminThemeContext";
import { extractApiError, updateAdminProfile } from "@/services/adminApi";

export default function AdminProfileClient({ initialProfile }) {
  const router = useRouter();
  const { theme, showToast } = useAdmin();
  const isDark = theme === "dark";

  const [name, setName] = useState(initialProfile?.name || "");
  const [email, setEmail] = useState(initialProfile?.email || "");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [saving, setSaving] = useState(false);

  const isEnvAdmin = initialProfile?.id === "env-admin";

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    try {
      await updateAdminProfile({
        name,
        email,
        ...(newPassword ? { currentPassword, newPassword } : {}),
      });
      setCurrentPassword("");
      setNewPassword("");
      showToast("Administrator profile updated.");
      router.refresh();
    } catch (err) {
      showToast(extractApiError(err, "Failed to update profile."), "error");
    } finally {
      setSaving(false);
    }
  }

  const inputClass = `w-full rounded-xl border px-3.5 py-2.5 text-xs outline-none transition-colors ${
    isDark
      ? "border-slate-700 bg-slate-900 text-white focus:border-cyan-400"
      : "border-slate-200 bg-slate-50 text-slate-900 focus:border-blue-500 focus:bg-white"
  }`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <AdminCard
        title="My Administrator Profile"
        subtitle="Account identity and institutional role"
        className="lg:col-span-5"
      >
        <div className="flex flex-col items-center text-center py-4 space-y-3">
          <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-blue-600 to-cyan-500 text-3xl font-black text-white shadow-xl shadow-blue-600/25">
            {initialProfile?.name?.charAt(0)?.toUpperCase() || "A"}
          </div>
          <div>
            <h3 className="text-lg font-extrabold">{initialProfile?.name}</h3>
            <p className="text-xs text-slate-400 font-mono">
              @{initialProfile?.username}
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/15 px-3.5 py-1 text-xs font-bold text-blue-500">
            <ShieldCheck className="h-3.5 w-3.5" />
            {initialProfile?.role}
          </span>
        </div>
      </AdminCard>

      <AdminCard
        title="Update Details & Password"
        subtitle="Changes are validated on the server and refresh your HTTP-only session"
        className="lg:col-span-7"
        action={<UserCog className="h-4 w-4 text-blue-500" />}
      >
        {isEnvAdmin ? (
          <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs text-amber-500 leading-relaxed">
            You are signed in with a server environment administrator account (
            <code>ADMIN_USERNAME</code>). Update credentials directly in your
            server environment variables.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="mb-1.5 block text-xs font-bold">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold">
                  Institutional Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="pt-3 border-t border-slate-200/70 dark:border-slate-800">
              <p className="mb-3 flex items-center gap-1.5 text-xs font-extrabold text-blue-500">
                <KeyRound className="h-3.5 w-3.5" />
                Change Password (optional)
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="mb-1.5 block text-xs font-bold">
                    Current Password
                  </label>
                  <input
                    type="password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    placeholder="Required only if changing password"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold">
                    New Password (min. 8 chars)
                  </label>
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Leave blank to keep current"
                    className={inputClass}
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-2.5 text-xs font-bold text-white shadow-md disabled:opacity-60 cursor-pointer"
              >
                {saving ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Save className="h-3.5 w-3.5" />
                )}
                Save Profile
              </button>
            </div>
          </form>
        )}
      </AdminCard>
    </div>
  );
}

