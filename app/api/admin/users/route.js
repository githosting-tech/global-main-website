import { NextResponse } from "next/server";
import pool from "@/lib/db";
import { hashPassword, requireAdminApiSession } from "@/lib/admin/auth";
import { ADMIN_ROLES, canManageUsers } from "@/lib/admin/permissions";
import { getAdminUsersFromDb, logActivity } from "@/lib/admin/dbStore";
import { invalidateSiteCache } from "@/lib/admin/revalidate";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const { errorResponse, session } = await requireAdminApiSession();
    if (errorResponse) return errorResponse;

    const users = await getAdminUsersFromDb();
    return NextResponse.json(
      {
        users,
        canManage: canManageUsers(session.role),
        currentUserId: session.id,
      },
      { headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  } catch (error) {
    console.error("[Admin Users GET Error]", error);
    return NextResponse.json(
      { error: "Unable to load administrator accounts from database." },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const { errorResponse, session } = await requireAdminApiSession();
    if (errorResponse) return errorResponse;

    if (!canManageUsers(session.role)) {
      return NextResponse.json(
        { error: "Only Super Administrators can create admin users." },
        { status: 403 }
      );
    }

    const body = await request.json().catch(() => ({}));
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const username = typeof body?.username === "string" ? body.username.trim().toLowerCase() : "";
    const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
    const role = ADMIN_ROLES.includes(body?.role) ? body.role : "Admin";
    const password = typeof body?.password === "string" ? body.password : "";

    if (name.length < 2) {
      return NextResponse.json({ error: "Name must be at least 2 characters." }, { status: 400 });
    }
    if (!/^[a-z0-9._-]{3,40}$/.test(username)) {
      return NextResponse.json(
        { error: "Username must be 3-40 characters (letters, numbers, ., _, -)." },
        { status: 400 }
      );
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Valid email address is required." }, { status: 400 });
    }
    if (password.length < 8) {
      return NextResponse.json(
        { error: "Password must be at least 8 characters long." },
        { status: 400 }
      );
    }

    const passwordHash = hashPassword(password);
    const [result] = await pool.execute(
      `INSERT INTO admin_users (name, username, email, password_hash, role, is_active)
       VALUES (?, ?, ?, ?, ?, 1)`,
      [name, username, email, passwordHash, role]
    );

    const user = {
      id: String(result.insertId),
      name,
      username,
      email,
      role,
      active: true,
      createdAt: new Date().toISOString(),
      lastLoginAt: null,
    };

    await logActivity({
      action: "Create",
      module: "Admin Users",
      summary: `Added administrator ${name} (${role})`,
      actor: session.name,
    });

    invalidateSiteCache("adminUsers");
    return NextResponse.json({ user }, { status: 201 });
  } catch (error) {
    console.error("[Admin Users POST Error]", error);
    if (error?.code === "ER_DUP_ENTRY") {
      return NextResponse.json(
        { error: "An administrator with that username or email already exists." },
        { status: 409 }
      );
    }
    return NextResponse.json(
      { error: "Failed to create administrator account." },
      { status: 500 }
    );
  }
}

async function handleUpdate(request) {
  try {
    const { errorResponse, session } = await requireAdminApiSession();
    if (errorResponse) return errorResponse;

    if (!canManageUsers(session.role)) {
      return NextResponse.json(
        { error: "Only Super Administrators can update admin users." },
        { status: 403 }
      );
    }

    const body = await request.json().catch(() => ({}));
    const id = body?.id;
    if (!id) {
      return NextResponse.json({ error: "User id is required." }, { status: 400 });
    }

    if (String(id) === String(session.id) && body.active === false) {
      return NextResponse.json(
        { error: "You cannot deactivate your own active session account." },
        { status: 400 }
      );
    }

    const [rows] = await pool.execute(
      `SELECT id, name, username, email, role, is_active, created_at, last_login_at
       FROM admin_users WHERE id = ? LIMIT 1`,
      [id]
    );
    if (rows.length === 0) {
      return NextResponse.json({ error: "Admin user not found." }, { status: 404 });
    }

    const cur = rows[0];
    const nextName =
      typeof body.name === "string" && body.name.trim().length >= 2
        ? body.name.trim()
        : cur.name;
    const nextRole = ADMIN_ROLES.includes(body.role) ? body.role : cur.role;
    const nextActive = typeof body.active === "boolean" ? (body.active ? 1 : 0) : cur.is_active;

    if (typeof body.password === "string" && body.password.length > 0) {
      if (body.password.length < 8) {
        return NextResponse.json(
          { error: "New password must be at least 8 characters." },
          { status: 400 }
        );
      }
      await pool.execute(
        `UPDATE admin_users SET name = ?, role = ?, is_active = ?, password_hash = ? WHERE id = ?`,
        [nextName, nextRole, nextActive, hashPassword(body.password), id]
      );
    } else {
      await pool.execute(
        `UPDATE admin_users SET name = ?, role = ?, is_active = ? WHERE id = ?`,
        [nextName, nextRole, nextActive, id]
      );
    }

    await logActivity({
      action: "Update",
      module: "Admin Users",
      summary: `Updated administrator account ${nextName}`,
      actor: session.name,
    });

    invalidateSiteCache("adminUsers");
    return NextResponse.json({
      user: {
        id: String(cur.id),
        name: nextName,
        username: cur.username,
        email: cur.email,
        role: nextRole,
        active: Boolean(nextActive),
        createdAt: cur.created_at,
        lastLoginAt: cur.last_login_at || null,
      },
    });
  } catch (error) {
    console.error("[Admin Users PATCH Error]", error);
    return NextResponse.json(
      { error: "Failed to update administrator account." },
      { status: 500 }
    );
  }
}

export const PATCH = handleUpdate;
export const PUT = handleUpdate;

export async function DELETE(request) {
  try {
    const { errorResponse, session } = await requireAdminApiSession();
    if (errorResponse) return errorResponse;

    if (!canManageUsers(session.role)) {
      return NextResponse.json(
        { error: "Only Super Administrators can delete admin users." },
        { status: 403 }
      );
    }

    const url = new URL(request.url);
    const id = url.searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "User id is required." }, { status: 400 });
    }
    if (String(id) === String(session.id)) {
      return NextResponse.json(
        { error: "You cannot delete your own active administrator account." },
        { status: 400 }
      );
    }

    const [rows] = await pool.execute(
      "SELECT id, name FROM admin_users WHERE id = ? LIMIT 1",
      [id]
    );
    if (rows.length === 0) {
      return NextResponse.json({ error: "Admin user not found." }, { status: 404 });
    }

    await pool.execute("DELETE FROM admin_users WHERE id = ?", [id]);

    await logActivity({
      action: "Delete",
      module: "Admin Users",
      summary: `Removed administrator account ${rows[0].name}`,
      actor: session.name,
    });

    invalidateSiteCache("adminUsers");
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[Admin Users DELETE Error]", error);
    return NextResponse.json(
      { error: "Failed to delete administrator account." },
      { status: 500 }
    );
  }
}
