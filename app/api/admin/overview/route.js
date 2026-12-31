import { NextResponse } from "next/server";
import { requireAdminApiSession } from "@/lib/admin/auth";
import { getDashboardSnapshotFromDb } from "@/lib/admin/dbStore";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const { errorResponse } = await requireAdminApiSession();
    if (errorResponse) return errorResponse;

    const snapshot = await getDashboardSnapshotFromDb();
    return NextResponse.json(snapshot, {
      headers: { "Cache-Control": "no-store, max-age=0" },
    });
  } catch (error) {
    console.error("[Admin Overview Error]", error);
    return NextResponse.json(
      { error: "Unable to load dashboard overview from database." },
      { status: 500 }
    );
  }
}
