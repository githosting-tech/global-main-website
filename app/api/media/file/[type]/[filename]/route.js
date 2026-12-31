import fs from "node:fs";
import { NextResponse } from "next/server";
import {
  getMimeFromFileName,
  resolveStoragePath,
} from "@/lib/admin/mediaStorage";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request, { params }) {
  try {
    const { type, filename } = await params;
    const filePath = resolveStoragePath(type, filename);
    if (!filePath) {
      return NextResponse.json({ error: "Invalid file path." }, { status: 400 });
    }

    let stat;
    try {
      stat = await fs.promises.stat(filePath);
    } catch {
      return NextResponse.json({ error: "File not found." }, { status: 404 });
    }

    if (!stat.isFile()) {
      return NextResponse.json({ error: "File not found." }, { status: 404 });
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

    // Support HTTP Range requests for smooth video playback & seeking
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
  } catch (error) {
    console.error("[Public Media Serve Error]", error);
    return NextResponse.json({ error: "Unable to serve file." }, { status: 500 });
  }
}
