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
  MailCheck,
  Users,
  Files,
  Award,
  X,
  ExternalLink,
  AlertTriangle,
  Loader2,
  Table2,
  LayoutGrid,
} from "lucide-react";
import { useAdmin } from "./AdminThemeContext";
import AdminModalPortal from "./AdminModalPortal";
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

const DOC_SLOTS = [
  { key: "pan", metaKey: "panMeta", field: "panDocument", label: "PAN Card" },
  {
    key: "aadhaar",
    metaKey: "aadhaarMeta",
    field: "aadhaarDocument",
    label: "Aadhaar Card",
  },
  {
    key: "bank",
    metaKey: "bankMeta",
    field: "bankStatementDocument",
    label: "Bank Statement",
  },
];

const FORM_FIELDS = [
  {
    name: "referenceId",
    label: "Reference ID",
    placeholder: "Auto-generated if left blank (e.g. TCS-...)",
  },
  { name: "name", label: "Full Name", required: true },
  { name: "dob", label: "Date of Birth", type: "date", required: true },
  { name: "phone", label: "Phone Number", required: true },
  { name: "qualification", label: "Highest Qualification", required: true },
  { name: "currentEmployment", label: "Current Employment", required: true },
  {
    name: "gender",
    label: "Gender",
    type: "select",
    required: true,
    defaultValue: "Male",
    options: ["Male", "Female"],
  },
  {
    name: "maritalStatus",
    label: "Marital Status",
    type: "select",
    required: true,
    defaultValue: "Married",
    options: ["Married", "Unmarried"],
  },
  {
    name: "hasExperience",
    label: "Has Experience",
    type: "select",
    defaultValue: "No",
    options: ["No", "Yes"],
  },
  {
    name: "experienceMonths",
    label: "Experience (Months)",
    type: "number",
    placeholder: "Only if Has Experience = Yes",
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
    label: "Residential Address",
    type: "textarea",
    required: true,
    fullWidth: true,
  },
  {
    name: "panDocument",
    label: "PAN Card Document (PDF / Image)",
    type: "file-upload",
    folder: "tcs-invigilators",
    fullWidth: true,
  },
  {
    name: "aadhaarDocument",
    label: "Aadhaar Card Document (PDF / Image)",
    type: "file-upload",
    folder: "tcs-invigilators",
    fullWidth: true,
  },
  {
    name: "bankStatementDocument",
    label: "Bank Statement / Passbook (PDF / Image)",
    type: "file-upload",
    folder: "tcs-invigilators",
    fullWidth: true,
  },
  {
    name: "emailError",
    label: "Email Error (if any)",
    type: "textarea",
    fullWidth: true,
  },
];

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

