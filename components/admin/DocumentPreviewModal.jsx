"use client";

import { Download, ExternalLink, FileText, X } from "lucide-react";
import { useAdmin } from "./AdminThemeContext";
import AdminModalPortal from "./AdminModalPortal";
import { formatFileSize } from "@/lib/admin/mediaConfig";

export default function DocumentPreviewModal({
  previewDoc,
  onClose,
}) {
  const { theme } = useAdmin();
  const isDark = theme === "dark";

  return (
    <AdminModalPortal
      open={Boolean(previewDoc)}
      onClose={onClose}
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
            className={`flex shrink-0 flex-wrap items-center justify-between gap-3 border-b px-4 sm:px-6 py-4 ${
              isDark
                ? "border-cyan-400/15 bg-[#0A1A33]/90"
                : "border-slate-200 bg-slate-50"
            }`}
          >
            <div className="min-w-0 flex-1 basis-[200px]">
              <h3 className="truncate text-base font-extrabold">
                {previewDoc.label}
                {previewDoc.subtitle ? ` — ${previewDoc.subtitle}` : ""}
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
                onClick={onClose}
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

          <div className="admin-modal-scroll flex-1 overflow-auto bg-slate-950/30 p-3 sm:p-4 flex items-center justify-center min-h-[260px] sm:min-h-[420px]">
            {previewDoc.meta.isPdf ? (
              <iframe
                src={previewDoc.meta.previewUrl}
                title={previewDoc.meta.filename}
                className="h-[56vh] sm:h-[68vh] w-full rounded-xl border border-cyan-400/20 bg-white"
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
              isDark
                ? "border-cyan-400/15 bg-[#0A1A33]/90"
                : "border-slate-200 bg-slate-50"
            }`}
          >
            <span>
              File:{" "}
              <strong className={isDark ? "text-white" : "text-slate-800"}>
                {previewDoc.meta.filename}
              </strong>
            </span>
            <span>
              {previewDoc.meta.contentType || "stored file"} •{" "}
              {previewDoc.meta.size
                ? formatFileSize(previewDoc.meta.size)
                : "Stored"}
            </span>
          </div>
        </div>
      )}
    </AdminModalPortal>
  );
}
