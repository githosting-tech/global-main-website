import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { del, put } from "@vercel/blob";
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

export function isValidMediaType(mediaType) {
  return ALLOWED_TYPES.has(mediaType);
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

function getBlobConfig() {
  if (process.env.PRIVATE_BLOB_READ_WRITE_TOKEN) {
    return {
      token: process.env.PRIVATE_BLOB_READ_WRITE_TOKEN,
      access: "private",
      hostSuffix: "private",
      provider: "vercel-blob-private",
    };
  }
  if (process.env.BLOB_READ_WRITE_TOKEN) {
    return {
      token: process.env.BLOB_READ_WRITE_TOKEN,
      access: "public",
      hostSuffix: "public",
      provider: "vercel-blob",
    };
  }
  return null;
}

function getBlobPathname(mediaType, fileName) {
  if (!ALLOWED_TYPES.has(mediaType) || !isSafeFileName(fileName)) {
    return null;
  }
  return `media/${mediaType}/${fileName}`;
}

export function getBlobUrlForMedia(mediaType, fileName) {
  const cfg = getBlobConfig();
  const pathname = getBlobPathname(mediaType, fileName);
  if (!cfg || !pathname) return null;

  const parts = cfg.token.split("_");
  if (parts.length < 4 || !parts[3]) return null;
  const storeId = parts[3].toLowerCase();
  const safePath = pathname
    .split("/")
    .map((seg) => encodeURIComponent(seg))
    .join("/");

  return {
    url: `https://${storeId}.${cfg.hostSuffix}.blob.vercel-storage.com/${safePath}`,
    token: cfg.token,
    access: cfg.access,
    pathname,
  };
}

/**
 * Persists an uploaded file to Vercel Blob when configured (required on read-only
 * serverless platforms like Vercel), falling back to local disk for offline dev.
 */
export async function saveUploadedFile({ buffer, originalName, mediaType, mimeType }) {
  if (!ALLOWED_TYPES.has(mediaType)) {
    throw new Error("Invalid media type.");
  }

  const ext = getExtension(originalName) || "";
  const base = sanitizeBaseName(originalName);
  const uniqueName = `${base}-${Date.now()}-${crypto.randomBytes(4).toString("hex")}${ext}`;
  const resolvedMime = mimeType || getMimeFromFileName(uniqueName);
  const publicUrl = `/api/media/file/${mediaType}/${uniqueName}`;

  const blobCfg = getBlobConfig();
  if (blobCfg) {
    const pathname = getBlobPathname(mediaType, uniqueName);
    await put(pathname, buffer, {
      access: blobCfg.access,
      token: blobCfg.token,
      contentType: resolvedMime,
      addRandomSuffix: false,
    });

    return {
      fileName: uniqueName,
      mediaType,
      storageProvider: blobCfg.provider,
      storagePath: pathname,
      publicUrl,
      mimeType: resolvedMime,
    };
  }

  const typeDir = path.resolve(STORAGE_ROOT, mediaType);
  const fullPath = resolveStoragePath(mediaType, uniqueName);
  if (!fullPath) {
    throw new Error("Unable to resolve safe storage path.");
  }

  await fs.promises.mkdir(typeDir, { recursive: true });
  await fs.promises.writeFile(fullPath, buffer);

  const relativePath = `storage/uploads/${mediaType}/${uniqueName}`;

  return {
    fileName: uniqueName,
    mediaType,
    storageProvider: "local-disk",
    storagePath: relativePath,
    publicUrl,
    mimeType: resolvedMime,
  };
}

export async function deleteStoredFile(mediaType, fileName) {
  let deleted = false;
  const blobCfg = getBlobConfig();
  const pathname = getBlobPathname(mediaType, fileName);

  if (blobCfg && pathname) {
    try {
      await del(pathname, { token: blobCfg.token });
      deleted = true;
    } catch (err) {
      console.error("[MediaStorage Blob Delete Error]", err?.message || err);
    }
  }

  const fullPath = resolveStoragePath(mediaType, fileName);
  if (fullPath) {
    try {
      await fs.promises.unlink(fullPath);
      deleted = true;
    } catch (err) {
      if (err?.code !== "ENOENT") {
        console.error("[MediaStorage Delete Error]", err?.message || err);
      }
    }
  }

  return deleted;
}
