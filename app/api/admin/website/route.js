import { NextResponse } from "next/server";
import { requireAdminApiSession } from "@/lib/admin/auth";
import { hasPermission } from "@/lib/admin/permissions";
import {
  getWebsiteContentFromDb,
  logActivity,
  updateWebsiteContentInDb,
} from "@/lib/admin/dbStore";
import { invalidateSiteCache } from "@/lib/admin/revalidate";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const { errorResponse } = await requireAdminApiSession();
    if (errorResponse) return errorResponse;

    const websiteContent = await getWebsiteContentFromDb();
    return NextResponse.json(
      { websiteContent },
      { headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  } catch (error) {
    console.error("[Admin Website GET Error]", error);
    return NextResponse.json(
      { error: "Unable to load website settings from database." },
      { status: 500 }
    );
  }
}

async function handleUpdate(request) {
  try {
    const { errorResponse, session } = await requireAdminApiSession();
    if (errorResponse) return errorResponse;

    if (!hasPermission(session.role, "content:manage")) {
      return NextResponse.json({ error: "Insufficient permissions." }, { status: 403 });
    }

    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
    }

    const updated = await updateWebsiteContentInDb(body);

    await logActivity({
      action: "Update",
      module: "Website Management",
      summary: "Updated institutional profile, leadership & contact metadata",
      actor: session.name,
    });

    invalidateSiteCache("websiteContent");
    return NextResponse.json({ websiteContent: updated });
  } catch (error) {
    console.error("[Admin Website PATCH Error]", error);
    return NextResponse.json(
      { error: "Failed to save website content to database." },
      { status: 500 }
    );
  }
}

export const PATCH = handleUpdate;
export const PUT = handleUpdate;
