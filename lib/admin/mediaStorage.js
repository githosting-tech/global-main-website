import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { getExtension } from "./mediaConfig";

const STORAGE_ROOT = path.resolve(process.cwd(), "storage", "uploads");
const ALLOWED_TYPES = new Set(["image", "document", "video"]);

const MIME_BY_EXT = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".avif": "image/avif",
  ".pdf": "application/pdf",
  ".doc": "application/msword",
  ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ".xls": "application/vnd.ms-excel",
  ".xlsx": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  ".ppt": "application/vnd.ms-powerpoint",
  ".pptx": "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  ".csv": "text/csv; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".ogg": "video/ogg",
  ".mov": "video/quicktime",
};

export function sanitizeFolder(folder = "general") {
  const clean = String(folder || "general")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return clean || "general";
}

export function sanitizeBaseName(originalName = "file") {
  const ext = getExtension(originalName);
  const base = originalName.slice(0, originalName.length - ext.length);
  const safe = base
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  return safe || "upload";
}

export function isSafeFileName(name) {
  return (
    typeof name === "string" &&
    name.length > 0 &&
    name.length <= 200 &&
    !name.includes("..") &&
    !name.includes("/") &&
    !name.includes("\\") &&
    /^[a-zA-Z0-9._-]+$/.test(name)
  );
}

export function resolveStoragePath(mediaType, fileName) {
  if (!ALLOWED_TYPES.has(mediaType) || !isSafeFileName(fileName)) {
    return null;
  }
  const typeDir = path.resolve(STORAGE_ROOT, mediaType);
  const target = path.resolve(typeDir, fileName);
  if (!target.startsWith(typeDir + path.sep)) {
    return null;
  }
  return target;
}

export function getMimeFromFileName(fileName) {
  const ext = getExtension(fileName);
  return MIME_BY_EXT[ext] || "application/octet-stream";
}

/**
 * Persists an uploaded file buffer outside `.next/` so files survive server restarts and builds.
 * Structured as a pluggable adapter: swap this module to `@vercel/blob` when deploying to serverless.
 */
export async function saveUploadedFile({ buffer, originalName, mediaType, mimeType }) {
  if (!ALLOWED_TYPES.has(mediaType)) {
    throw new Error("Invalid media type.");
  }

  const ext = getExtension(originalName) || "";
  const base = sanitizeBaseName(originalName);
  const uniqueName = `${base}-${Date.now()}-${crypto.randomBytes(4).toString("hex")}${ext}`;
  const typeDir = path.resolve(STORAGE_ROOT, mediaType);
  const fullPath = resolveStoragePath(mediaType, uniqueName);
  if (!fullPath) {
    throw new Error("Unable to resolve safe storage path.");
  }

  await fs.promises.mkdir(typeDir, { recursive: true });
  await fs.promises.writeFile(fullPath, buffer);

  const relativePath = `storage/uploads/${mediaType}/${uniqueName}`;
  const publicUrl = `/api/media/file/${mediaType}/${uniqueName}`;

  return {
    fileName: uniqueName,
    storageProvider: "local-disk",
    storagePath: relativePath,
    publicUrl,
    mimeType: mimeType || getMimeFromFileName(uniqueName),
  };
}

export async function deleteStoredFile(mediaType, fileName) {
  const fullPath = resolveStoragePath(mediaType, fileName);
  if (!fullPath) return false;
  try {
    await fs.promises.unlink(fullPath);
    return true;
  } catch (err) {
    if (err?.code === "ENOENT") return false;
    console.error("[MediaStorage Delete Error]", err?.message || err);
    return false;
  }
}
