import pool from "@/lib/db";
import MediaLibraryClient from "@/components/admin/MediaLibraryClient";

export const dynamic = "force-dynamic";

export default async function AdminMediaPage() {
  const [rows] = await pool.execute(
    "SELECT * FROM media_files ORDER BY created_at DESC"
  );
  const files = rows.map((r) => ({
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
  }));

  return <MediaLibraryClient initialFiles={files} />;
}
