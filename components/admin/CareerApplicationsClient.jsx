"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  FolderOpen,
  FileText,
  Image as ImageIcon,
  Download,
  Eye,
  Pencil,
  Trash2,
  Plus,
  RefreshCw,
  Search,
  Filter,
  Phone,
  CalendarDays,
  GraduationCap,
  Briefcase,
  MapPin,
  Users,
  Files,
  MailCheck,
  Award,
  LayoutGrid,
  Table2,
  X,
  AlertTriangle,
  Loader2,
} from "lucide-react";
import { useAdmin } from "./AdminThemeContext";
import AdminModalPortal from "./AdminModalPortal";
import DocumentPreviewModal from "./DocumentPreviewModal";
import DataTable from "./DataTable";
import FileUploadField from "./FileUploadField";
import {
  createCollectionRecord,
  deleteCollectionRecord,
  extractApiError,
  fetchCollection,
  updateCollectionRecord,
} from "@/services/adminApi";
import { formatFileSize } from "@/lib/admin/mediaConfig";

function StatusBadge({ status }) {
  const s = String(status || "pending").toLowerCase();
  const cls =
    s === "sent"
      ? "bg-emerald-500/15 text-emerald-400 border-emerald-400/30"
      : s === "failed"
      ? "bg-rose-500/15 text-rose-400 border-rose-400/30"
      : "bg-amber-500/15 text-amber-400 border-amber-400/30";
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${cls}`}
    >
      {s}
    </span>
  );
}

function getFileTypeBadge(meta) {
  if (!meta) return "FILE";
  if (meta.isPdf) return "PDF";
  if (meta.contentType) {
    const ext = meta.contentType.split("/")[1] || "";
    return ext.replace("jpeg", "JPG").toUpperCase() || "FILE";
  }
  const match = meta.filename?.match(/\.([a-z0-9]+)$/i);
  return match ? match[1].toUpperCase() : "FILE";
}

export default function CareerApplicationsClient({
  initialItems = [],
  positions = [],
}) {
  const router = useRouter();
  const { theme, showToast } = useAdmin();
  const isDark = theme === "dark";

  const formFields = useMemo(
    () => [
      { name: "name", label: "Applicant Name", required: true },
      { name: "dob", label: "Date of Birth", type: "date", required: true },
      { name: "contact", label: "Contact Number", required: true },
      {
        name: "positionApplied",
        label: "Position Applied",
        type: "select",
        required: true,
        options: positions,
      },
      {
        name: "qualification",
        label: "Highest Qualification",
        required: true,
      },
      { name: "currentEmployment", label: "Current Employment" },
      {
        name: "experienceMonths",
        label: "Experience (Months)",
        type: "number",
        defaultValue: "0",
      },
      {
        name: "emailStatus",
        label: "Email Status",
        type: "select",
        defaultValue: "pending",
        options: ["pending", "sent", "failed"],
      },
      {
        name: "address",
        label: "Address",
        type: "textarea",
        required: true,
        fullWidth: true,
      },
      {
        name: "resume",
        label: "Resume / CV (PDF / DOC / DOCX)",
        type: "file-upload",
        folder: "career-applications",
        fullWidth: true,
      },
      {
        name: "emailError",
        label: "Email Error (if any)",
        type: "textarea",
        fullWidth: true,
      },
    ],
    [positions]
  );

  const [items, setItems] = useState(initialItems);
  const [viewMode, setViewMode] = useState("folders"); // "folders" | "table"
  const [query, setQuery] = useState("");
  const [emailFilter, setEmailFilter] = useState("ALL");
  const [positionFilter, setPositionFilter] = useState("ALL");
  const [refreshing, setRefreshing] = useState(false);
  const [loadError, setLoadError] = useState("");

  const [previewDoc, setPreviewDoc] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingRow, setEditingRow] = useState(null);
  const [formValues, setFormValues] = useState({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [viewingRow, setViewingRow] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((r) => {
      if (emailFilter !== "ALL" && r.emailStatus !== emailFilter) return false;
      if (positionFilter !== "ALL" && r.positionApplied !== positionFilter)
        return false;
      if (!q) return true;
      return [
        r.name,
        r.contact,
        r.positionApplied,
        r.qualification,
        r.currentEmployment,
        r.address,
        r.emailStatus,
        r.resumeMeta?.filename,
      ].some((v) => String(v || "").toLowerCase().includes(q));
    });
  }, [items, query, emailFilter, positionFilter]);

  const stats = useMemo(() => {
    let resumes = 0;
    let pdfs = 0;
    let experienced = 0;
    let sent = 0;
    for (const r of items) {
      if (Number(r.experienceMonths) > 0) experienced += 1;
      if (r.emailStatus === "sent") sent += 1;
      if (r.resumeMeta) {
        resumes += 1;
        if (r.resumeMeta.isPdf) pdfs += 1;
      }
    }
    return { total: items.length, resumes, pdfs, experienced, sent };
  }, [items]);

  async function handleRefresh() {
    setRefreshing(true);
    setLoadError("");
    try {
      const latest = await fetchCollection("careerApplications");
      setItems(latest);
      router.refresh();
      showToast("Career applications synced with MySQL.", "info");
    } catch (err) {
      const msg = extractApiError(err, "Unable to refresh applications.");
      setLoadError(msg);
      showToast(msg, "error");
    } finally {
      setRefreshing(false);
    }
  }

  async function handleCreate(payload) {
    try {
      const created = await createCollectionRecord("careerApplications", payload);
      if (created) setItems((prev) => [created, ...prev]);
      else setItems(await fetchCollection("careerApplications"));
      router.refresh();
    } catch (err) {
      throw new Error(extractApiError(err, "Failed to create application."));
    }
  }

  async function handleUpdate(payload) {
    try {
      const updated = await updateCollectionRecord("careerApplications", payload);
      if (updated) {
        setItems((prev) =>
          prev.map((row) => (String(row.id) === String(updated.id) ? updated : row))
        );
      }
      router.refresh();
    } catch (err) {
      throw new Error(extractApiError(err, "Failed to update application."));
    }
  }

  async function handleDelete(row) {
    try {
      await deleteCollectionRecord("careerApplications", row.id);
      setItems((prev) => prev.filter((r) => String(r.id) !== String(row.id)));
      router.refresh();
    } catch (err) {
      throw new Error(extractApiError(err, "Failed to delete application."));
    }
  }

  function openAddModal() {
    const defaults = {};
    formFields.forEach((f) => {
      defaults[f.name] = f.defaultValue ?? "";
    });
    setEditingRow(null);
    setFormValues(defaults);
    setFormError("");
    setModalOpen(true);
  }

  function openEditModal(row) {
    const initial = {};
    formFields.forEach((f) => {
      initial[f.name] = row[f.name] ?? "";
    });
    setEditingRow(row);
    setFormValues(initial);
    setFormError("");
    setModalOpen(true);
  }

  async function handleFormSubmit(e) {
    e.preventDefault();
    setFormError("");
    for (const f of formFields) {
      if (f.required && !String(formValues[f.name] ?? "").trim()) {
        setFormError(`${f.label} is required.`);
        return;
      }
    }
    setSubmitting(true);
    try {
      if (editingRow) {
        await handleUpdate({ ...editingRow, ...formValues });
        showToast("Application updated successfully.");
      } else {
        await handleCreate(formValues);
        showToast("New application added.");
      }
      setModalOpen(false);
    } catch (err) {
      setFormError(err?.message || "Operation failed.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleConfirmDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await handleDelete(deleteTarget);
      showToast("Application removed from MySQL.", "info");
      setDeleteTarget(null);
    } catch (err) {
      showToast(err?.message || "Delete failed.", "error");
    } finally {
      setDeleting(false);
    }
  }

  const cardCls = isDark
    ? "border-cyan-400/25 bg-gradient-to-b from-[#0A1931]/92 to-[#051022]/95 text-slate-100 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.88),0_0_24px_-14px_rgba(34,211,238,0.28)]"
    : "border-sky-200/80 bg-white text-slate-900 shadow-sm";

  const chipCls = isDark
    ? "border-cyan-400/25 bg-[#061224]/80 text-slate-200 focus-within:border-cyan-300/70"
    : "border-slate-200 bg-slate-50 text-slate-700 focus-within:border-cyan-500 focus-within:bg-white";

  const fieldCls = `w-full rounded-xl border px-3.5 py-2.5 text-[13px] outline-none transition-all duration-200 focus:ring-4 focus:ring-cyan-500/15 ${
    isDark
      ? "border-cyan-400/25 bg-[#041022] text-white placeholder-slate-500 hover:border-cyan-400/45 focus:border-cyan-300"
      : "border-slate-300/80 bg-slate-50/70 text-slate-900 placeholder-slate-400 hover:border-slate-400 focus:border-cyan-500 focus:bg-white"
  }`;

  return (
    <div className="space-y-5">
      <div
        className={`flex items-start gap-2.5 rounded-2xl border px-4 py-3 text-xs ${
          isDark
            ? "border-cyan-400/30 bg-cyan-500/10 text-cyan-200"
            : "border-sky-200 bg-sky-50/90 text-sky-900"
        }`}
      >
        <FolderOpen className="h-4 w-4 shrink-0 text-cyan-400 mt-0.5" />
        <span>
          <strong>Live Database &amp; Folder Sync:</strong> Applications and
          resume folders are pulled directly from MySQL{" "}
          <code>career_applications</code> and private storage (
          <code>career-applications/...</code>).
        </span>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: "Total Applications",
            value: stats.total,
            sub: "career_applications rows",
            icon: Users,
            grad: "from-cyan-500 to-blue-600",
            border: "border-cyan-400/40",
          },
          {
            label: "Resume Folders",
            value: `${stats.resumes} Files`,
            sub: `${stats.pdfs} PDFs stored`,
            icon: Files,
            grad: "from-violet-500 to-purple-600",
            border: "border-violet-400/40",
          },
          {
            label: "Experienced",
            value: stats.experienced,
            sub: "Experience > 0 months",
            icon: Award,
            grad: "from-amber-500 to-orange-500",
            border: "border-amber-400/40",
          },
          {
            label: "Emails Sent",
            value: `${stats.sent} / ${stats.total}`,
            sub: "Confirmed notifications",
            icon: MailCheck,
            grad: "from-emerald-500 to-teal-500",
            border: "border-emerald-400/40",
          },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className={`rounded-2xl border p-4 backdrop-blur-xl ${
                isDark
                  ? `${kpi.border} bg-[#08162B]/90`
                  : "border-slate-200 bg-white shadow-sm"
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${kpi.grad} text-white shadow-lg`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xl font-black tabular-nums leading-none">
                    {kpi.value}
                  </p>
                  <p
                    className={`mt-1 text-xs font-bold truncate ${
                      isDark ? "text-slate-200" : "text-slate-700"
                    }`}
                  >
                    {kpi.label}
                  </p>
                  <p className="text-[10px] text-slate-400 truncate">{kpi.sub}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Controls */}
      <div
        className={`flex flex-col lg:flex-row lg:items-center justify-between gap-3 rounded-2xl border p-3.5 backdrop-blur-xl ${cardCls}`}
      >
        <div
          className={`inline-flex rounded-xl border p-1 self-start ${
            isDark
              ? "border-cyan-400/20 bg-[#051022]"
              : "border-slate-200 bg-slate-100"
          }`}
        >
          <button
            type="button"
            onClick={() => setViewMode("folders")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
              viewMode === "folders"
                ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow"
                : "text-slate-400 hover:text-cyan-400"
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            Resume Folders ({filtered.length})
          </button>
          <button
            type="button"
            onClick={() => setViewMode("table")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
              viewMode === "table"
                ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow"
                : "text-slate-400 hover:text-cyan-400"
            }`}
          >
            <Table2 className="h-3.5 w-3.5" />
            All Fields Table
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {viewMode === "folders" && (
            <>
              <div
                className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-xs w-full sm:w-auto sm:min-w-[200px] ${chipCls}`}
              >
                <Search className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search applicant, role, resume..."
                  className="w-full bg-transparent outline-none placeholder-slate-400"
                />
              </div>

              <div className="relative flex items-center">
                <Filter className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-slate-400" />
                <select
                  aria-label="Filter by email status"
                  value={emailFilter}
                  onChange={(e) => setEmailFilter(e.target.value)}
                  className={`rounded-xl border pl-8 pr-3 py-2 text-xs font-semibold outline-none cursor-pointer ${chipCls}`}
                >
                  <option value="ALL">All Emails</option>
                  <option value="pending">pending</option>
                  <option value="sent">sent</option>
                  <option value="failed">failed</option>
                </select>
              </div>

              <select
                aria-label="Filter by position"
                value={positionFilter}
                onChange={(e) => setPositionFilter(e.target.value)}
                className={`rounded-xl border px-3 py-2 text-xs font-semibold outline-none cursor-pointer ${chipCls}`}
              >
                <option value="ALL">All Positions</option>
                {positions.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </>
          )}

          <button
            type="button"
            onClick={handleRefresh}
            disabled={refreshing}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition cursor-pointer disabled:opacity-60 ${chipCls}`}
          >
            <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`} />
            <span className="hidden sm:inline">Refresh</span>
          </button>

          <button
            type="button"
            onClick={openAddModal}
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 px-4 py-2 text-xs font-bold text-white shadow-[0_0_20px_-4px_rgba(34,211,238,0.55)] hover:opacity-95 transition cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            Add Application
          </button>
        </div>
      </div>

      {loadError && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-rose-500/35 bg-rose-500/10 px-4 py-3 text-xs text-rose-400">
          <span>{loadError}</span>
          <button
            type="button"
            onClick={handleRefresh}
            className="rounded-lg bg-rose-600 px-3 py-1.5 text-[11px] font-bold text-white cursor-pointer"
          >
            Retry
          </button>
        </div>
      )}

      {viewMode === "folders" ? (
        filtered.length === 0 ? (
          <div className={`rounded-2xl border p-12 text-center ${cardCls}`}>
            <FolderOpen className="mx-auto h-10 w-10 text-slate-400 mb-2" />
            <p className="text-sm font-bold">No career application folders found.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
            {filtered.map((rec) => {
              const meta = rec.resumeMeta;
              const FileIcon = meta?.isImage ? ImageIcon : FileText;
              const badge = getFileTypeBadge(meta);
              return (
                <article
                  key={rec.id}
                  className={`flex flex-col rounded-[24px] border overflow-hidden backdrop-blur-xl transition-all duration-300 hover:border-cyan-300/55 ${cardCls}`}
                >
                  <div
                    className={`flex flex-wrap items-start justify-between gap-3 border-b px-5 py-4 ${
                      isDark
                        ? "border-cyan-400/15 bg-[#081A33]/70"
                        : "border-slate-100 bg-slate-50/80"
                    }`}
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 text-white shadow-lg">
                        <FolderOpen className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="truncate text-sm sm:text-base font-extrabold">
                            {rec.name}
                          </h3>
                          <StatusBadge status={rec.emailStatus} />
                        </div>
                        <p className="mt-0.5 text-xs font-semibold text-cyan-400 truncate">
                          {rec.positionApplied}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => setViewingRow(rec)}
                        title="View all fields"
                        className={`rounded-lg p-1.5 transition cursor-pointer ${
                          isDark
                            ? "text-slate-300 hover:bg-white/10"
                            : "text-slate-600 hover:bg-slate-200/70"
                        }`}
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => openEditModal(rec)}
                        title="Edit application"
                        className={`rounded-lg p-1.5 transition cursor-pointer ${
                          isDark
                            ? "text-cyan-400 hover:bg-cyan-500/15"
                            : "text-blue-600 hover:bg-blue-50"
                        }`}
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(rec)}
                        title="Delete application"
                        className="rounded-lg p-1.5 text-rose-500 hover:bg-rose-500/10 transition cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {/* Applicant Summary Fields */}
                  <div className="grid grid-cols-1 min-[420px]:grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-2.5 px-5 py-4 text-xs">
                    <div className="flex items-center gap-2 min-w-0">
                      <Phone className="h-3.5 w-3.5 shrink-0 text-cyan-400" />
                      <span className="truncate font-semibold">{rec.contact || "—"}</span>
                    </div>
                    <div className="flex items-center gap-2 min-w-0">
                      <CalendarDays className="h-3.5 w-3.5 shrink-0 text-cyan-400" />
                      <span className="truncate">DOB: {rec.dob || "—"}</span>
                    </div>
                    <div className="flex items-center gap-2 min-w-0">
                      <GraduationCap className="h-3.5 w-3.5 shrink-0 text-cyan-400" />
                      <span className="truncate">{rec.qualification || "—"}</span>
                    </div>
                    <div className="flex items-center gap-2 min-w-0">
                      <Briefcase className="h-3.5 w-3.5 shrink-0 text-cyan-400" />
                      <span className="truncate">{rec.currentEmployment || "—"}</span>
                    </div>
                    <div className="min-w-0">
                      <span className="text-slate-400">Experience: </span>
                      <span className="font-semibold">{rec.experienceMonths || 0} mo</span>
                    </div>
                    <div className="col-span-2 sm:col-span-3 flex items-start gap-2 text-[11px] text-slate-400">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-cyan-400 mt-0.5" />
                      <span className="line-clamp-2">{rec.address || "—"}</span>
                    </div>
                  </div>

                  {/* Resume Folder Slot */}
                  <div
                    className={`mt-auto border-t px-5 py-4 space-y-2 ${
                      isDark
                        ? "border-cyan-400/15 bg-[#051123]/60"
                        : "border-slate-100 bg-slate-50/50"
                    }`}
                  >
                    <p
                      className={`text-[10px] font-extrabold uppercase tracking-[0.16em] ${
                        isDark ? "text-cyan-300/80" : "text-slate-500"
                      }`}
                    >
                      Resume Folder
                    </p>
                    <div
                      className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border p-3.5 ${
                        isDark
                          ? "border-cyan-400/20 bg-[#081A33]/75"
                          : "border-slate-200 bg-white"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0 flex-1">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-500/15 text-rose-400">
                          <FileIcon className="h-5 w-5" />
                        </div>
                        <div className="min-w-0">
                          {meta ? (
                            <>
                              <div className="flex items-center gap-2">
                                <p className="truncate text-xs font-bold" title={meta.filename}>
                                  {meta.filename}
                                </p>
                                <span className="rounded bg-rose-500/15 px-1.5 py-0.5 text-[9px] font-black text-rose-400 shrink-0">
                                  {badge}
                                </span>
                              </div>
                              <p
                                className="truncate font-mono text-[10px] text-slate-400"
                                title={meta.folder}
                              >
                                {meta.folder}
                                {meta.size ? ` • ${formatFileSize(meta.size)}` : ""}
                              </p>
                            </>
                          ) : (
                            <p className="text-xs italic text-slate-400">No resume uploaded</p>
                          )}
                        </div>
                      </div>
                      {meta && (
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() =>
                              setPreviewDoc({
                                meta,
                                label: "Resume / CV",
                                subtitle: `${rec.name} (${rec.positionApplied})`,
                              })
                            }
                            className={`inline-flex items-center gap-1 rounded-lg border px-3 py-1.5 text-[11px] font-bold transition cursor-pointer ${
                              isDark
                                ? "border-cyan-400/30 bg-cyan-500/10 text-cyan-200 hover:bg-cyan-500/20"
                                : "border-sky-200 bg-sky-50 text-sky-700 hover:bg-sky-100"
                            }`}
                          >
                            <Eye className="h-3.5 w-3.5" />
                            View
                          </button>
                          <a
                            href={meta.downloadUrl}
                            download={meta.filename}
                            className={`inline-flex items-center gap-1 rounded-lg border px-3 py-1.5 text-[11px] font-bold transition ${
                              isDark
                                ? "border-emerald-400/30 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20"
                                : "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                            }`}
                          >
                            <Download className="h-3.5 w-3.5" />
                            Save
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )
      ) : (
        <DataTable
          title="Career Applications"
          subtitle="Manage job applications directly from MySQL (career_applications)."
          data={items}
          addButtonLabel="Add Application"
          emptyMessage="No career applications recorded in MySQL yet."
          searchKeys={[
            "name",
            "contact",
            "positionApplied",
            "qualification",
            "currentEmployment",
            "address",
            "emailStatus",
          ]}
          filters={[
            {
              key: "emailStatus",
              label: "Email Status",
              options: ["pending", "sent", "failed"],
            },
            {
              key: "positionApplied",
              label: "Position",
              options: positions,
            },
          ]}
          columns={[
            { key: "name", label: "Applicant", subKey: "contact" },
            { key: "positionApplied", label: "Position Applied" },
            {
              key: "qualification",
              label: "Qualification",
              subKey: "currentEmployment",
            },
            { key: "experienceMonths", label: "Exp (Months)" },
            {
              key: "resumeName",
              label: "Resume",
              sortable: false,
              render: (row) =>
                row.resumeMeta ? (
                  <button
                    type="button"
                    onClick={() =>
                      setPreviewDoc({
                        meta: row.resumeMeta,
                        label: "Resume / CV",
                        subtitle: row.name,
                      })
                    }
                    className="inline-flex items-center gap-1 rounded-md border border-rose-400/30 bg-rose-500/10 px-2 py-0.5 text-[10px] font-bold text-rose-400 cursor-pointer"
                  >
                    <Eye className="h-3 w-3" />
                    {getFileTypeBadge(row.resumeMeta)}
                  </button>
                ) : (
                  <span className="text-slate-400">—</span>
                ),
            },
            { key: "emailStatus", label: "Email Status", type: "badge", tone: "cyan" },
          ]}
          formFields={formFields}
          onRefresh={handleRefresh}
          refreshing={refreshing}
          onCreate={handleCreate}
          onUpdate={handleUpdate}
          onDelete={handleDelete}
        />
      )}

      <DocumentPreviewModal
        previewDoc={previewDoc}
        onClose={() => setPreviewDoc(null)}
      />

      {/* Full Details Modal */}
      <AdminModalPortal
        open={Boolean(viewingRow)}
        onClose={() => setViewingRow(null)}
      >
        {viewingRow && (
          <div
            className={`bgx-modal-pop flex w-full max-w-3xl max-h-[88vh] flex-col overflow-hidden rounded-[24px] border shadow-2xl ${
              isDark
                ? "border-cyan-400/35 bg-[#07152B] text-slate-100"
                : "border-slate-200 bg-white text-slate-900"
            }`}
          >
            <div className="h-1.5 w-full shrink-0 bg-gradient-to-r from-cyan-500 via-sky-500 to-indigo-500" />
            <div
              className={`flex shrink-0 items-center justify-between gap-3 border-b px-6 py-4 ${
                isDark ? "border-cyan-400/15 bg-[#0A1A33]/90" : "border-slate-200 bg-slate-50"
              }`}
            >
              <div>
                <h3 className="text-base font-extrabold">{viewingRow.name}</h3>
                <p className="text-xs text-cyan-400">{viewingRow.positionApplied}</p>
              </div>
              <button
                type="button"
                onClick={() => setViewingRow(null)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-cyan-400/20 text-slate-300 hover:bg-white/10 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="admin-modal-scroll flex-1 overflow-y-auto px-6 py-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {[
                  ["Applicant Name", viewingRow.name],
                  ["Date of Birth", viewingRow.dob],
                  ["Contact Number", viewingRow.contact],
                  ["Position Applied", viewingRow.positionApplied],
                  ["Highest Qualification", viewingRow.qualification],
                  ["Current Employment", viewingRow.currentEmployment],
                  ["Experience (Months)", viewingRow.experienceMonths],
                  ["Email Status", viewingRow.emailStatus],
                  ["Address", viewingRow.address, true],
                  ["Email Error", viewingRow.emailError || "None", true],
                ].map(([label, val, full]) => (
                  <div
                    key={label}
                    className={`rounded-xl border p-3.5 ${full ? "sm:col-span-2" : ""} ${
                      isDark
                        ? "border-cyan-400/15 bg-[#041022]/85"
                        : "border-slate-200 bg-slate-50"
                    }`}
                  >
                    <span className="block text-[10px] font-extrabold uppercase tracking-wider text-cyan-400/80 mb-1">
                      {label}
                    </span>
                    <span className="text-[13px] font-medium break-words">
                      {val === "" || val === null || val === undefined ? "—" : String(val)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div
              className={`flex shrink-0 justify-end gap-2 border-t px-6 py-4 ${
                isDark ? "border-cyan-400/15 bg-[#0A1A33]/90" : "border-slate-200 bg-slate-50"
              }`}
            >
              <button
                type="button"
                onClick={() => {
                  const row = viewingRow;
                  setViewingRow(null);
                  openEditModal(row);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2 text-xs font-bold text-white cursor-pointer"
              >
                <Pencil className="h-3.5 w-3.5" />
                Edit Record
              </button>
              <button
                type="button"
                onClick={() => setViewingRow(null)}
                className={`rounded-xl border px-4 py-2 text-xs font-bold cursor-pointer ${
                  isDark ? "border-slate-600 text-slate-200" : "border-slate-300 text-slate-700"
                }`}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </AdminModalPortal>

      {/* Add / Edit Modal */}
      <AdminModalPortal
        open={modalOpen}
        onClose={() => !submitting && setModalOpen(false)}
      >
        <form
          onSubmit={handleFormSubmit}
          className={`bgx-modal-pop flex w-full max-w-3xl max-h-[90vh] flex-col overflow-hidden rounded-[24px] border shadow-2xl ${
            isDark
              ? "border-cyan-400/35 bg-[#07152B] text-slate-100"
              : "border-slate-200 bg-white text-slate-900"
          }`}
        >
          <div className="h-1.5 w-full shrink-0 bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600" />
          <div
            className={`flex shrink-0 items-center justify-between gap-3 border-b px-6 py-4 ${
              isDark ? "border-cyan-400/15 bg-[#0A1A33]/90" : "border-slate-200 bg-slate-50"
            }`}
          >
            <div>
              <h3 className="text-base sm:text-lg font-extrabold">
                {editingRow
                  ? `Edit Application — ${editingRow.name}`
                  : "Add Career Application"}
              </h3>
              <p className="text-xs text-slate-400">
                Existing private blob resumes are preserved unless replaced.
              </p>
            </div>
            <button
              type="button"
              onClick={() => !submitting && setModalOpen(false)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-cyan-400/20 text-slate-300 hover:bg-white/10 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="admin-modal-scroll flex-1 overflow-y-auto px-6 py-5 space-y-4">
            {formError && (
              <div className="rounded-xl border border-rose-500/35 bg-rose-500/10 px-4 py-3 text-xs font-semibold text-rose-400">
                {formError}
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {formFields.map((field) => {
                const full =
                  field.fullWidth ||
                  field.type === "textarea" ||
                  field.type === "file-upload";
                return (
                  <div key={field.name} className={full ? "sm:col-span-2" : ""}>
                    <label
                      className={`mb-1.5 block text-xs font-bold ${
                        isDark ? "text-cyan-100/90" : "text-slate-700"
                      }`}
                    >
                      {field.label}
                      {field.required && <span className="ml-1 text-rose-500">*</span>}
                    </label>
                    {field.type === "file-upload" ? (
                      <FileUploadField
                        value={formValues[field.name] ?? ""}
                        mediaType="document"
                        folder={field.folder}
                        onChange={(url) =>
                          setFormValues((v) => ({ ...v, [field.name]: url }))
                        }
                      />
                    ) : field.type === "textarea" ? (
                      <textarea
                        rows={3}
                        value={formValues[field.name] ?? ""}
                        onChange={(e) =>
                          setFormValues((v) => ({
                            ...v,
                            [field.name]: e.target.value,
                          }))
                        }
                        className={`${fieldCls} resize-y`}
                      />
                    ) : field.type === "select" ? (
                      <select
                        value={formValues[field.name] ?? ""}
                        onChange={(e) =>
                          setFormValues((v) => ({
                            ...v,
                            [field.name]: e.target.value,
                          }))
                        }
                        className={`${fieldCls} cursor-pointer`}
                      >
                        {(field.options || []).map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <input
                        type={field.type || "text"}
                        value={formValues[field.name] ?? ""}
                        onChange={(e) =>
                          setFormValues((v) => ({
                            ...v,
                            [field.name]: e.target.value,
                          }))
                        }
                        placeholder={field.placeholder || ""}
                        className={fieldCls}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
          <div
            className={`flex shrink-0 justify-end gap-2.5 border-t px-6 py-4 ${
              isDark ? "border-cyan-400/15 bg-[#0A1A33]/90" : "border-slate-200 bg-slate-50"
            }`}
          >
            <button
              type="button"
              disabled={submitting}
              onClick={() => setModalOpen(false)}
              className={`rounded-xl border px-4 py-2 text-xs font-bold cursor-pointer ${
                isDark ? "border-slate-600 text-slate-200" : "border-slate-300 text-slate-700"
              }`}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 px-6 py-2 text-xs font-bold text-white cursor-pointer disabled:opacity-60"
            >
              {submitting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              {editingRow ? "Save Changes" : "Create Record"}
            </button>
          </div>
        </form>
      </AdminModalPortal>

      {/* Delete Confirm Modal */}
      <AdminModalPortal
        open={Boolean(deleteTarget)}
        onClose={() => !deleting && setDeleteTarget(null)}
      >
        {deleteTarget && (
          <div
            className={`bgx-modal-pop w-full max-w-md overflow-hidden rounded-[24px] border shadow-2xl ${
              isDark
                ? "border-rose-400/40 bg-[#07152B] text-slate-100"
                : "border-rose-200 bg-white text-slate-900"
            }`}
          >
            <div className="h-1.5 w-full bg-gradient-to-r from-rose-500 to-amber-500" />
            <div className="p-6">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-500/15 text-rose-500">
                  <AlertTriangle className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold">Delete Application</h3>
                  <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                    Permanently remove <strong>{deleteTarget.name}</strong> (
                    {deleteTarget.positionApplied}) from MySQL{" "}
                    <code>career_applications</code>?
                  </p>
                </div>
              </div>
              <div className="mt-6 flex justify-end gap-2">
                <button
                  type="button"
                  disabled={deleting}
                  onClick={() => setDeleteTarget(null)}
                  className={`rounded-xl border px-4 py-2 text-xs font-bold cursor-pointer ${
                    isDark ? "border-slate-600 text-slate-200" : "border-slate-300 text-slate-700"
                  }`}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={deleting}
                  onClick={handleConfirmDelete}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-5 py-2 text-xs font-bold text-white cursor-pointer disabled:opacity-60"
                >
                  {deleting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                  Delete Record
                </button>
              </div>
            </div>
          </div>
        )}
      </AdminModalPortal>
    </div>
  );
}
