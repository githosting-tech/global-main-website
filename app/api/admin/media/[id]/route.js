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

export async function PATCH(request, { params }) {
  let newlySaved = null;

  try {
    const { errorResponse, session } = await requireAdminApiSession();
    if (errorResponse) return errorResponse;

    if (!hasPermission(session.role, "content:manage")) {
      return NextResponse.json({ error: "Insufficient permissions." }, { status: 403 });
    }

    const { id } = await params;
    const numId = Number(id);
    if (!Number.isFinite(numId) || numId <= 0) {
      return NextResponse.json({ error: "Invalid media file id." }, { status: 400 });
    }

    const [existingRows] = await pool.execute(
      "SELECT * FROM media_files WHERE id = ? LIMIT 1",
      [numId]
    );
    if (existingRows.length === 0) {
      return NextResponse.json({ error: "Media file not found." }, { status: 404 });
    }
    const existing = existingRows[0];

    const contentType = request.headers.get("content-type") || "";

    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      const file = formData.get("file");
      const folder = formData.has("folder")
        ? sanitizeFolder(formData.get("folder"))
        : existing.folder;
      const altText = formData.has("altText")
        ? String(formData.get("altText") || "").trim().slice(0, 255) || null
        : existing.alt_text;

      if (!file || typeof file === "string") {
        return NextResponse.json(
          { error: "Please select a replacement file." },
          { status: 400 }
        );
      }

      const validation = validateMediaFile(
        { name: file.name, size: file.size, type: file.type },
        existing.media_type
      );
      if (!validation.valid) {
        return NextResponse.json({ error: validation.error }, { status: 400 });
      }

      const buffer = Buffer.from(await file.arrayBuffer());
      newlySaved = await saveUploadedFile({
        buffer,
        originalName: file.name,
        mediaType: validation.mediaType,
        mimeType: file.type,
      });

      // Update MySQL FIRST before deleting old file
      await pool.execute(
        `UPDATE media_files
         SET file_name = ?, original_name = ?, mime_type = ?, file_size = ?,
             storage_provider = ?, storage_path = ?, public_url = ?, folder = ?,
             alt_text = ?, uploaded_by = ?
         WHERE id = ?`,
        [
          newlySaved.fileName,
          String(file.name).slice(0, 255),
          newlySaved.mimeType,
          buffer.length,
          newlySaved.storageProvider,
          newlySaved.storagePath,
          newlySaved.publicUrl,
          folder,
          altText,
          session.name || "Administrator",
          numId,
        ]
      );

      // Now safe to delete the replaced file from disk
      await deleteStoredFile(existing.media_type, existing.file_name);

      await logActivity({
        action: "Replace",
        module: "Media Library",
        summary: `Replaced "${existing.original_name}" with "${file.name}"`,
        actor: session.name,
      });
    } else {
      const body = await request.json().catch(() => ({}));
      const folder = body.folder !== undefined ? sanitizeFolder(body.folder) : existing.folder;
      const altText =
        body.altText !== undefined
          ? String(body.altText || "").trim().slice(0, 255) || null
          : existing.alt_text;

      await pool.execute(
        "UPDATE media_files SET folder = ?, alt_text = ? WHERE id = ?",
        [folder, altText, numId]
      );
    }

    const [updatedRows] = await pool.execute(
      "SELECT * FROM media_files WHERE id = ? LIMIT 1",
      [numId]
    );
    return NextResponse.json({ file: mapMediaRow(updatedRows[0]) });
  } catch (error) {
    console.error("[Admin Media PATCH Error]", error);
    if (newlySaved) {
      const mType = newlySaved.storagePath.split("/")[2];
      await deleteStoredFile(mType, newlySaved.fileName);
    }
    return NextResponse.json(
      { error: "Failed to update media file." },
      { status: 500 }
    );
  }
}

export async function DELETE(request, { params }) {
  try {
    const { errorResponse, session } = await requireAdminApiSession();
    if (errorResponse) return errorResponse;

    if (!hasPermission(session.role, "content:manage")) {
      return NextResponse.json({ error: "Insufficient permissions." }, { status: 403 });
    }

    const { id } = await params;
    const numId = Number(id);
    if (!Number.isFinite(numId) || numId <= 0) {
      return NextResponse.json({ error: "Invalid media file id." }, { status: 400 });
    }

    const [rows] = await pool.execute(
      "SELECT * FROM media_files WHERE id = ? LIMIT 1",
      [numId]
    );
    if (rows.length === 0) {
      return NextResponse.json({ error: "Media file not found." }, { status: 404 });
    }

    const target = rows[0];
    await pool.execute("DELETE FROM media_files WHERE id = ?", [numId]);
    await deleteStoredFile(target.media_type, target.file_name);

    await logActivity({
      action: "Delete",
      module: "Media Library",
      summary: `Deleted ${target.media_type} "${target.original_name}"`,
      actor: session.name,
    });

    return NextResponse.json({ success: true, deletedId: String(numId) });
  } catch (error) {
    console.error("[Admin Media DELETE Error]", error);
    return NextResponse.json(
      { error: "Failed to delete media file." },
      { status: 500 }
    );
  }
}
