import { NextResponse } from "next/server";
import pool from "@/lib/db";
import { requireAdminApiSession } from "@/lib/admin/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const DOC_COLUMN_MAP = {
  pan: "pan_document",
  aadhaar: "aadhaar_document",
  bank: "bank_statement_document",
};

function sanitizeFilename(name, fallback = "document") {
  const clean = String(name || fallback)
    .replace(/[\r\n"\\/:*?<>|]+/g, "_")
    .trim();
  return clean || fallback;
}

function getBlobStoreUrl(pathname) {
  const token = process.env.PRIVATE_BLOB_READ_WRITE_TOKEN || "";
  const parts = token.split("_");
  if (parts.length < 4 || !parts[3]) return null;
  const storeId = parts[3].toLowerCase();
  const safePath = String(pathname || "")
    .split("/")
    .map((seg) => encodeURIComponent(seg))
    .join("/");
  return `https://${storeId}.private.blob.vercel-storage.com/${safePath}`;
}

export async function GET(request) {
  try {
    const { errorResponse } = await requireAdminApiSession();
    if (errorResponse) return errorResponse;

    const url = new URL(request.url);
    const id = Number(url.searchParams.get("id"));
    const docKey = url.searchParams.get("doc") || "";
    const forceDownload = url.searchParams.get("download") === "1";

    const column = DOC_COLUMN_MAP[docKey];
    if (!Number.isInteger(id) || id <= 0 || !column) {
      return NextResponse.json(
        { error: "Invalid document request parameters." },
        { status: 400 }
      );
    }

    const [rows] = await pool.execute(
      `SELECT id, reference_id, ${column} AS docValue FROM tcs_invigilators WHERE id = ? LIMIT 1`,
      [id]
    );
    if (rows.length === 0) {
      return NextResponse.json({ error: "Record not found." }, { status: 404 });
    }

    const raw = rows[0].docValue;
    if (!raw || typeof raw !== "string") {
      return NextResponse.json({ error: "Document not found." }, { status: 404 });
    }

    // Local Media Library or external HTTP URL
    if (raw.startsWith("/api/media/file/") || raw.startsWith("/uploads/")) {
      const target = forceDownload
        ? `${raw}${raw.includes("?") ? "&" : "?"}download=1`
        : raw;
      return NextResponse.redirect(new URL(target, request.url));
    }
    if (raw.startsWith("https://") || raw.startsWith("http://")) {
      return NextResponse.redirect(raw);
    }

    // Vercel Private Blob JSON metadata
    let meta;
    try {
      meta = JSON.parse(raw);
    } catch {
      return NextResponse.json(
        { error: "Unsupported document metadata format." },
        { status: 400 }
      );
    }

    const pathname = String(meta?.pathname || "");
    if (
      !pathname ||
      !pathname.startsWith("tcs-invigilators/") ||
      pathname.includes("..") ||
      pathname.includes("\\")
    ) {
      return NextResponse.json(
        { error: "Invalid document path." },
        { status: 400 }
      );
    }

    const token = process.env.PRIVATE_BLOB_READ_WRITE_TOKEN;
    const blobUrl = getBlobStoreUrl(pathname);
    if (!token || !blobUrl) {
      return NextResponse.json(
        { error: "Private blob storage is not configured on the server." },
        { status: 503 }
      );
    }

    const blobRes = await fetch(blobUrl, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });

    if (!blobRes.ok) {
      return NextResponse.json(
        { error: "Unable to retrieve document from storage." },
        { status: blobRes.status === 404 ? 404 : 502 }
      );
    }

    const filename = sanitizeFilename(
      meta?.filename || pathname.split("/").pop(),
      `${rows[0].reference_id}-${docKey}`
    );
    const contentType =
      meta?.contentType ||
      blobRes.headers.get("content-type") ||
      "application/octet-stream";

    const headers = {
      "Content-Type": contentType,
      "Content-Disposition": `${forceDownload ? "attachment" : "inline"}; filename="${filename}"`,
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "private, no-store, max-age=0",
    };
    const contentLength = blobRes.headers.get("content-length");
    if (contentLength) {
      headers["Content-Length"] = contentLength;
    }

    return new NextResponse(blobRes.body, { status: 200, headers });
  } catch (error) {
    console.error("[TCS Document Proxy Error]", error?.message || error);
    return NextResponse.json(
      { error: "Failed to load document." },
      { status: 500 }
    );
  }
}