export default function TcsInvigilatorsClient({ initialItems = [] }) {
  const router = useRouter();
  const { theme, showToast } = useAdmin();
  const isDark = theme === "dark";

  const [items, setItems] = useState(initialItems);
  const [viewMode, setViewMode] = useState("folders"); // "folders" | "table"
  const [query, setQuery] = useState("");
  const [emailFilter, setEmailFilter] = useState("ALL");
  const [expFilter, setExpFilter] = useState("ALL");
  const [genderFilter, setGenderFilter] = useState("ALL");
  const [refreshing, setRefreshing] = useState(false);
  const [loadError, setLoadError] = useState("");

  // Inline document preview modal
  const [previewDoc, setPreviewDoc] = useState(null); // { meta, label, record }

  // Folder view Edit / Add modal
  const [modalOpen, setModalOpen] = useState(false);
  const [editingRow, setEditingRow] = useState(null);
  const [formValues, setFormValues] = useState({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Folder view Full Details modal
  const [viewingRow, setViewingRow] = useState(null);

  // Folder view Delete modal
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((r) => {
      if (emailFilter !== "ALL" && r.emailStatus !== emailFilter) return false;
      if (expFilter !== "ALL" && r.hasExperience !== expFilter) return false;
      if (genderFilter !== "ALL" && r.gender !== genderFilter) return false;
      if (!q) return true;
      return [
        r.referenceId,
        r.name,
        r.phone,
        r.address,
        r.qualification,
        r.currentEmployment,
        r.gender,
        r.maritalStatus,
        r.emailStatus,
        r.panMeta?.filename,
        r.aadhaarMeta?.filename,
        r.bankMeta?.filename,
      ].some((v) => String(v || "").toLowerCase().includes(q));
    });
  }, [items, query, emailFilter, expFilter, genderFilter]);

  const stats = useMemo(() => {
    let totalDocs = 0;
    let totalPdfs = 0;
    let experienced = 0;
    let sent = 0;
    for (const r of items) {
      if (r.hasExperience === "Yes") experienced += 1;
      if (r.emailStatus === "sent") sent += 1;
      for (const slot of DOC_SLOTS) {
        const meta = r[slot.metaKey];
        if (meta) {
          totalDocs += 1;
          if (meta.isPdf) totalPdfs += 1;
        }
      }
    }
    return { total: items.length, totalDocs, totalPdfs, experienced, sent };
  }, [items]);

  async function handleRefresh() {
    setRefreshing(true);
    setLoadError("");
    try {
      const latest = await fetchCollection("tcsInvigilators");
      setItems(latest);
      router.refresh();
      showToast("TCS iON records synced with MySQL.", "info");
    } catch (err) {
      const msg = extractApiError(err, "Unable to refresh TCS iON records.");
      setLoadError(msg);
      showToast(msg, "error");
    } finally {
      setRefreshing(false);
    }
  }

  async function handleCreate(payload) {
    try {
      const created = await createCollectionRecord("tcsInvigilators", payload);
      if (created) {
        setItems((prev) => [created, ...prev]);
      } else {
        setItems(await fetchCollection("tcsInvigilators"));
      }
      router.refresh();
    } catch (err) {
      throw new Error(extractApiError(err, "Failed to create registration."));
    }
  }

  async function handleUpdate(payload) {
    try {
      const updated = await updateCollectionRecord("tcsInvigilators", payload);
      if (updated) {
        setItems((prev) =>
          prev.map((row) => (String(row.id) === String(updated.id) ? updated : row))
        );
      }
      router.refresh();
    } catch (err) {
      throw new Error(extractApiError(err, "Failed to update registration."));
    }
  }

  async function handleDelete(row) {
    try {
      await deleteCollectionRecord("tcsInvigilators", row.id);
      setItems((prev) => prev.filter((r) => String(r.id) !== String(row.id)));
      router.refresh();
    } catch (err) {
      throw new Error(extractApiError(err, "Failed to delete registration."));
    }
  }

  function openAddModal() {
    const defaults = {};
    FORM_FIELDS.forEach((f) => {
      defaults[f.name] = f.defaultValue ?? "";
    });
    setEditingRow(null);
    setFormValues(defaults);
    setFormError("");
    setModalOpen(true);
  }

  function openEditModal(row) {
    const initial = {};
    FORM_FIELDS.forEach((f) => {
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
    for (const f of FORM_FIELDS) {
      if (f.required && !String(formValues[f.name] ?? "").trim()) {
        setFormError(`${f.label} is required.`);
        return;
      }
    }
    setSubmitting(true);
    try {
      if (editingRow) {
        await handleUpdate({ ...editingRow, ...formValues });
        showToast("Registration updated successfully.");
      } else {
        await handleCreate(formValues);
        showToast("New invigilator registration added.");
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
      showToast("Registration removed from MySQL.", "info");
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
      {/* Live sync info banner */}
      <div
        className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-xs ${
          isDark
            ? "border-cyan-400/30 bg-cyan-500/10 text-cyan-200"
            : "border-sky-200 bg-sky-50/90 text-sky-900"
        }`}
      >
        <div className="flex items-center gap-2.5">
          <FolderOpen className="h-4 w-4 shrink-0 text-cyan-400" />
          <span>
            <strong>Live Database &amp; Document Sync:</strong> Connected directly
            to MySQL <code>tcs_invigilators</code> and private storage folders (
            <code>tcs-invigilators/...</code>) for PAN, Aadhaar, and Bank
            Statement PDFs &amp; images.
          </span>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: "Total Registrations",
            value: stats.total,
            sub: "Records in tcs_invigilators",
            icon: Users,
            grad: "from-cyan-500 to-blue-600",
            border: "border-cyan-400/40",
          },
          {
            label: "Document Folders",
            value: `${stats.totalDocs} Files`,
            sub: `${stats.totalPdfs} PDFs • ${stats.totalDocs - stats.totalPdfs} Images`,
            icon: Files,
            grad: "from-violet-500 to-purple-600",
            border: "border-violet-400/40",
          },
          {
            label: "Experienced Staff",
            value: stats.experienced,
            sub: "Prior exam invigilation",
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

      {/* View Switcher & Global Controls */}
      <div
        className={`flex flex-col lg:flex-row lg:items-center justify-between gap-3 rounded-2xl border p-3.5 backdrop-blur-xl ${cardCls}`}
      >
        <div className="flex flex-wrap items-center gap-2">
          <div
            className={`inline-flex rounded-xl border p-1 ${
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
              Document Folders ({filtered.length})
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
                  placeholder="Search name, ref ID, phone, PDF..."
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
                  <option value="sent">Sent</option>
                  <option value="pending">Pending</option>
                  <option value="failed">Failed</option>
                </select>
              </div>

              <select
                aria-label="Filter by experience"
                value={expFilter}
                onChange={(e) => setExpFilter(e.target.value)}
                className={`rounded-xl border px-3 py-2 text-xs font-semibold outline-none cursor-pointer ${chipCls}`}
              >
                <option value="ALL">All Experience</option>
                <option value="Yes">Experienced</option>
                <option value="No">Fresher</option>
              </select>

              <select
                aria-label="Filter by gender"
                value={genderFilter}
                onChange={(e) => setGenderFilter(e.target.value)}
                className={`rounded-xl border px-3 py-2 text-xs font-semibold outline-none cursor-pointer ${chipCls}`}
              >
                <option value="ALL">All Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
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
            Add Invigilator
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

      {/* VIEW 1: DOCUMENT FOLDERS */}
      {viewMode === "folders" ? (
        filtered.length === 0 ? (
          <div className={`rounded-2xl border p-12 text-center ${cardCls}`}>
            <FolderOpen className="mx-auto h-10 w-10 text-slate-400 mb-2" />
            <p className="text-sm font-bold">No matching TCS iON folders found.</p>
            <p className="mt-1 text-xs text-slate-400">
              Adjust your filters or add a new invigilator registration.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
            {filtered.map((rec) => {
              const docCount = DOC_SLOTS.filter((s) => Boolean(rec[s.metaKey])).length;
              return (
                <article
                  key={rec.id}
                  className={`flex flex-col rounded-[24px] border overflow-hidden backdrop-blur-xl transition-all duration-300 hover:border-cyan-300/55 ${cardCls}`}
                >
                  {/* Folder Header */}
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
                        <p className="mt-0.5 font-mono text-[11px] font-semibold text-cyan-400 truncate">
                          {rec.referenceId}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${
                          isDark
                            ? "border-cyan-400/30 bg-cyan-500/10 text-cyan-300"
                            : "border-sky-200 bg-sky-50 text-sky-700"
                        }`}
                      >
                        {docCount} / 3 Docs
                      </span>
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
                        title="Edit registration"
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
                        title="Delete registration"
                        className="rounded-lg p-1.5 text-rose-500 hover:bg-rose-500/10 transition cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {/* All Applicant Fields Summary */}
                  <div className="grid grid-cols-1 min-[420px]:grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-2.5 px-5 py-4 text-xs">
                    <div className="flex items-center gap-2 min-w-0">
                      <Phone className="h-3.5 w-3.5 shrink-0 text-cyan-400" />
                      <span className="truncate font-semibold">{rec.phone || "—"}</span>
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
                      <span className="text-slate-400">Profile: </span>
                      <span className="font-semibold">
                        {rec.gender} • {rec.maritalStatus}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <span className="text-slate-400">Experience: </span>
                      <span className="font-semibold">
                        {rec.hasExperience === "Yes"
                          ? `${rec.experienceMonths || 0} mo`
                          : "No"}
                      </span>
                    </div>
                    <div className="col-span-2 sm:col-span-3 flex items-start gap-2 text-[11px] text-slate-400">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-cyan-400 mt-0.5" />
                      <span className="line-clamp-2">{rec.address || "—"}</span>
                    </div>
                  </div>

                  {/* Document Folder Slots (PAN / Aadhaar / Bank Statement) */}
                  <div
                    className={`mt-auto border-t px-5 py-4 space-y-2.5 ${
                      isDark ? "border-cyan-400/15 bg-[#051123]/60" : "border-slate-100 bg-slate-50/50"
                    }`}
                  >
                    <p
                      className={`text-[10px] font-extrabold uppercase tracking-[0.16em] ${
                        isDark ? "text-cyan-300/80" : "text-slate-500"
                      }`}
                    >
                      Document Folder (PAN • Aadhaar • Bank Statement)
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {DOC_SLOTS.map((slot) => {
                        const meta = rec[slot.metaKey];
                        const FileIcon = meta?.isImage ? ImageIcon : FileText;
                        const badge = getFileTypeBadge(meta);
                        return (
                          <div
                            key={slot.key}
                            className={`flex flex-col justify-between rounded-xl border p-3 transition ${
                              isDark
                                ? "border-cyan-400/20 bg-[#081A33]/75 hover:border-cyan-300/50"
                                : "border-slate-200 bg-white hover:border-cyan-400"
                            }`}
                          >
                            <div>
                              <div className="flex items-center justify-between gap-1.5">
                                <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold">
                                  <FileIcon
                                    className={`h-3.5 w-3.5 shrink-0 ${
                                      meta?.isPdf
                                        ? "text-rose-400"
                                        : meta?.isImage
                                        ? "text-sky-400"
                                        : "text-slate-400"
                                    }`}
                                  />
                                  {slot.label}
                                </span>
                                {meta && (
                                  <span
                                    className={`rounded px-1.5 py-0.5 text-[9px] font-black ${
                                      meta.isPdf
                                        ? "bg-rose-500/15 text-rose-400"
                                        : "bg-sky-500/15 text-sky-400"
                                    }`}
                                  >
                                    {badge}
                                  </span>
                                )}
                              </div>

                              {meta ? (
                                <>
                                  <p
                                    className="mt-1.5 truncate text-[11px] font-semibold"
                                    title={meta.filename}
                                  >
                                    {meta.filename}
                                  </p>
                                  <p
                                    className="truncate font-mono text-[9px] text-slate-400"
                                    title={meta.folder}
                                  >
                                    {meta.size ? formatFileSize(meta.size) : "Stored"}
                                    {" • "}
                                    {meta.isBlob ? "Private Blob" : "Local"}
                                  </p>
                                </>
                              ) : (
                                <p className="mt-2 text-[11px] italic text-slate-400">
                                  Not uploaded
                                </p>
                              )}
                            </div>

                            {meta && (
                              <div className="mt-2.5 flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setPreviewDoc({
                                      meta,
                                      label: slot.label,
                                      record: rec,
                                    })
                                  }
                                  className={`flex-1 inline-flex items-center justify-center gap-1 rounded-lg border px-2 py-1 text-[10px] font-bold transition cursor-pointer ${
                                    isDark
                                      ? "border-cyan-400/25 bg-cyan-500/10 text-cyan-200 hover:bg-cyan-500/20"
                                      : "border-sky-200 bg-sky-50 text-sky-700 hover:bg-sky-100"
                                  }`}
                                >
                                  <Eye className="h-3 w-3" />
                                  View
                                </button>
                                <a
                                  href={meta.downloadUrl}
                                  download={meta.filename}
                                  className={`inline-flex items-center justify-center rounded-lg border p-1 transition ${
                                    isDark
                                      ? "border-emerald-400/25 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20"
                                      : "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                                  }`}
                                  title={`Download ${meta.filename}`}
                                >
                                  <Download className="h-3.5 w-3.5" />
                                </a>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )
      ) : (
        /* VIEW 2: FULL TABLE */
        <DataTable
          title="TCS iON Invigilator Registrations"
          subtitle="Complete MySQL table view (tcs_invigilators) with all fields and documents."
          data={items}
          addButtonLabel="Add Invigilator"
          emptyMessage="No TCS iON invigilator registrations found in MySQL."
          searchKeys={[
            "referenceId",
            "name",
            "phone",
            "address",
            "qualification",
            "currentEmployment",
            "gender",
            "maritalStatus",
            "emailStatus",
          ]}
          filters={[
            {
              key: "emailStatus",
              label: "Email Status",
              options: ["pending", "sent", "failed"],
            },
            { key: "hasExperience", label: "Experience", options: ["Yes", "No"] },
            { key: "gender", label: "Gender", options: ["Male", "Female"] },
            {
              key: "maritalStatus",
              label: "Marital",
              options: ["Married", "Unmarried"],
            },
          ]}
          columns={[
            { key: "name", label: "Applicant", subKey: "referenceId" },
            { key: "phone", label: "Phone", subKey: "dob" },
            { key: "qualification", label: "Qualification", subKey: "currentEmployment" },
            { key: "gender", label: "Gender", subKey: "maritalStatus" },
            { key: "hasExperience", label: "Exp.", subKey: "experienceMonths" },
            {
              key: "panDocument",
              label: "Documents",
              sortable: false,
              render: (row) => (
                <div className="flex flex-wrap gap-1">
                  {DOC_SLOTS.map((slot) => {
                    const meta = row[slot.metaKey];
                    if (!meta) return null;
                    return (
                      <button
                        key={slot.key}
                        type="button"
                        onClick={() =>
                          setPreviewDoc({ meta, label: slot.label, record: row })
                        }
                        className={`rounded-md border px-2 py-0.5 text-[10px] font-bold cursor-pointer ${
                          meta.isPdf
                            ? "border-rose-400/30 bg-rose-500/10 text-rose-400"
                            : "border-cyan-400/30 bg-cyan-500/10 text-cyan-400"
                        }`}
                      >
                        {slot.key.toUpperCase()} ({getFileTypeBadge(meta)})
                      </button>
                    );
                  })}
                </div>
              ),
            },
            { key: "emailStatus", label: "Email", type: "badge", tone: "cyan" },
          ]}
          formFields={FORM_FIELDS}
          onRefresh={handleRefresh}
          refreshing={refreshing}
          onCreate={handleCreate}
          onUpdate={handleUpdate}
          onDelete={handleDelete}
        />
      )}

      {/* INLINE PDF / IMAGE PREVIEW MODAL */}
      <AdminModalPortal
        open={Boolean(previewDoc)}
        onClose={() => setPreviewDoc(null)}
        zClass="z-[130]"
      >
        {previewDoc && (
          <div
            className={`bgx-modal-pop flex w-full max-w-4xl max-h-[90vh] flex-col overflow-hidden rounded-[24px] border shadow-2xl ${
              isDark
                ? "border-cyan-400/35 bg-[#07152B] text-slate-100"
                : "border-slate-200 bg-white text-slate-900"
            }`}
          >
            <div className="h-1.5 w-full shrink-0 bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600" />
            <div
              className={`flex shrink-0 items-center justify-between gap-3 border-b px-6 py-4 ${
                isDark
                  ? "border-cyan-400/15 bg-[#0A1A33]/90"
                  : "border-slate-200 bg-slate-50"
              }`}
            >
              <div className="min-w-0">
                <h3 className="truncate text-base font-extrabold">
                  {previewDoc.label} — {previewDoc.record?.name}
                </h3>
                <p className="truncate font-mono text-[11px] text-slate-400">
                  {previewDoc.meta.pathname}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={previewDoc.meta.previewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-bold ${
                    isDark
                      ? "border-cyan-400/30 bg-cyan-500/10 text-cyan-200 hover:bg-cyan-500/20"
                      : "border-sky-200 bg-sky-50 text-sky-700 hover:bg-sky-100"
                  }`}
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Open
                </a>
                <a
                  href={previewDoc.meta.downloadUrl}
                  download={previewDoc.meta.filename}
                  className="inline-flex items-center gap-1 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 px-3 py-1.5 text-xs font-bold text-white"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewDoc(null)}
                  className={`flex h-9 w-9 items-center justify-center rounded-full border cursor-pointer ${
                    isDark
                      ? "border-cyan-400/20 text-slate-300 hover:bg-white/10"
                      : "border-slate-200 text-slate-500 hover:bg-slate-100"
                  }`}
                  aria-label="Close document preview"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="admin-modal-scroll flex-1 overflow-auto bg-slate-950/30 p-4 flex items-center justify-center min-h-[420px]">
              {previewDoc.meta.isPdf ? (
                <iframe
                  src={previewDoc.meta.previewUrl}
                  title={previewDoc.meta.filename}
                  className="h-[68vh] w-full rounded-xl border border-cyan-400/20 bg-white"
                />
              ) : previewDoc.meta.isImage ? (
                <img
                  src={previewDoc.meta.previewUrl}
                  alt={previewDoc.meta.filename}
                  className="max-h-[70vh] w-auto max-w-full rounded-xl object-contain shadow-xl"
                />
              ) : (
                <div className="text-center space-y-3 py-10">
                  <FileText className="mx-auto h-12 w-12 text-slate-400" />
                  <p className="text-sm font-bold">{previewDoc.meta.filename}</p>
                  <a
                    href={previewDoc.meta.downloadUrl}
                    download={previewDoc.meta.filename}
                    className="inline-flex items-center gap-2 rounded-xl bg-cyan-600 px-5 py-2.5 text-xs font-bold text-white"
                  >
                    <Download className="h-4 w-4" />
                    Download File
                  </a>
                </div>
              )}
            </div>

            <div
              className={`flex shrink-0 flex-wrap items-center justify-between gap-2 border-t px-6 py-3 text-[11px] text-slate-400 ${
                isDark ? "border-cyan-400/15 bg-[#0A1A33]/90" : "border-slate-200 bg-slate-50"
              }`}
            >
              <span>
                File: <strong className={isDark ? "text-white" : "text-slate-800"}>{previewDoc.meta.filename}</strong>
              </span>
              <span>
                {previewDoc.meta.contentType || "unknown"} •{" "}
                {previewDoc.meta.size ? formatFileSize(previewDoc.meta.size) : "Stored"}
              </span>
            </div>
          </div>
        )}
      </AdminModalPortal>

      {/* FULL DETAILS MODAL */}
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
              <div className="min-w-0">
                <h3 className="truncate text-base font-extrabold">{viewingRow.name}</h3>
                <p className="font-mono text-[11px] text-cyan-400">
                  {viewingRow.referenceId}
                </p>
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
                  ["Reference ID", viewingRow.referenceId],
                  ["Full Name", viewingRow.name],
                  ["Date of Birth", viewingRow.dob],
                  ["Phone", viewingRow.phone],
                  ["Qualification", viewingRow.qualification],
                  ["Current Employment", viewingRow.currentEmployment],
                  ["Gender", viewingRow.gender],
                  ["Marital Status", viewingRow.maritalStatus],
                  ["Has Experience", viewingRow.hasExperience],
                  [
                    "Experience (Months)",
                    viewingRow.hasExperience === "Yes"
                      ? viewingRow.experienceMonths || 0
                      : "N/A",
                  ],
                  ["Email Status", viewingRow.emailStatus],
                  [
                    "Submitted On",
                    viewingRow.createdAt
                      ? new Date(viewingRow.createdAt).toLocaleString("en-IN")
                      : "—",
                  ],
                  ["Residential Address", viewingRow.address, true],
                  ["Email Error", viewingRow.emailError || "None", true],
                ].map(([label, value, full]) => (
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
                      {value || "—"}
                    </span>
                  </div>
                ))}
              </div>

              <div>
                <p className="mb-2 text-xs font-extrabold uppercase tracking-wider text-cyan-400">
                  Uploaded Documents
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {DOC_SLOTS.map((slot) => {
                    const meta = viewingRow[slot.metaKey];
                    return (
                      <div
                        key={slot.key}
                        className={`rounded-xl border p-3 text-xs ${
                          isDark
                            ? "border-cyan-400/20 bg-[#041022]"
                            : "border-slate-200 bg-slate-50"
                        }`}
                      >
                        <p className="font-bold">{slot.label}</p>
                        {meta ? (
                          <>
                            <p className="mt-1 truncate text-[11px] text-slate-400">
                              {meta.filename}
                            </p>
                            <div className="mt-2 flex gap-1.5">
                              <button
                                type="button"
                                onClick={() =>
                                  setPreviewDoc({
                                    meta,
                                    label: slot.label,
                                    record: viewingRow,
                                  })
                                }
                                className="flex-1 rounded-lg bg-cyan-600 px-2.5 py-1 text-[10px] font-bold text-white cursor-pointer"
                              >
                                Preview
                              </button>
                              <a
                                href={meta.downloadUrl}
                                download={meta.filename}
                                className="rounded-lg bg-emerald-600 px-2.5 py-1 text-[10px] font-bold text-white"
                              >
                                Save
                              </a>
                            </div>
                          </>
                        ) : (
                          <p className="mt-1 text-[11px] italic text-slate-400">
                            Not uploaded
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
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

      {/* ADD / EDIT MODAL (Folder View) */}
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
                  ? `Edit TCS iON Registration — ${editingRow.name}`
                  : "Add TCS iON Invigilator Registration"}
              </h3>
              <p className="text-xs text-slate-400">
                Existing private blob documents are preserved unless you replace them.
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
              {FORM_FIELDS.map((field) => {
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
                      {field.required && (
                        <span className="ml-1 text-rose-500">*</span>
                      )}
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
            className={`flex shrink-0 items-center justify-end gap-2.5 border-t px-6 py-4 ${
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

      {/* DELETE CONFIRM MODAL */}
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
                  <h3 className="text-base font-extrabold">Delete Registration</h3>
                  <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                    Permanently remove <strong>{deleteTarget.name}</strong> (
                    {deleteTarget.referenceId}) from MySQL{" "}
                    <code>tcs_invigilators</code>?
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
