"use client";

import { useRef, useState } from "react";
import {
  UploadCloud,
  Image as ImageIcon,
  FileText,
  Film,
  Search,
  Trash2,
  RefreshCw,
  Download,
  Eye,
  X,
  Copy,
  Loader2,
  AlertTriangle,
  HardDrive,
} from "lucide-react";
import { useAdmin } from "./AdminThemeContext";
import AdminModalPortal from "./AdminModalPortal";
import {
  deleteMediaFile,
  extractApiError,
  fetchMediaFiles,
  replaceMediaFile,
  uploadMediaFile,
} from "@/services/adminApi";
import {
  MEDIA_RULES,
  formatFileSize,
  validateMediaFile,
} from "@/lib/admin/mediaConfig";

export default function MediaLibraryClient({ initialFiles = [] }) {
  const { theme, showToast } = useAdmin();
  const isDark = theme === "dark";

  const uploadInputRef = useRef(null);
  const replaceInputRef = useRef(null);

  const [files, setFiles] = useState(initialFiles);
  const [typeFilter, setTypeFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [replaceTarget, setReplaceTarget] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const filtered = files.filter((f) => {
    if (typeFilter !== "all" && f.mediaType !== typeFilter) return false;
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      (f.originalName || "").toLowerCase().includes(q) ||
      (f.folder || "").toLowerCase().includes(q) ||
      (f.altText || "").toLowerCase().includes(q)
    );
  });

  const counts = {
    all: files.length,
    image: files.filter((f) => f.mediaType === "image").length,
    document: files.filter((f) => f.mediaType === "document").length,
    video: files.filter((f) => f.mediaType === "video").length,
  };
  const totalBytes = files.reduce((sum, f) => sum + Number(f.fileSize || 0), 0);

  async function handleRefresh() {
    setRefreshing(true);
    try {
      const latest = await fetchMediaFiles();
      setFiles(latest);
      showToast("Media library synced with database.", "info");
    } catch (err) {
      showToast(extractApiError(err, "Unable to refresh media library."), "error");
    } finally {
      setRefreshing(false);
    }
  }

  async function handleUploadFiles(fileList) {
    const selected = Array.from(fileList || []);
    if (selected.length === 0) return;

    setUploading(true);
    let successCount = 0;
    for (const file of selected) {
      const check = validateMediaFile(
        { name: file.name, size: file.size, type: file.type },
        "any"
      );
      if (!check.valid) {
        showToast(`${file.name}: ${check.error}`, "error");
        continue;
      }
      try {
        setProgress(0);
        const saved = await uploadMediaFile(file, {
          expectedType: "any",
          folder: "media-library",
          onProgress: setProgress,
        });
        setFiles((prev) => [saved, ...prev]);
        successCount += 1;
      } catch (err) {
        showToast(extractApiError(err, `Failed to upload ${file.name}`), "error");
      }
    }
    setUploading(false);
    setProgress(0);
    if (uploadInputRef.current) uploadInputRef.current.value = "";
    if (successCount > 0) {
      showToast(`Uploaded ${successCount} file${successCount > 1 ? "s" : ""} successfully.`);
    }
  }

  async function handleReplaceFile(file) {
    if (!replaceTarget || !file) return;
    const check = validateMediaFile(
      { name: file.name, size: file.size, type: file.type },
      replaceTarget.mediaType
    );
    if (!check.valid) {
      showToast(check.error, "error");
      return;
    }

    setUploading(true);
    setProgress(0);
    try {
      const updated = await replaceMediaFile(replaceTarget.id, file, {
        onProgress: setProgress,
      });
      setFiles((prev) => prev.map((f) => (f.id === updated.id ? updated : f)));
      if (selectedFile?.id === updated.id) setSelectedFile(updated);
      showToast(`Replaced "${replaceTarget.originalName}" successfully.`);
    } catch (err) {
      showToast(extractApiError(err, "Failed to replace file."), "error");
    } finally {
      setUploading(false);
      setProgress(0);
      setReplaceTarget(null);
      if (replaceInputRef.current) replaceInputRef.current.value = "";
    }
  }

  async function handleConfirmDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteMediaFile(deleteTarget.id);
      setFiles((prev) => prev.filter((f) => f.id !== deleteTarget.id));
      if (selectedFile?.id === deleteTarget.id) setSelectedFile(null);
      showToast(`Deleted "${deleteTarget.originalName}".`, "info");
      setDeleteTarget(null);
    } catch (err) {
      showToast(extractApiError(err, "Failed to delete file."), "error");
    } finally {
      setDeleting(false);
    }
  }

  const cardBg = isDark
    ? "border-slate-800 bg-[#0F172A] text-slate-100"
    : "border-slate-200/80 bg-white text-slate-900 shadow-sm";

  return (
    <div className="space-y-6">
      {/* Hidden inputs */}
      <input
        ref={uploadInputRef}
        type="file"
        multiple
        accept={`${MEDIA_RULES.image.accept},${MEDIA_RULES.document.accept},${MEDIA_RULES.video.accept}`}
        onChange={(e) => handleUploadFiles(e.target.files)}
        className="sr-only"
      />
      <input
        ref={replaceInputRef}
        type="file"
        accept={replaceTarget ? MEDIA_RULES[replaceTarget.mediaType]?.accept : "*"}
        onChange={(e) => handleReplaceFile(e.target.files?.[0])}
        className="sr-only"
      />

      {/* Upload Dropzone Banner */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          handleUploadFiles(e.dataTransfer?.files);
        }}
        className={`relative overflow-hidden rounded-3xl border-2 border-dashed p-6 sm:p-8 text-center transition-all ${
          dragging
            ? "border-cyan-400 bg-cyan-500/10"
            : isDark
            ? "border-slate-700 bg-[#0F172A]"
            : "border-slate-300 bg-white"
        }`}
      >
        <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-600/25">
          {uploading ? (
            <Loader2 className="h-6 w-6 animate-spin" />
          ) : (
            <UploadCloud className="h-6 w-6" />
          )}
        </div>
        <h2 className="text-lg font-extrabold tracking-tight">
          {uploading ? `Uploading media... ${progress}%` : "Centralized Media Library"}
        </h2>
        <p className="mx-auto mt-1 max-w-xl text-xs text-slate-400">
          Drag &amp; drop images (JPG, PNG, WEBP, AVIF), documents (PDF, DOC,
          DOCX, XLS, XLSX, PPT), or videos (MP4, WEBM). Files are persisted on
          storage and indexed in MySQL.
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            disabled={uploading}
            onClick={() => uploadInputRef.current?.click()}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-2.5 text-xs font-bold text-white shadow-md hover:opacity-95 cursor-pointer disabled:opacity-60"
          >
            <UploadCloud className="h-4 w-4" />
            Upload Files
          </button>
          <button
            type="button"
            onClick={handleRefresh}
            className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-bold cursor-pointer ${
              isDark
                ? "border-slate-700 hover:bg-slate-800"
                : "border-slate-200 hover:bg-slate-50"
            }`}
          >
            <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`} />
            Refresh
          </button>
        </div>

        {uploading && (
          <div className="mx-auto mt-4 h-2 max-w-md overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-400 transition-all"
              style={{ width: `${Math.max(progress, 5)}%` }}
            />
          </div>
        )}
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        {[
          { label: "Total Files", val: counts.all, icon: HardDrive, tone: "text-blue-500" },
          { label: "Images", val: counts.image, icon: ImageIcon, tone: "text-cyan-500" },
          { label: "Documents", val: counts.document, icon: FileText, tone: "text-emerald-500" },
          { label: `Videos (${formatFileSize(totalBytes)})`, val: counts.video, icon: Film, tone: "text-violet-500" },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className={`rounded-2xl border p-4 ${cardBg}`}>
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-400">{s.label}</span>
                <Icon className={`h-4 w-4 ${s.tone}`} />
              </div>
              <p className="mt-2 text-2xl font-black">{s.val}</p>
            </div>
          );
        })}
      </div>

      {/* Filters & Grid */}
      <div className={`rounded-2xl border overflow-hidden ${cardBg}`}>
        <div
          className={`flex flex-wrap items-center justify-between gap-3 border-b px-5 py-4 ${
            isDark ? "border-slate-800" : "border-slate-100"
          }`}
        >
          <div className="flex flex-wrap gap-1.5">
            {[
              { key: "all", label: `All (${counts.all})` },
              { key: "image", label: `Images (${counts.image})` },
              { key: "document", label: `Documents (${counts.document})` },
              { key: "video", label: `Videos (${counts.video})` },
            ].map((t) => (
              <button
                key={t.key}
                type="button"
                onClick={() => setTypeFilter(t.key)}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                  typeFilter === t.key
                    ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow"
                    : isDark
                    ? "text-slate-400 hover:bg-slate-800 hover:text-white"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div
            className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-xs w-full sm:w-auto sm:min-w-[220px] ${
              isDark
                ? "border-slate-700 bg-slate-900 text-white"
                : "border-slate-200 bg-slate-50 text-slate-900"
            }`}
          >
            <Search className="h-3.5 w-3.5 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search filename or folder..."
              className="w-full bg-transparent outline-none"
            />
          </div>
        </div>

        <div className="p-5">
          {filtered.length === 0 ? (
            <div className="py-14 text-center space-y-2">
              <ImageIcon className="mx-auto h-9 w-9 text-slate-400 opacity-50" />
              <p className="text-xs font-semibold text-slate-400">
                No uploaded media matches your filter yet.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
              {filtered.map((file) => (
                <div
                  key={file.id}
                  className={`group flex flex-col overflow-hidden rounded-2xl border transition-all hover:shadow-lg ${
                    isDark
                      ? "border-slate-800 bg-slate-900/70"
                      : "border-slate-200 bg-slate-50/70"
                  }`}
                >
                  <div className="relative flex h-40 items-center justify-center overflow-hidden bg-slate-900/5">
                    {file.mediaType === "image" ? (
                      <img
                        src={file.url}
                        alt={file.altText || file.originalName}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : file.mediaType === "video" ? (
                      <video
                        src={file.url}
                        className="h-full w-full object-cover"
                        muted
                      />
                    ) : (
                      <div className="flex flex-col items-center gap-2 text-blue-500">
                        <FileText className="h-10 w-10" />
                        <span className="rounded-full bg-blue-500/10 px-2.5 py-0.5 text-[10px] font-bold uppercase">
                          {file.originalName.split(".").pop()}
                        </span>
                      </div>
                    )}
                    <span className="absolute left-2.5 top-2.5 rounded-full bg-slate-950/75 px-2.5 py-0.5 text-[10px] font-bold uppercase text-white backdrop-blur">
                      {file.mediaType}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-3.5 gap-3">
                    <div>
                      <p className="truncate text-xs font-bold" title={file.originalName}>
                        {file.originalName}
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-400">
                        {formatFileSize(file.fileSize)} • {file.folder}
                      </p>
                      <p className="text-[10px] text-slate-400">
                        {new Date(file.createdAt).toLocaleDateString()}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-1 border-t border-slate-200/70 dark:border-slate-800 pt-2.5">
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => setSelectedFile(file)}
                          title="Preview & Details"
                          className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-500/10 hover:text-blue-500 cursor-pointer"
                        >
                          <Eye className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setReplaceTarget(file);
                            setTimeout(() => replaceInputRef.current?.click(), 0);
                          }}
                          title="Replace File"
                          className="rounded-lg p-1.5 text-slate-400 hover:bg-blue-500/10 hover:text-blue-500 cursor-pointer"
                        >
                          <RefreshCw className="h-3.5 w-3.5" />
                        </button>
                        <a
                          href={`${file.url}?download=1`}
                          title="Download File"
                          className="rounded-lg p-1.5 text-slate-400 hover:bg-emerald-500/10 hover:text-emerald-500"
                        >
                          <Download className="h-3.5 w-3.5" />
                        </a>
                        <button
                          type="button"
                          onClick={() => {
                            navigator.clipboard?.writeText(file.url);
                            showToast("File reference copied.", "info");
                          }}
                          title="Copy Reference"
                          className="rounded-lg p-1.5 text-slate-400 hover:bg-cyan-500/10 hover:text-cyan-500 cursor-pointer"
                        >
                          <Copy className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(file)}
                        title="Delete File"
                        className="rounded-lg p-1.5 text-rose-500 hover:bg-rose-500/10 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Preview / Details Modal */}
      <AdminModalPortal
        open={Boolean(selectedFile)}
        onClose={() => setSelectedFile(null)}
      >
        {selectedFile && (
          <div className={`bgx-modal-pop w-full max-w-2xl max-h-[90vh] overflow-y-auto admin-modal-scroll rounded-[24px] border p-6 shadow-2xl ${cardBg}`}>
            <div className="flex items-center justify-between pb-3 border-b border-slate-200/70 dark:border-slate-800">
              <h3 className="truncate text-base font-extrabold">
                {selectedFile.originalName}
              </h3>
              <button
                type="button"
                onClick={() => setSelectedFile(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-500/10 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 space-y-4">
              {selectedFile.mediaType === "image" && (
                <img
                  src={selectedFile.url}
                  alt={selectedFile.originalName}
                  className="max-h-72 w-full rounded-xl object-contain bg-slate-950/5"
                />
              )}
              {selectedFile.mediaType === "video" && (
                <video
                  src={selectedFile.url}
                  controls
                  className="max-h-72 w-full rounded-xl bg-black"
                />
              )}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-slate-400 block">Type</span>
                  <strong className="uppercase">{selectedFile.mediaType}</strong>
                </div>
                <div>
                  <span className="text-slate-400 block">Size</span>
                  <strong>{formatFileSize(selectedFile.fileSize)}</strong>
                </div>
                <div>
                  <span className="text-slate-400 block">MIME Type</span>
                  <strong className="font-mono text-[11px]">{selectedFile.mimeType}</strong>
                </div>
                <div>
                  <span className="text-slate-400 block">Uploaded By</span>
                  <strong>{selectedFile.uploadedBy}</strong>
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <a
                  href={`${selectedFile.url}?download=1`}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700"
                >
                  <Download className="h-3.5 w-3.5" /> Download
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedFile(null)}
                  className={`rounded-xl border px-4 py-2 text-xs font-bold cursor-pointer ${
                    isDark ? "border-slate-700" : "border-slate-200"
                  }`}
                >
                  Close
                </button>
              </div>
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
          <div className={`bgx-modal-pop w-full max-w-md rounded-[24px] border p-6 shadow-2xl ${cardBg}`}>
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-500/15 text-rose-500">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-extrabold">Delete Media File</h3>
                <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                  Permanently delete <strong>{deleteTarget.originalName}</strong>{" "}
                  from storage and the MySQL Media Library? Make sure no active
                  website page references this file.
                </p>
              </div>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className={`rounded-xl border px-4 py-2 text-xs font-bold cursor-pointer ${
                  isDark ? "border-slate-700" : "border-slate-200"
                }`}
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={handleConfirmDelete}
                className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 text-xs font-bold text-white hover:bg-rose-700 cursor-pointer disabled:opacity-60"
              >
                {deleting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                Delete Permanently
              </button>
            </div>
          </div>
        )}
      </AdminModalPortal>
    </div>
  );
}
