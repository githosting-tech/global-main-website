import { NextResponse } from "next/server";
import { clearSessionCookie, getAdminSession } from "@/lib/admin/auth";
import { logActivity } from "@/lib/admin/dbStore";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST() {
  try {
    const session = await getAdminSession();
    if (session) {
      await logActivity({
        action: "Logout",
        module: "Authentication",
        summary: `${session.name} signed out of the admin portal`,
        actor: session.name,
      });
    }

    await clearSessionCookie();
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[Auth Logout Error]", error);
    await clearSessionCookie();
    return NextResponse.json({ success: true });
  }
}
