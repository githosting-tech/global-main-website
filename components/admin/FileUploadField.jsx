"use client";

import { useRef, useState } from "react";
import {
  UploadCloud,
  Image as ImageIcon,
  FileText,
  Film,
  Trash2,
  RefreshCw,
  FolderOpen,
  Download,
  Loader2,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import { useAdmin } from "./AdminThemeContext";
import MediaPickerModal from "./MediaPickerModal";
import { extractApiError, uploadMediaFile } from "@/services/adminApi";
import {
  MEDIA_RULES,
  formatFileSize,
  validateMediaFile,
} from "@/lib/admin/mediaConfig";

export default function FileUploadField({
  value = "",
  onChange,
  mediaType = "image", // "image" | "document" | "video"
  folder = "general",
  label = "",
  hint = "",
  disabled = false,
}) {
  const { theme, showToast } = useAdmin();
  const isDark = theme === "dark";
  const inputRef = useRef(null);

  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");
  const [meta, setMeta] = useState(null);
  const [pickerOpen, setPickerOpen] = useState(false);

  const rule = MEDIA_RULES[mediaType] || MEDIA_RULES.image;
  const TypeIcon =
    mediaType === "video"
      ? Film
      : mediaType === "document"
      ? FileText
      : ImageIcon;

  async function processFile(file) {
    if (!file) return;
    setError("");

    const check = validateMediaFile(
      { name: file.name, size: file.size, type: file.type },
      mediaType
    );
    if (!check.valid) {
      setError(check.error);
      showToast(check.error, "error");
      return;
    }

    setUploading(true);
    setProgress(0);
    try {
      const uploaded = await uploadMediaFile(file, {
        expectedType: mediaType,
        folder,
        onProgress: setProgress,
      });
      setMeta(uploaded);
      onChange(uploaded.url, uploaded);
      showToast(`${rule.label} uploaded successfully.`);
    } catch (err) {
      const msg = extractApiError(err, `Failed to upload ${rule.label.toLowerCase()}.`);
      setError(msg);
      showToast(msg, "error");
    } finally {
      setUploading(false);
      setProgress(0);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  function handleDrop(e) {
    e.preventDefault();
    setDragging(false);
    if (disabled || uploading) return;
    const dropped = e.dataTransfer?.files?.[0];
    if (dropped) processFile(dropped);
  }

  const parsedMeta = (() => {
    if (typeof value !== "string" || !value.trim().startsWith("{")) return null;
    try {
      const obj = JSON.parse(value);
      return obj && typeof obj === "object" ? obj : null;
    } catch {
      return null;
    }
  })();

  const isDirectUrl =
    typeof value === "string" &&
    (value.startsWith("/") || value.startsWith("http://") || value.startsWith("https://"));

  const displayName =
    meta?.originalName ||
    parsedMeta?.filename ||
    parsedMeta?.pathname?.split("/").pop() ||
    (isDirectUrl ? value.split("/").pop() : value || "");
  const displaySize = meta?.fileSize || parsedMeta?.size || 0;
  const isVideo = mediaType === "video";
  const isDoc = mediaType === "document";

  return (
    <div className="space-y-2">
      {label && <p className="text-xs font-bold">{label}</p>}

      <input
        ref={inputRef}
        type="file"
        accept={rule.accept}
        disabled={disabled || uploading}
        onChange={(e) => processFile(e.target.files?.[0])}
        className="sr-only"
      />

      {value ? (
        <div
          className={`rounded-2xl border p-3.5 space-y-3 ${
            isDark
              ? "border-slate-700 bg-slate-900/90"
              : "border-slate-200 bg-slate-50/90"
          }`}
        >
          {/* Preview */}
          {mediaType === "image" && (
            <div className="relative h-40 w-full overflow-hidden rounded-xl border border-slate-200/70 dark:border-slate-700 bg-slate-900/10">
              <img
                src={value}
                alt={displayName || "Uploaded preview"}
                className="h-full w-full object-cover"
              />
            </div>
          )}

          {isVideo && (
            <div className="overflow-hidden rounded-xl border border-slate-200/70 dark:border-slate-700 bg-black">
              <video
                src={value}
                controls
                className="max-h-48 w-full object-contain"
              />
            </div>
          )}

          {isDoc && (
            <div className="flex items-center gap-3 rounded-xl border border-blue-500/20 bg-blue-500/5 px-3.5 py-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-500">
                <FileText className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-bold">{displayName || "Document"}</p>
                <p className="text-[11px] text-slate-400">
                  {displaySize ? formatFileSize(displaySize) : "Stored file"}
                </p>
              </div>
              {isDirectUrl && (
                <a
                  href={value.includes("/api/media/file/") ? `${value}?download=1` : value}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg bg-blue-600 px-2.5 py-1.5 text-[11px] font-bold text-white hover:bg-blue-700"
                >
                  <Download className="h-3 w-3" />
                  Download
                </a>
              )}
            </div>
          )}

          {/* Meta & actions */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 min-w-0 text-[11px] text-emerald-500 font-semibold">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate max-w-[210px]">{displayName || "Selected file"}</span>
              {meta?.fileSize ? (
                <span className="text-slate-400 font-normal">
                  ({formatFileSize(meta.fileSize)})
                </span>
              ) : null}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                disabled={disabled || uploading}
                onClick={() => inputRef.current?.click()}
                className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-[11px] font-bold transition-colors cursor-pointer disabled:opacity-50 ${
                  isDark
                    ? "border-slate-700 bg-slate-800 text-cyan-300 hover:border-cyan-400"
                    : "border-slate-200 bg-white text-blue-600 hover:border-blue-400"
                }`}
              >
                <RefreshCw className="h-3 w-3" />
                Replace
              </button>
              <button
                type="button"
                disabled={disabled || uploading}
                onClick={() => setPickerOpen(true)}
                className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-[11px] font-bold transition-colors cursor-pointer disabled:opacity-50 ${
                  isDark
                    ? "border-slate-700 bg-slate-800 text-slate-200 hover:border-slate-500"
                    : "border-slate-200 bg-white text-slate-700 hover:border-slate-400"
                }`}
              >
                <FolderOpen className="h-3 w-3" />
                Library
              </button>
              <button
                type="button"
                disabled={disabled || uploading}
                onClick={() => {
                  setMeta(null);
                  setError("");
                  onChange("", null);
                }}
                className="inline-flex items-center gap-1 rounded-lg border border-rose-500/30 bg-rose-500/10 px-2.5 py-1.5 text-[11px] font-bold text-rose-500 hover:bg-rose-500/20 cursor-pointer disabled:opacity-50"
              >
                <Trash2 className="h-3 w-3" />
                Remove
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            if (!disabled && !uploading) setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          className={`flex flex-col items-center justify-center rounded-2xl border-2 border-dashed px-4 py-6 text-center transition-all ${
            dragging
              ? "border-cyan-400 bg-cyan-500/10"
              : isDark
              ? "border-slate-700 bg-slate-900/70 hover:border-cyan-400/60"
              : "border-slate-300 bg-slate-50/80 hover:border-blue-500"
          }`}
        >
          <div
            className={`mb-2.5 flex h-11 w-11 items-center justify-center rounded-2xl ${
              isDark
                ? "bg-cyan-500/15 text-cyan-400"
                : "bg-blue-500/10 text-blue-600"
            }`}
          >
            {uploading ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <TypeIcon className="h-5 w-5" />
            )}
          </div>

          <p className="text-xs font-bold">
            {uploading
              ? `Uploading ${rule.label.toLowerCase()}... ${progress}%`
              : `Drag & drop ${rule.label.toLowerCase()} here`}
          </p>
          <p className="mt-1 text-[11px] text-slate-400">
            {hint ||
              `${rule.extensions.join(", ").toUpperCase()} • Max ${rule.maxLabel}`}
          </p>

          <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              disabled={disabled || uploading}
              onClick={() => inputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-3.5 py-2 text-[11px] font-bold text-white shadow-sm hover:opacity-95 cursor-pointer disabled:opacity-50"
            >
              <UploadCloud className="h-3.5 w-3.5" />
              Browse Files
            </button>
            <button
              type="button"
              disabled={disabled || uploading}
              onClick={() => setPickerOpen(true)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-[11px] font-bold cursor-pointer disabled:opacity-50 ${
                isDark
                  ? "border-slate-700 bg-slate-800 text-slate-200 hover:border-cyan-400"
                  : "border-slate-200 bg-white text-slate-700 hover:border-blue-400"
              }`}
            >
              <FolderOpen className="h-3.5 w-3.5" />
              Choose from Library
            </button>
          </div>
        </div>
      )}

      {/* Upload progress bar */}
      {uploading && (
        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-400 transition-all duration-200"
            style={{ width: `${Math.max(progress, 5)}%` }}
          />
        </div>
      )}

      {error && (
        <p className="flex items-center gap-1.5 text-[11px] font-semibold text-rose-500">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          <span>{error}</span>
        </p>
      )}

      <MediaPickerModal
        open={pickerOpen}
        onClose={() => setPickerOpen(false)}
        mediaType={mediaType}
        title={`Select ${rule.label} from Media Library`}
        onSelect={(picked) => {
          setMeta(picked);
          setError("");
          onChange(picked.url, picked);
          showToast(`Selected "${picked.originalName}".`, "info");
        }}
      />
    </div>
  );
}
