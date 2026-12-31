"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Info, RefreshCw, AlertCircle } from "lucide-react";
import DataTable from "./DataTable";
import { useAdmin } from "./AdminThemeContext";
import {
  createCollectionRecord,
  deleteCollectionRecord,
  extractApiError,
  fetchCollection,
  updateCollectionRecord,
} from "@/services/adminApi";

export default function CollectionModuleClient({
  collection,
  title,
  subtitle,
  initialItems = [],
  columns = [],
  searchKeys = [],
  filters = [],
  formFields = [],
  addButtonLabel = "Add Record",
  emptyMessage = "No records found.",
  noticeBanner = null,
  readOnly = false,
}) {
  const router = useRouter();
  const [items, setItems] = useState(initialItems);
  const [refreshing, setRefreshing] = useState(false);
  const [loadError, setLoadError] = useState("");
  const { theme, showToast } = useAdmin();
  const isDark = theme === "dark";

  async function handleRefresh() {
    setRefreshing(true);
    setLoadError("");
    try {
      const latest = await fetchCollection(collection);
      setItems(latest);
      router.refresh();
      showToast(`${title} synced with database.`, "info");
    } catch (err) {
      const msg = extractApiError(err, "Unable to refresh records from database.");
      setLoadError(msg);
      showToast(msg, "error");
    } finally {
      setRefreshing(false);
    }
  }

  async function handleCreate(payload) {
    try {
      const created = await createCollectionRecord(collection, payload);
      if (created) {
        setItems((prev) => [created, ...prev]);
      } else {
        const latest = await fetchCollection(collection);
        setItems(latest);
      }
      router.refresh();
    } catch (err) {
      throw new Error(extractApiError(err, "Failed to create record."));
    }
  }

  async function handleUpdate(payload) {
    try {
      const updated = await updateCollectionRecord(collection, payload);
      if (updated) {
        setItems((prev) =>
          prev.map((row) =>
            String(row.id) === String(updated.id) ? updated : row
          )
        );
      }
      router.refresh();
    } catch (err) {
      throw new Error(extractApiError(err, "Failed to update record."));
    }
  }

  async function handleDelete(row) {
    try {
      await deleteCollectionRecord(collection, row.id);
      setItems((prev) => prev.filter((r) => String(r.id) !== String(row.id)));
      router.refresh();
    } catch (err) {
      throw new Error(extractApiError(err, "Failed to delete record."));
    }
  }

  return (
    <div className="space-y-4">
      {noticeBanner && (
        <div
          className={`flex items-start gap-3 rounded-2xl border px-4 py-3.5 text-xs ${
            isDark
              ? "border-cyan-500/30 bg-cyan-500/10 text-cyan-200"
              : "border-blue-200 bg-blue-50/80 text-blue-900"
          }`}
        >
          <Info className="h-4 w-4 shrink-0 text-blue-500 mt-0.5" />
          <div className="leading-relaxed flex-1">{noticeBanner}</div>
        </div>
      )}

      {loadError && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-500">
          <div className="flex items-center gap-2 font-semibold">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{loadError}</span>
          </div>
          <button
            type="button"
            onClick={handleRefresh}
            className="inline-flex items-center gap-1.5 rounded-lg bg-rose-500 px-3 py-1.5 text-[11px] font-bold text-white hover:bg-rose-600 cursor-pointer"
          >
            <RefreshCw className="h-3 w-3" /> Retry
          </button>
        </div>
      )}

      <DataTable
        title={title}
        subtitle={subtitle}
        data={items}
        columns={columns}
        searchKeys={searchKeys}
        filters={filters}
        formFields={formFields}
        addButtonLabel={addButtonLabel}
        emptyMessage={emptyMessage}
        readOnly={readOnly}
        onRefresh={handleRefresh}
        refreshing={refreshing}
        onCreate={readOnly ? undefined : handleCreate}
        onUpdate={readOnly ? undefined : handleUpdate}
        onDelete={readOnly ? undefined : handleDelete}
      />
    </div>
  );
}
