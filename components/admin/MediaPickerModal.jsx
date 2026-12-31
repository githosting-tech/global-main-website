"use client";

import { useEffect, useState } from "react";
import {
  X,
  Search,
  Image as ImageIcon,
  FileText,
  Film,
  Loader2,
  Check,
  RefreshCw,
} from "lucide-react";
import { useAdmin } from "./AdminThemeContext";
import AdminModalPortal from "./AdminModalPortal";
import { extractApiError, fetchMediaFiles } from "@/services/adminApi";
import { formatFileSize } from "@/lib/admin/mediaConfig";

export default function MediaPickerModal({
  open,
  onClose,
  onSelect,
  mediaType = "image",
  title = "Select from Media Library",
}) {
  const { theme } = useAdmin();
  const isDark = theme === "dark";

  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");

  async function loadFiles(searchVal = query) {
    setLoading(true);
    setError("");
    try {
      const list = await fetchMediaFiles({
        type: mediaType === "any" ? "all" : mediaType,
        q: searchVal,
      });
      setFiles(list);
    } catch (err) {
      setError(extractApiError(err, "Unable to load media library."));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (!open) return;
    let active = true;
    fetchMediaFiles({
      type: mediaType === "any" ? "all" : mediaType,
      q: "",
    })
      .then((list) => {
        if (!active) return;
        setFiles(list);
        setError("");
      })
      .catch((err) => {
        if (!active) return;
        setError(extractApiError(err, "Unable to load media library."));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [open, mediaType]);

  if (!open) return null;

  return (
    <AdminModalPortal open={Boolean(open)} onClose={onClose} zClass="z-[120]">
      <div
        className={`bgx-modal-pop flex w-full max-w-4xl max-h-[86vh] flex-col overflow-hidden rounded-[24px] border shadow-2xl ${
          isDark
            ? "border-cyan-400/35 bg-[#07152B] text-slate-100"
            : "border-slate-200 bg-white text-slate-900"
        }`}
      >
        <div
          className={`flex items-center justify-between gap-3 border-b px-5 py-4 ${
            isDark ? "border-slate-800" : "border-slate-100"
          }`}
        >
          <div>
            <h3 className="text-base font-extrabold">{title}</h3>
            <p className="text-xs text-slate-400">
              Reuse an already uploaded {mediaType === "any" ? "file" : mediaType} from MySQL Media Library
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-500/10 cursor-pointer"
            aria-label="Close media picker"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2 border-b border-slate-200/60 dark:border-slate-800 px-5 py-3">
          <div
            className={`flex w-full sm:w-auto sm:flex-1 sm:min-w-[200px] items-center gap-2 rounded-xl border px-3 py-2 text-xs ${
              isDark
                ? "border-slate-700 bg-slate-900 text-white"
                : "border-slate-200 bg-slate-50 text-slate-900"
            }`}
          >
            <Search className="h-3.5 w-3.5 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                loadFiles(e.target.value);
              }}
              placeholder="Search uploaded files..."
              className="w-full bg-transparent outline-none"
            />
          </div>
          <button
            type="button"
            onClick={() => loadFiles(query)}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold cursor-pointer ${
              isDark ? "border-slate-700 hover:bg-slate-800" : "border-slate-200 hover:bg-slate-50"
            }`}
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {loading ? (
            <div className="flex items-center justify-center gap-2 py-16 text-xs text-slate-400">
              <Loader2 className="h-4 w-4 animate-spin" /> Loading media files...
            </div>
          ) : error ? (
            <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-center text-xs text-rose-500">
              {error}
            </div>
          ) : files.length === 0 ? (
            <div className="py-14 text-center space-y-2">
              <ImageIcon className="mx-auto h-8 w-8 text-slate-400 opacity-60" />
              <p className="text-xs font-semibold text-slate-400">
                No uploaded files found in this category yet.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
              {files.map((file) => (
                <button
                  key={file.id}
                  type="button"
                  onClick={() => {
                    onSelect(file);
                    onClose();
                  }}
                  className={`group relative overflow-hidden rounded-xl border text-left transition-all hover:-translate-y-0.5 hover:shadow-lg cursor-pointer ${
                    isDark
                      ? "border-slate-700 bg-slate-900 hover:border-cyan-400"
                      : "border-slate-200 bg-slate-50 hover:border-blue-500"
                  }`}
                >
                  <div className="relative flex h-28 items-center justify-center overflow-hidden bg-slate-900/5">
                    {file.mediaType === "image" ? (
                      <img
                        src={file.url}
                        alt={file.altText || file.originalName}
                        className="h-full w-full object-cover"
                      />
                    ) : file.mediaType === "video" ? (
                      <div className="flex flex-col items-center gap-1 text-violet-500">
                        <Film className="h-8 w-8" />
                        <span className="text-[10px] font-bold uppercase">Video</span>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center gap-1 text-blue-500">
                        <FileText className="h-8 w-8" />
                        <span className="text-[10px] font-bold uppercase">Document</span>
                      </div>
                    )}
                    <span className="absolute right-2 top-2 hidden h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-white group-hover:flex">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <div className="p-2.5">
                    <p className="truncate text-[11px] font-bold">
                      {file.originalName}
                    </p>
                    <p className="text-[10px] text-slate-400">
                      {formatFileSize(file.fileSize)} • {file.folder}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </AdminModalPortal>
  );
}
