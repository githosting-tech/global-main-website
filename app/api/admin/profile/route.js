import { NextResponse } from "next/server";
import pool from "@/lib/db";
import {
  hashPassword,
  requireAdminApiSession,
  setSessionCookie,
  verifyPassword,
} from "@/lib/admin/auth";
import { logActivity } from "@/lib/admin/dbStore";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const { errorResponse, session } = await requireAdminApiSession();
  if (errorResponse) return errorResponse;

  return NextResponse.json(
    { profile: session },
    { headers: { "Cache-Control": "no-store, max-age=0" } }
  );
}

async function handleUpdate(request) {
  try {
    const { errorResponse, session } = await requireAdminApiSession();
    if (errorResponse) return errorResponse;

    if (session.id === "env-admin") {
      return NextResponse.json(
        {
          error:
            "Environment-configured administrator accounts must be updated via server environment variables.",
        },
        { status: 400 }
      );
    }

    const body = await request.json().catch(() => ({}));
    const [rows] = await pool.execute(
      `SELECT id, name, username, email, role, password_hash
       FROM admin_users WHERE id = ? LIMIT 1`,
      [session.id]
    );
    const cur = rows[0];
    if (!cur) {
      return NextResponse.json({ error: "Account not found." }, { status: 404 });
    }

    const nextName =
      typeof body.name === "string" && body.name.trim().length >= 2
        ? body.name.trim()
        : cur.name;
    const nextEmail =
      typeof body.email === "string" &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email.trim())
        ? body.email.trim().toLowerCase()
        : cur.email;

    if (body.newPassword) {
      if (!body.currentPassword || !verifyPassword(body.currentPassword, cur.password_hash)) {
        return NextResponse.json(
          { error: "Current password is incorrect." },
          { status: 400 }
        );
      }
      if (String(body.newPassword).length < 8) {
        return NextResponse.json(
          { error: "New password must be at least 8 characters long." },
          { status: 400 }
        );
      }
      await pool.execute(
        `UPDATE admin_users SET name = ?, email = ?, password_hash = ? WHERE id = ?`,
        [nextName, nextEmail, hashPassword(body.newPassword), session.id]
      );
    } else {
      await pool.execute(
        `UPDATE admin_users SET name = ?, email = ? WHERE id = ?`,
        [nextName, nextEmail, session.id]
      );
    }

    const updatedProfile = {
      id: String(cur.id),
      name: nextName,
      username: cur.username,
      email: nextEmail,
      role: cur.role,
    };

    await setSessionCookie(updatedProfile, true);

    await logActivity({
      action: "Update",
      module: "Profile",
      summary: `${nextName} updated their administrator profile`,
      actor: nextName,
    });

    return NextResponse.json({ profile: updatedProfile });
  } catch (error) {
    console.error("[Admin Profile PATCH Error]", error);
    if (error?.code === "ER_DUP_ENTRY") {
      return NextResponse.json(
        { error: "That email address is already in use." },
        { status: 409 }
      );
    }
    return NextResponse.json(
      { error: "Unable to update profile right now." },
      { status: 500 }
    );
  }
}

export const PATCH = handleUpdate;
export const PUT = handleUpdate;
