import fs from "node:fs";
import { NextResponse } from "next/server";
import {
  getBlobUrlForMedia,
  getMimeFromFileName,
  isSafeFileName,
  isValidMediaType,
  resolveStoragePath,
} from "@/lib/admin/mediaStorage";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request, { params }) {
  try {
    const { type, filename } = await params;
    if (!isValidMediaType(type) || !isSafeFileName(filename)) {
      return NextResponse.json({ error: "Invalid file path." }, { status: 400 });
    }

    const mimeType = getMimeFromFileName(filename);
    const { searchParams } = new URL(request.url);
    const forceDownload = searchParams.get("download") === "1";

    const headers = {
      "Content-Type": mimeType,
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "public, max-age=31536000, immutable",
      "Accept-Ranges": "bytes",
    };

    if (forceDownload || type === "document") {
      headers["Content-Disposition"] = `${
        forceDownload ? "attachment" : "inline"
      }; filename="${filename.replace(/"/g, "")}"`;
    }

    // 1. Check local disk first (serves any legacy/offline local uploads)
    const filePath = resolveStoragePath(type, filename);
    let stat = null;
    if (filePath) {
      try {
        const candidate = await fs.promises.stat(filePath);
        if (candidate.isFile()) stat = candidate;
      } catch {
        stat = null;
      }
    }

    if (stat && filePath) {
      const range = request.headers.get("range");
      if (range && type === "video") {
        const match = /bytes=(\d*)-(\d*)/.exec(range);
        if (match) {
          const start = match[1] ? Number(match[1]) : 0;
          const end = match[2] ? Math.min(Number(match[2]), stat.size - 1) : stat.size - 1;
          if (start <= end && start < stat.size) {
            const chunkSize = end - start + 1;
            const fileHandle = await fs.promises.open(filePath, "r");
            const buffer = Buffer.alloc(chunkSize);
            await fileHandle.read(buffer, 0, chunkSize, start);
            await fileHandle.close();

            return new NextResponse(buffer, {
              status: 206,
              headers: {
                ...headers,
                "Content-Range": `bytes ${start}-${end}/${stat.size}`,
                "Content-Length": String(chunkSize),
              },
            });
          }
        }
      }

      const buffer = await fs.promises.readFile(filePath);
      headers["Content-Length"] = String(buffer.length);
      return new NextResponse(buffer, { status: 200, headers });
    }

    // 2. Stream from Vercel Blob storage
    const blobTarget = getBlobUrlForMedia(type, filename);
    if (!blobTarget) {
      return NextResponse.json({ error: "File not found." }, { status: 404 });
    }

    const fetchHeaders = {};
    if (blobTarget.access === "private") {
      fetchHeaders.Authorization = `Bearer ${blobTarget.token}`;
    }
    const range = request.headers.get("range");
    if (range && type === "video") {
      fetchHeaders.Range = range;
    }

    const blobRes = await fetch(blobTarget.url, {
      headers: fetchHeaders,
      cache: "no-store",
    });

    if (!blobRes.ok) {
      return NextResponse.json(
        { error: blobRes.status === 404 ? "File not found." : "Unable to serve file." },
        { status: blobRes.status === 404 ? 404 : 502 }
      );
    }

    const contentType = blobRes.headers.get("content-type");
    if (contentType) headers["Content-Type"] = contentType;
    const contentLength = blobRes.headers.get("content-length");
    if (contentLength) headers["Content-Length"] = contentLength;
    const contentRange = blobRes.headers.get("content-range");
    if (contentRange) headers["Content-Range"] = contentRange;

    return new NextResponse(blobRes.body, {
      status: blobRes.status === 206 ? 206 : 200,
      headers,
    });
  } catch (error) {
    console.error("[Public Media Serve Error]", error);
    return NextResponse.json({ error: "Unable to serve file." }, { status: 500 });
  }
}
