"use client";

import { useState } from "react";
import { ShieldCheck, Plus, Trash2, Power, KeyRound, X, Loader2 } from "lucide-react";
import AdminCard from "./AdminCard";
import AdminModalPortal from "./AdminModalPortal";
import { useAdmin } from "./AdminThemeContext";
import {
  createAdminUser,
  deleteAdminUser,
  extractApiError,
  updateAdminUser,
} from "@/services/adminApi";

export default function AdminUsersClient({
  initialUsers = [],
  canManage = false,
  currentUserId,
}) {
  const { theme, showToast } = useAdmin();
  const isDark = theme === "dark";

  const [users, setUsers] = useState(initialUsers);
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Admin");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleCreateUser(e) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const created = await createAdminUser({ name, username, email, role, password });
      setUsers((prev) => [...prev, created]);
      setModalOpen(false);
      setName("");
      setUsername("");
      setEmail("");
      setRole("Admin");
      setPassword("");
      showToast(`Administrator ${created.name} created in MySQL.`);
    } catch (err) {
      setError(extractApiError(err, "Failed to create administrator."));
    } finally {
      setSubmitting(false);
    }
  }

  async function toggleActive(u) {
    try {
      const updated = await updateAdminUser({ id: u.id, active: !u.active });
      setUsers((prev) => prev.map((x) => (x.id === u.id ? updated : x)));
      showToast(
        `${updated.name} ${updated.active ? "activated" : "deactivated"}.`
      );
    } catch (err) {
      showToast(extractApiError(err, "Unable to update status."), "error");
    }
  }

  async function handleDeleteUser(u) {
    if (!window.confirm(`Remove administrator account "${u.name}" permanently?`)) {
      return;
    }
    try {
      await deleteAdminUser(u.id);
      setUsers((prev) => prev.filter((x) => x.id !== u.id));
      showToast(`Removed administrator ${u.name}.`, "info");
    } catch (err) {
      showToast(extractApiError(err, "Failed to delete admin user."), "error");
    }
  }

  const inputClass = `w-full rounded-xl border px-3 py-2.5 text-xs outline-none ${
    isDark
      ? "border-slate-700 bg-slate-900 text-white focus:border-cyan-400"
      : "border-slate-200 bg-slate-50 text-slate-900 focus:border-blue-500 focus:bg-white"
  }`;

  return (
    <div className="space-y-6">
      <AdminCard
        title="Administrator Accounts"
        subtitle="Manage role-verified BGIEM admin users stored with salted scrypt password hashes."
        action={
          canManage && (
            <button
              type="button"
              onClick={() => {
                setError("");
                setModalOpen(true);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-2 text-xs font-bold text-white shadow-md cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Add Admin User
            </button>
          )
        }
      >
        {!canManage && (
          <div className="mb-4 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs text-amber-500 font-medium">
            Read-only view: Only a <strong>Super Admin</strong> can create,
            deactivate, or delete administrator accounts.
          </div>
        )}

        {users.length === 0 ? (
          <p className="py-8 text-center text-xs text-slate-400">
            Currently authenticated via server environment configuration.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead
                className={`border-b text-[11px] font-bold uppercase tracking-wider ${
                  isDark
                    ? "border-slate-800 text-slate-400"
                    : "border-slate-100 text-slate-500"
                }`}
              >
                <tr>
                  <th className="py-3 pr-4">Administrator</th>
                  <th className="py-3 px-4">Username</th>
                  <th className="py-3 px-4">Role</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Last Login</th>
                  {canManage && <th className="py-3 pl-4 text-right">Actions</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {users.map((u) => (
                  <tr key={u.id}>
                    <td className="py-3.5 pr-4">
                      <p className="font-bold">{u.name}</p>
                      <p className="text-[11px] text-slate-400">{u.email}</p>
                    </td>
                    <td className="py-3.5 px-4 font-mono">{u.username}</td>
                    <td className="py-3.5 px-4">
                      <span className="inline-flex items-center gap-1 rounded-full bg-blue-500/10 px-2.5 py-0.5 text-[11px] font-bold text-blue-500">
                        <ShieldCheck className="h-3 w-3" /> {u.role}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                          u.active
                            ? "bg-emerald-500/15 text-emerald-500"
                            : "bg-rose-500/15 text-rose-500"
                        }`}
                      >
                        {u.active ? "Active" : "Disabled"}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-slate-400">
                      {u.lastLoginAt
                        ? new Date(u.lastLoginAt).toLocaleString()
                        : "Never"}
                    </td>
                    {canManage && (
                      <td className="py-3.5 pl-4 text-right whitespace-nowrap">
                        {u.id === currentUserId ? (
                          <span className="text-[11px] font-semibold text-cyan-500">
                            Current Session
                          </span>
                        ) : (
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => toggleActive(u)}
                              title={u.active ? "Disable account" : "Enable account"}
                              className="rounded-lg p-1.5 text-amber-500 hover:bg-amber-500/10 cursor-pointer"
                            >
                              <Power className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteUser(u)}
                              title="Remove account"
                              className="rounded-lg p-1.5 text-rose-500 hover:bg-rose-500/10 cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        )}
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </AdminCard>

      <AdminModalPortal
        open={modalOpen}
        onClose={() => !submitting && setModalOpen(false)}
      >
        <div
          className={`bgx-modal-pop w-full max-w-md max-h-[90vh] overflow-y-auto admin-modal-scroll rounded-[24px] border p-6 shadow-2xl ${
            isDark
              ? "border-cyan-400/35 bg-[#07152B] text-slate-100"
              : "border-slate-200 bg-white text-slate-900"
          }`}
        >
            <div className="flex items-center justify-between pb-3 border-b border-slate-200/70 dark:border-slate-800">
              <h3 className="text-base font-extrabold flex items-center gap-2">
                <KeyRound className="h-4 w-4 text-blue-500" />
                Add Administrator
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-500/10 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {error && (
              <p className="mt-3 rounded-xl bg-rose-500/10 px-3 py-2 text-xs font-medium text-rose-500">
                {error}
              </p>
            )}

            <form onSubmit={handleCreateUser} className="mt-4 space-y-3.5">
              <div>
                <label className="mb-1 block text-xs font-bold">Full Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-bold">Username</label>
                  <input
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold">Role</label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className={inputClass}
                  >
                    <option value="Super Admin">Super Admin</option>
                    <option value="Admin">Admin</option>
                    <option value="Editor">Editor</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold">Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold">
                  Password (min. 8 characters)
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-slate-300 dark:border-slate-700 px-4 py-2 text-xs font-bold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-2 text-xs font-bold text-white cursor-pointer"
                >
                  {submitting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                  Create Account
                </button>
              </div>
            </form>
        </div>
      </AdminModalPortal>
    </div>
  );
}

