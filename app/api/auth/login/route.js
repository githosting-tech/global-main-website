
import { NextResponse } from "next/server";
import {
  attachSessionCookie,
  authenticateCredentials,
  needsInitialSetup,
} from "@/lib/admin/auth";
import { logActivity } from "@/lib/admin/dbStore";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request) {
  try {
    // Check whether an administrator account exists in MySQL.
    const setupRequired = await needsInitialSetup();

    if (setupRequired) {
      return NextResponse.json(
        {
          error:
            "Administrator account is not configured yet. Please create an administrator account first.",
        },
        { status: 400 }
      );
    }

    const body = await request.json().catch(() => ({}));

    const username =
      typeof body?.username === "string" ? body.username.trim() : "";

    const password =
      typeof body?.password === "string" ? body.password : "";

    const rememberMe = Boolean(body?.rememberMe);

    if (!username || !password) {
      return NextResponse.json(
        { error: "Please enter both username/email and password." },
        { status: 400 }
      );
    }

    // Authenticate against MySQL.
    const user = await authenticateCredentials(username, password);

    if (!user) {
      return NextResponse.json(
        { error: "Invalid administrator username or password." },
        { status: 401 }
      );
    }

    // Persist login audit log in MySQL.
    await logActivity({
      action: "Login",
      module: "Authentication",
      summary: `${user.name} (${user.role}) signed in to the admin portal`,
      actor: user.name,
    });

    const response = NextResponse.json(
      {
        success: true,
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          name: user.name,
          role: user.role,
        },
      },
      { headers: { "Cache-Control": "no-store, max-age=0" } }
    );

    await attachSessionCookie(response, user, rememberMe);

    return response;
  } catch (error) {
    console.error("[Auth Login Error]", error);

    return NextResponse.json(
      { error: "Unable to process login request right now." },
      { status: 500 }
    );
  }
}
