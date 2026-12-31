import { NextResponse } from "next/server";
import pool from "@/lib/db";
import { requireAdminApiSession } from "@/lib/admin/auth";
import { hasPermission } from "@/lib/admin/permissions";
import { logActivity } from "@/lib/admin/dbStore";
import { validateMediaFile } from "@/lib/admin/mediaConfig";
import {
  deleteStoredFile,
  sanitizeFolder,
  saveUploadedFile,
} from "@/lib/admin/mediaStorage";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function mapMediaRow(r) {
  return {
    id: String(r.id),
    fileName: r.file_name,
    originalName: r.original_name,
    mimeType: r.mime_type,
    fileSize: Number(r.file_size),
    mediaType: r.media_type,
    storageProvider: r.storage_provider,
    storagePath: r.storage_path,
    url: r.public_url,
    folder: r.folder,
    altText: r.alt_text || "",
    uploadedBy: r.uploaded_by || "Administrator",
    createdAt: r.created_at,
    updatedAt: r.updated_at,
  };
}

export async function GET(request) {
  try {
    const { errorResponse } = await requireAdminApiSession();
    if (errorResponse) return errorResponse;

    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type");
    const folder = searchParams.get("folder");
    const q = (searchParams.get("q") || "").trim().toLowerCase();

    const conditions = [];
    const params = [];

    if (type && ["image", "document", "video"].includes(type)) {
      conditions.push("media_type = ?");
      params.push(type);
    }
    if (folder && folder !== "all") {
      conditions.push("folder = ?");
      params.push(sanitizeFolder(folder));
    }
    if (q) {
      conditions.push("(LOWER(original_name) LIKE ? OR LOWER(alt_text) LIKE ? OR LOWER(folder) LIKE ?)");
      const like = `%${q}%`;
      params.push(like, like, like);
    }

    const where = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";
    const [rows] = await pool.execute(
      `SELECT * FROM media_files ${where} ORDER BY created_at DESC`,
      params
    );

    return NextResponse.json(
      { files: rows.map(mapMediaRow) },
      { headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  } catch (error) {
    console.error("[Admin Media GET Error]", error);
    return NextResponse.json(
      { error: "Unable to load media library from database." },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  let saved = null;

  try {
    const { errorResponse, session } = await requireAdminApiSession();
    if (errorResponse) return errorResponse;

    if (!hasPermission(session.role, "content:manage")) {
      return NextResponse.json({ error: "Insufficient permissions." }, { status: 403 });
    }

    const formData = await request.formData();
    const file = formData.get("file");
    const expectedType = String(formData.get("expectedType") || "any").trim();
    const folder = sanitizeFolder(formData.get("folder") || "general");
    const altText = String(formData.get("altText") || "").trim().slice(0, 255) || null;

    if (!file || typeof file === "string") {
      return NextResponse.json({ error: "Please select a file to upload." }, { status: 400 });
    }

    const validation = validateMediaFile(
      { name: file.name, size: file.size, type: file.type },
      expectedType
    );
    if (!validation.valid) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    saved = await saveUploadedFile({
      buffer,
      originalName: file.name,
      mediaType: validation.mediaType,
      mimeType: file.type,
    });

    const [result] = await pool.execute(
      `INSERT INTO media_files
        (file_name, original_name, mime_type, file_size, media_type,
         storage_provider, storage_path, public_url, folder, alt_text, uploaded_by)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        saved.fileName,
        String(file.name).slice(0, 255),
        saved.mimeType,
        buffer.length,
        validation.mediaType,
        saved.storageProvider,
        saved.storagePath,
        saved.publicUrl,
        folder,
        altText,
        session.name || "Administrator",
      ]
    );

    const [rows] = await pool.execute("SELECT * FROM media_files WHERE id = ?", [
      result.insertId,
    ]);

    await logActivity({
      action: "Upload",
      module: "Media Library",
      summary: `Uploaded ${validation.mediaType} "${file.name}" (${folder})`,
      actor: session.name,
    });

    return NextResponse.json({ file: mapMediaRow(rows[0]) }, { status: 201 });
  } catch (error) {
    console.error("[Admin Media POST Error]", error);
    // Clean up orphaned file if DB insert failed
    if (saved) {
      const mType = saved.storagePath.split("/")[2];
      await deleteStoredFile(mType, saved.fileName);
    }
    return NextResponse.json(
      { error: error?.message || "Failed to upload file." },
      { status: 500 }
    );
  }
}
