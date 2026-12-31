"use client";

import { useState, useMemo } from "react";
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  Eye,
  RefreshCw,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  X,
  Loader2,
  AlertTriangle,
  Filter,
} from "lucide-react";
import { useAdmin } from "./AdminThemeContext";
import FileUploadField from "./FileUploadField";
import AdminModalPortal from "./AdminModalPortal";

export default function DataTable({
  title,
  subtitle,
  data = [],
  columns = [],
  searchKeys = [],
  filters = [],
  formFields = [],
  onCreate,
  onUpdate,
  onDelete,
  onRefresh,
  refreshing = false,
  addButtonLabel = "Add Record",
  emptyMessage = "No records found.",
  readOnly = false,
  pageSizeDefault = 8,
}) {
  const { theme, showToast } = useAdmin();
  const isDark = theme === "dark";

  const [query, setQuery] = useState("");
  const [activeFilters, setActiveFilters] = useState({});
  const [sortConfig, setSortConfig] = useState({ key: null, dir: "asc" });
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(pageSizeDefault);

  // Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [editingRow, setEditingRow] = useState(null);
  const [formValues, setFormValues] = useState({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // View Modal State
  const [viewingRow, setViewingRow] = useState(null);

  // Delete Confirmation State
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const filteredData = useMemo(() => {
    const q = query.trim().toLowerCase();
    return data.filter((row) => {
      for (const f of filters) {
        const val = activeFilters[f.key];
        if (val && val !== "ALL" && String(row[f.key] ?? "") !== val) {
          return false;
        }
      }
      if (!q) return true;
      const keysToSearch =
        searchKeys.length > 0 ? searchKeys : columns.map((c) => c.key);
      return keysToSearch.some((k) =>
        String(row[k] ?? "")
          .toLowerCase()
          .includes(q)
      );
    });
  }, [data, query, activeFilters, filters, searchKeys, columns]);

  const sortedData = useMemo(() => {
    if (!sortConfig.key) return filteredData;
    const copy = [...filteredData];
    copy.sort((a, b) => {
      const av = String(a[sortConfig.key] ?? "").toLowerCase();
      const bv = String(b[sortConfig.key] ?? "").toLowerCase();
      if (av < bv) return sortConfig.dir === "asc" ? -1 : 1;
      if (av > bv) return sortConfig.dir === "asc" ? 1 : -1;
      return 0;
    });
    return copy;
  }, [filteredData, sortConfig]);

  const totalPages = Math.max(1, Math.ceil(sortedData.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const paginated = sortedData.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  function toggleSort(key) {
    setSortConfig((prev) => {
      if (prev.key !== key) return { key, dir: "asc" };
      if (prev.dir === "asc") return { key, dir: "desc" };
      return { key: null, dir: "asc" };
    });
  }

  function openAddModal() {
    const defaults = {};
    formFields.forEach((f) => {
      defaults[f.name] = f.defaultValue ?? (f.type === "checkbox" ? false : "");
    });
    setEditingRow(null);
    setFormValues(defaults);
    setFormError("");
    setModalOpen(true);
  }

  function openEditModal(row) {
    const initial = {};
    formFields.forEach((f) => {
      const val = row[f.name];
      if (f.type === "tags" && Array.isArray(val)) {
        initial[f.name] = val.join("\n");
      } else {
        initial[f.name] = val ?? (f.type === "checkbox" ? false : "");
      }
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

    const payload = { ...formValues };
    formFields.forEach((f) => {
      if (f.type === "tags") {
        payload[f.name] = String(payload[f.name] || "")
          .split(/\r?\n/)
          .map((s) => s.trim())
          .filter(Boolean);
      }
    });

    setSubmitting(true);
    try {
      if (editingRow) {
        await onUpdate({ ...editingRow, ...payload });
        showToast("Record updated successfully.");
      } else {
        await onCreate(payload);
        showToast("New record added successfully.");
      }
      setModalOpen(false);
    } catch (err) {
      setFormError(err?.message || "Operation failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleConfirmDelete() {
    if (!deleteTarget || !onDelete) return;
    setDeleting(true);
    try {
      await onDelete(deleteTarget);
      showToast("Record removed successfully.", "info");
      setDeleteTarget(null);
    } catch (err) {
      showToast(err?.message || "Failed to delete record.", "error");
    } finally {
      setDeleting(false);
    }
  }

  const renderCell = (col, row) => {
    if (col.render) return col.render(row);
    const val = row[col.key];

    if (col.type === "image") {
      return (
        <div className="flex items-center gap-3">
          <div className="h-10 w-14 shrink-0 overflow-hidden rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800">
            {val ? (
              <img
                src={val}
                alt={row[col.altKey || "title"] || "Preview"}
                className="h-full w-full object-cover"
              />
            ) : null}
          </div>
          {col.subKey && (
            <span className="font-semibold truncate max-w-[180px]">
              {row[col.subKey] || "—"}
            </span>
          )}
        </div>
      );
    }

    if (col.type === "badge") {
      const tone =
        col.tone === "cyan"
          ? "bg-cyan-500/15 text-cyan-500 border-cyan-500/25"
          : col.tone === "emerald"
          ? "bg-emerald-500/15 text-emerald-500 border-emerald-500/25"
          : col.tone === "amber"
          ? "bg-amber-500/15 text-amber-500 border-amber-500/25"
          : "bg-blue-500/15 text-blue-500 border-blue-500/25";
      return (
        <span
          className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-bold whitespace-nowrap ${tone}`}
        >
          {val ?? "—"}
        </span>
      );
    }

    if (col.type === "boolean") {
      return (
        <span
          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
            val
              ? "bg-emerald-500/15 text-emerald-500"
              : "bg-slate-500/15 text-slate-400"
          }`}
        >
          {val ? col.trueLabel || "Yes" : col.falseLabel || "No"}
        </span>
      );
    }

    if (col.subKey) {
      return (
        <div className="min-w-0">
          <p className="font-bold leading-snug">{val ?? "—"}</p>
          {row[col.subKey] && (
            <p className="mt-0.5 text-[11px] text-slate-400 line-clamp-1">
              {row[col.subKey]}
            </p>
          )}
        </div>
      );
    }

    return <span className="line-clamp-2">{val ?? "—"}</span>;
  };

  return (
    <div
      className={`rounded-[24px] border overflow-hidden backdrop-blur-xl ${
        isDark
          ? "border-cyan-400/25 bg-gradient-to-b from-[#0A1931]/92 to-[#051022]/96 text-slate-100 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.88),0_0_24px_-14px_rgba(34,211,238,0.28)]"
          : "border-sky-200/80 bg-white/95 text-slate-900 shadow-sm"
      }`}
    >
      {/* Top Toolbar */}
      <div
        className={`flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b px-5 py-4 ${
          isDark ? "border-cyan-400/15" : "border-slate-100"
        }`}
      >
        <div>
          <h2 className="text-base font-extrabold tracking-tight">{title}</h2>
          {subtitle && (
            <p className="mt-0.5 text-xs text-slate-400">{subtitle}</p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Search Input */}
          <div
            className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-xs w-full sm:w-auto sm:min-w-[220px] ${
              isDark
                ? "border-cyan-400/25 bg-[#061224]/80 text-slate-100 focus-within:border-cyan-300/70 focus-within:ring-2 focus-within:ring-cyan-500/20"
                : "border-slate-200 bg-slate-50 text-slate-800 focus-within:border-blue-500 focus-within:bg-white"
            }`}
          >
            <Search className="h-3.5 w-3.5 text-slate-400 shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search records..."
              className="w-full bg-transparent outline-none placeholder-slate-400"
            />
          </div>

          {/* Filter Dropdowns */}
          {filters.map((f) => (
            <div key={f.key} className="relative flex items-center">
              <Filter className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-slate-400" />
              <select
                aria-label={f.label}
                value={activeFilters[f.key] || "ALL"}
                onChange={(e) => {
                  setActiveFilters((prev) => ({
                    ...prev,
                    [f.key]: e.target.value,
                  }));
                  setPage(1);
                }}
                className={`rounded-xl border pl-8 pr-3 py-2 text-xs font-semibold outline-none cursor-pointer ${
                  isDark
                    ? "border-slate-700 bg-slate-900 text-slate-200"
                    : "border-slate-200 bg-slate-50 text-slate-700"
                }`}
              >
                <option value="ALL">All {f.label}</option>
                {f.options.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          ))}

          {onRefresh && (
            <button
              type="button"
              onClick={onRefresh}
              disabled={refreshing}
              title="Refresh from database"
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer disabled:opacity-60 ${
                isDark
                  ? "border-slate-700 bg-slate-900 text-slate-200 hover:border-cyan-400/60"
                  : "border-slate-200 bg-white text-slate-700 hover:border-blue-400"
              }`}
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`}
              />
              <span className="hidden sm:inline">Refresh</span>
            </button>
          )}

          {!readOnly && onCreate && formFields.length > 0 && (
            <button
              type="button"
              onClick={openAddModal}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 px-4 py-2 text-xs font-bold text-white shadow-[0_0_20px_-4px_rgba(34,211,238,0.55)] hover:opacity-95 transition cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              {addButtonLabel}
            </button>
          )}
        </div>
      </div>

      {/* Desktop / Tablet Responsive Table */}
      <div className="hidden sm:block overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead
            className={`border-b text-[11px] font-bold uppercase tracking-wider ${
              isDark
                ? "border-cyan-400/15 bg-[#061327]/85 text-cyan-200/75"
                : "border-slate-100 bg-slate-50/90 text-slate-500"
            }`}
          >
            <tr>
              {columns.map((col) => (
                <th key={col.key} className="px-5 py-3.5 whitespace-nowrap">
                  {col.sortable !== false ? (
                    <button
                      type="button"
                      onClick={() => toggleSort(col.key)}
                      className="inline-flex items-center gap-1.5 hover:text-blue-500 transition-colors cursor-pointer"
                    >
                      {col.label}
                      <ArrowUpDown className="h-3 w-3 opacity-60" />
                    </button>
                  ) : (
                    col.label
                  )}
                </th>
              ))}
              <th className="px-5 py-3.5 text-right whitespace-nowrap">
                Actions
              </th>
            </tr>
          </thead>

          <tbody
            className={`divide-y ${
              isDark ? "divide-cyan-400/10" : "divide-slate-100"
            }`}
          >
            {paginated.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length + 1}
                  className="px-5 py-12 text-center text-xs text-slate-400"
                >
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              paginated.map((row, idx) => (
                <tr
                  key={row.id ?? idx}
                  className={`transition-colors ${
                    isDark ? "hover:bg-cyan-400/[0.06]" : "hover:bg-blue-50/40"
                  }`}
                >
                  {columns.map((col) => (
                    <td key={col.key} className="px-5 py-3.5 align-middle">
                      {renderCell(col, row)}
                    </td>
                  ))}
                  <td className="px-5 py-3.5 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setViewingRow(row)}
                        aria-label="View record"
                        title="View details"
                        className={`rounded-lg p-1.5 transition-colors cursor-pointer ${
                          isDark
                            ? "text-slate-300 hover:bg-slate-700/70"
                            : "text-slate-600 hover:bg-slate-100"
                        }`}
                      >
                        <Eye className="h-3.5 w-3.5" />
                      </button>
                      {!readOnly && onUpdate && (
                        <button
                          type="button"
                          onClick={() => openEditModal(row)}
                          aria-label="Edit record"
                          title="Edit record"
                          className={`rounded-lg p-1.5 transition-colors cursor-pointer ${
                            isDark
                              ? "text-cyan-400 hover:bg-cyan-500/15"
                              : "text-blue-600 hover:bg-blue-50"
                          }`}
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                      )}
                      {!readOnly && onDelete && (
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(row)}
                          aria-label="Delete record"
                          title="Delete record"
                          className="rounded-lg p-1.5 text-rose-500 hover:bg-rose-500/10 transition-colors cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile Card List View (< sm) */}
      <div className="sm:hidden divide-y divide-slate-100 dark:divide-slate-800">
        {paginated.length === 0 ? (
          <p className="px-4 py-10 text-center text-xs text-slate-400">
            {emptyMessage}
          </p>
        ) : (
          paginated.map((row, idx) => (
            <div key={row.id ?? idx} className="p-4 space-y-2.5 text-xs">
              {columns.map((col) => (
                <div key={col.key} className="flex justify-between gap-3">
                  <span className="font-semibold text-slate-400 shrink-0">
                    {col.label}:
                  </span>
                  <div className="text-right font-medium break-words min-w-0">
                    {renderCell(col, row)}
                  </div>
                </div>
              ))}
              {!readOnly && (onUpdate || onDelete) && (
                <div className="flex justify-end gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                  {onUpdate && (
                    <button
                      type="button"
                      onClick={() => openEditModal(row)}
                      className="inline-flex items-center gap-1 rounded-lg bg-blue-500/10 px-3 py-1.5 font-bold text-blue-500"
                    >
                      <Pencil className="h-3 w-3" /> Edit
                    </button>
                  )}
                  {onDelete && (
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(row)}
                      className="inline-flex items-center gap-1 rounded-lg bg-rose-500/10 px-3 py-1.5 font-bold text-rose-500"
                    >
                      <Trash2 className="h-3 w-3" /> Delete
                    </button>
                  )}
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Pagination Footer */}
      <div
        className={`flex flex-wrap items-center justify-between gap-3 border-t px-5 py-3.5 text-xs ${
          isDark
            ? "border-cyan-400/15 text-slate-400"
            : "border-slate-100 text-slate-500"
        }`}
      >
        <div className="flex items-center gap-2">
          <span>
            Showing{" "}
            <strong className={isDark ? "text-white" : "text-slate-800"}>
              {sortedData.length === 0 ? 0 : (currentPage - 1) * pageSize + 1}–
              {Math.min(currentPage * pageSize, sortedData.length)}
            </strong>{" "}
            of{" "}
            <strong className={isDark ? "text-white" : "text-slate-800"}>
              {sortedData.length}
            </strong>
          </span>

          <select
            aria-label="Rows per page"
            value={pageSize}
            onChange={(e) => {
              setPageSize(Number(e.target.value));
              setPage(1);
            }}
            className={`rounded-lg border px-2 py-1 text-xs outline-none ${
              isDark
                ? "border-slate-700 bg-slate-900 text-slate-200"
                : "border-slate-200 bg-white text-slate-700"
            }`}
          >
            {[5, 8, 12, 25].map((n) => (
              <option key={n} value={n}>
                {n} / page
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={currentPage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 font-semibold disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed ${
              isDark
                ? "border-slate-700 hover:bg-slate-800"
                : "border-slate-200 hover:bg-slate-50"
            }`}
          >
            <ChevronLeft className="h-3.5 w-3.5" /> Prev
          </button>
          <span className="px-2 font-semibold">
            {currentPage} / {totalPages}
          </span>
          <button
            type="button"
            disabled={currentPage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 font-semibold disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed ${
              isDark
                ? "border-slate-700 hover:bg-slate-800"
                : "border-slate-200 hover:bg-slate-50"
            }`}
          >
            Next <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Add / Edit Modal */}
      <AdminModalPortal
        open={modalOpen}
        onClose={() => !submitting && setModalOpen(false)}
      >
        <form
          onSubmit={handleFormSubmit}
          className={`bgx-modal-pop relative flex w-full max-h-[90vh] flex-col overflow-hidden rounded-[24px] border shadow-[0_32px_90px_-18px_rgba(0,0,0,0.85)] ${
            formFields.length > 5 ? "max-w-3xl" : "max-w-2xl"
          } ${
            isDark
              ? "border-cyan-400/35 bg-[#07152B] text-slate-100 shadow-[0_32px_90px_-18px_rgba(0,0,0,0.92),0_0_40px_-14px_rgba(34,211,238,0.4)]"
              : "border-slate-200 bg-white text-slate-900"
          }`}
        >
          {/* Luminous top accent bar */}
          <div className="h-1.5 w-full shrink-0 bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600" />

          {/* Sticky Modal Header */}
          <div
            className={`flex shrink-0 items-center justify-between gap-4 border-b px-6 py-4 ${
              isDark
                ? "border-cyan-400/15 bg-[#0A1A33]/90"
                : "border-slate-200/80 bg-slate-50/80"
            }`}
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white shadow-lg ${
                  editingRow
                    ? "bg-gradient-to-br from-cyan-500 to-blue-600"
                    : "bg-gradient-to-br from-emerald-500 to-cyan-500"
                }`}
              >
                {editingRow ? (
                  <Pencil className="h-4.5 w-4.5" />
                ) : (
                  <Plus className="h-5 w-5" />
                )}
              </div>
              <div className="min-w-0">
                <h3 className="truncate text-base sm:text-lg font-extrabold tracking-tight">
                  {editingRow ? `Edit ${title}` : `Add to ${title}`}
                </h3>
                <p
                  className={`truncate text-xs ${
                    isDark ? "text-slate-400" : "text-slate-500"
                  }`}
                >
                  {editingRow
                    ? "Update any field below and save your changes to MySQL."
                    : "Fill in the details below (* indicates required fields)."}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => !submitting && setModalOpen(false)}
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition cursor-pointer ${
                isDark
                  ? "border-cyan-400/20 bg-white/[0.04] text-slate-300 hover:border-cyan-300/60 hover:bg-cyan-400/10 hover:text-white"
                  : "border-slate-200 bg-white text-slate-500 hover:border-slate-300 hover:bg-slate-100 hover:text-slate-900"
              }`}
              aria-label="Close modal"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Scrollable Form Body */}
          <div className="admin-modal-scroll flex-1 overflow-y-auto px-6 py-5 space-y-5">
            {formError && (
              <div className="flex items-start gap-2.5 rounded-xl border border-rose-500/35 bg-rose-500/10 px-4 py-3 text-xs font-semibold text-rose-500">
                <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
                <span>{formError}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-4">
              {formFields.map((field) => {
                const fullWidth =
                  field.fullWidth ||
                  field.type === "textarea" ||
                  field.type === "tags" ||
                  field.type === "image-upload" ||
                  field.type === "file-upload" ||
                  field.type === "video-upload";

                const fieldClasses = `w-full rounded-xl border px-3.5 py-2.5 text-[13px] outline-none transition-all duration-200 focus:ring-4 focus:ring-cyan-500/15 ${
                  isDark
                    ? "border-cyan-400/25 bg-[#041022] text-white placeholder-slate-500 hover:border-cyan-400/45 focus:border-cyan-300"
                    : "border-slate-300/80 bg-slate-50/70 text-slate-900 placeholder-slate-400 hover:border-slate-400 focus:border-cyan-500 focus:bg-white"
                }`;

                return (
                  <div
                    key={field.name}
                    className={fullWidth ? "sm:col-span-2" : ""}
                  >
                    <label
                      className={`mb-1.5 flex items-center justify-between gap-2 text-xs font-bold tracking-wide ${
                        isDark ? "text-cyan-100/90" : "text-slate-700"
                      }`}
                    >
                      <span>
                        {field.label}
                        {field.required && (
                          <span className="ml-1 text-rose-500">*</span>
                        )}
                      </span>
                      {field.type === "tags" && (
                        <span
                          className={`text-[10px] font-medium ${
                            isDark ? "text-slate-400" : "text-slate-500"
                          }`}
                        >
                          One entry per line
                        </span>
                      )}
                    </label>

                    {field.type === "image-upload" ||
                    field.type === "file-upload" ||
                    field.type === "video-upload" ? (
                      <FileUploadField
                        value={formValues[field.name] ?? ""}
                        mediaType={
                          field.type === "video-upload"
                            ? "video"
                            : field.type === "file-upload"
                            ? "document"
                            : "image"
                        }
                        folder={field.folder || "general"}
                        hint={field.hint || ""}
                        onChange={(url) =>
                          setFormValues((v) => ({
                            ...v,
                            [field.name]: url,
                          }))
                        }
                      />
                    ) : field.type === "textarea" || field.type === "tags" ? (
                      <textarea
                        rows={field.rows || 4}
                        value={formValues[field.name] ?? ""}
                        onChange={(e) =>
                          setFormValues((v) => ({
                            ...v,
                            [field.name]: e.target.value,
                          }))
                        }
                        placeholder={field.placeholder || ""}
                        className={`${fieldClasses} min-h-[96px] resize-y leading-relaxed`}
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
                        className={`${fieldClasses} cursor-pointer`}
                      >
                        <option value="">Select {field.label}</option>
                        {(field.options || []).map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    ) : field.type === "checkbox" ? (
                      <label
                        className={`flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-[13px] font-medium cursor-pointer transition ${
                          isDark
                            ? "border-cyan-400/25 bg-[#041022] hover:border-cyan-300/60"
                            : "border-slate-300/80 bg-slate-50 hover:border-cyan-400"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={Boolean(formValues[field.name])}
                          onChange={(e) =>
                            setFormValues((v) => ({
                              ...v,
                              [field.name]: e.target.checked,
                            }))
                          }
                          className="h-4 w-4 accent-cyan-500"
                        />
                        <span>{field.checkboxLabel || "Enabled"}</span>
                      </label>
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
                        className={fieldClasses}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Sticky Modal Footer */}
          <div
            className={`flex shrink-0 flex-wrap items-center justify-between gap-3 border-t px-6 py-4 ${
              isDark
                ? "border-cyan-400/15 bg-[#0A1A33]/90"
                : "border-slate-200/80 bg-slate-50/90"
            }`}
          >
            <p
              className={`text-[11px] font-medium ${
                isDark ? "text-slate-400" : "text-slate-500"
              }`}
            >
              <span className="text-rose-500 font-bold">*</span> Required fields
            </p>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                disabled={submitting}
                onClick={() => setModalOpen(false)}
                className={`rounded-xl border px-4 py-2.5 text-xs font-bold transition cursor-pointer disabled:opacity-50 ${
                  isDark
                    ? "border-slate-600/80 bg-white/[0.04] text-slate-200 hover:bg-white/10"
                    : "border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
                }`}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 px-6 py-2.5 text-xs font-bold text-white shadow-[0_6px_20px_-6px_rgba(14,165,233,0.75)] transition hover:opacity-95 disabled:opacity-60 cursor-pointer"
              >
                {submitting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                {editingRow ? "Save Changes" : "Create Record"}
              </button>
            </div>
          </div>
        </form>
      </AdminModalPortal>

      {/* View Details Modal */}
      <AdminModalPortal
        open={Boolean(viewingRow)}
        onClose={() => setViewingRow(null)}
      >
        {viewingRow && (
          <div
            className={`bgx-modal-pop flex w-full max-w-2xl max-h-[88vh] flex-col overflow-hidden rounded-[24px] border shadow-[0_32px_90px_-18px_rgba(0,0,0,0.85)] ${
              isDark
                ? "border-cyan-400/35 bg-[#07152B] text-slate-100 shadow-[0_32px_90px_-18px_rgba(0,0,0,0.92),0_0_40px_-14px_rgba(34,211,238,0.4)]"
                : "border-slate-200 bg-white text-slate-900"
            }`}
          >
            <div className="h-1.5 w-full shrink-0 bg-gradient-to-r from-cyan-500 via-sky-500 to-indigo-500" />
            <div
              className={`flex shrink-0 items-center justify-between gap-3 border-b px-6 py-4 ${
                isDark
                  ? "border-cyan-400/15 bg-[#0A1A33]/90"
                  : "border-slate-200/80 bg-slate-50/80"
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 text-white shadow-md">
                  <Eye className="h-4.5 w-4.5" />
                </div>
                <div className="min-w-0">
                  <h3 className="truncate text-base font-extrabold">
                    {viewingRow.title ||
                      viewingRow.name ||
                      viewingRow.course ||
                      viewingRow.applicantName ||
                      "Record Details"}
                  </h3>
                  <p className="text-[11px] text-slate-400">{title}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setViewingRow(null)}
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition cursor-pointer ${
                  isDark
                    ? "border-cyan-400/20 bg-white/[0.04] text-slate-300 hover:bg-cyan-400/10 hover:text-white"
                    : "border-slate-200 bg-white text-slate-500 hover:bg-slate-100"
                }`}
                aria-label="Close details"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="admin-modal-scroll flex-1 overflow-y-auto px-6 py-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {Object.entries(viewingRow)
                  .filter(
                    ([k, v]) =>
                      v !== null && v !== undefined && v !== "" && k !== "dbId"
                  )
                  .map(([key, val]) => {
                    const isLong =
                      Array.isArray(val) ||
                      typeof val === "object" ||
                      String(val).length > 70;
                    return (
                      <div
                        key={key}
                        className={`rounded-xl border p-3.5 ${
                          isLong ? "sm:col-span-2" : ""
                        } ${
                          isDark
                            ? "border-cyan-400/15 bg-[#041022]/85"
                            : "border-slate-200/75 bg-slate-50/75"
                        }`}
                      >
                        <span
                          className={`block text-[10px] font-extrabold uppercase tracking-wider mb-1 ${
                            isDark ? "text-cyan-300/80" : "text-slate-500"
                          }`}
                        >
                          {key.replace(/([A-Z])/g, " $1").replace(/_/g, " ")}
                        </span>
                        <div className="break-words text-[13px] font-medium leading-relaxed">
                          {Array.isArray(val) ? (
                            <ul className="list-disc pl-4 space-y-1 text-xs">
                              {val.map((item, i) => (
                                <li key={i}>
                                  {typeof item === "object"
                                    ? JSON.stringify(item)
                                    : String(item)}
                                </li>
                              ))}
                            </ul>
                          ) : typeof val === "object" ? (
                            <pre className="whitespace-pre-wrap text-[11px] font-mono">
                              {JSON.stringify(val, null, 2)}
                            </pre>
                          ) : (
                            <span>{String(val)}</span>
                          )}
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>

            <div
              className={`flex shrink-0 items-center justify-end gap-2.5 border-t px-6 py-4 ${
                isDark
                  ? "border-cyan-400/15 bg-[#0A1A33]/90"
                  : "border-slate-200/80 bg-slate-50/90"
              }`}
            >
              {!readOnly && onUpdate && (
                <button
                  type="button"
                  onClick={() => {
                    const rowToEdit = viewingRow;
                    setViewingRow(null);
                    openEditModal(rowToEdit);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2 text-xs font-bold text-white shadow-md cursor-pointer"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  Edit Record
                </button>
              )}
              <button
                type="button"
                onClick={() => setViewingRow(null)}
                className={`rounded-xl border px-4 py-2 text-xs font-bold cursor-pointer ${
                  isDark
                    ? "border-slate-600/80 bg-white/[0.04] text-slate-200 hover:bg-white/10"
                    : "border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
                }`}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </AdminModalPortal>

      {/* Delete Confirmation Modal */}
      <AdminModalPortal
        open={Boolean(deleteTarget)}
        onClose={() => !deleting && setDeleteTarget(null)}
      >
        {deleteTarget && (
          <div
            className={`bgx-modal-pop w-full max-w-md overflow-hidden rounded-[24px] border shadow-[0_32px_90px_-18px_rgba(0,0,0,0.9)] ${
              isDark
                ? "border-rose-400/40 bg-[#07152B] text-slate-100 shadow-[0_32px_90px_-18px_rgba(0,0,0,0.92),0_0_32px_-12px_rgba(244,63,94,0.45)]"
                : "border-rose-200 bg-white text-slate-900"
            }`}
          >
            <div className="h-1.5 w-full bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500" />
            <div className="p-6">
              <div className="flex items-start gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-rose-500/15 text-rose-500 ring-1 ring-rose-500/30">
                  <AlertTriangle className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold">Confirm Deletion</h3>
                  <p className="mt-1.5 text-xs text-slate-400 leading-relaxed">
                    Are you sure you want to permanently remove{" "}
                    <strong className={isDark ? "text-white" : "text-slate-900"}>
                      {deleteTarget.title ||
                        deleteTarget.name ||
                        deleteTarget.course ||
                        deleteTarget.applicantName ||
                        "this record"}
                    </strong>
                    ? This action permanently deletes the record from the MySQL
                    database and updates the live website.
                  </p>
                </div>
              </div>

              <div className="mt-6 flex justify-end gap-2.5">
                <button
                  type="button"
                  disabled={deleting}
                  onClick={() => setDeleteTarget(null)}
                  className={`rounded-xl border px-4 py-2 text-xs font-bold cursor-pointer disabled:opacity-50 ${
                    isDark
                      ? "border-slate-600/80 bg-white/[0.04] text-slate-200 hover:bg-white/10"
                      : "border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={deleting}
                  onClick={handleConfirmDelete}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-rose-600 to-pink-600 px-5 py-2 text-xs font-bold text-white shadow-lg hover:opacity-95 disabled:opacity-60 cursor-pointer"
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
