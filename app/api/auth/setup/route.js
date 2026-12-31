
import { NextResponse } from "next/server";
import pool from "@/lib/db";

import {
  attachSessionCookie,
  hashPassword,
  needsInitialSetup,
} from "@/lib/admin/auth";

import { logActivity } from "@/lib/admin/dbStore";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request) {
  try {
    const setupRequired = await needsInitialSetup();

    if (!setupRequired) {
      return NextResponse.json(
        { error: "Initial setup is already completed." },
        { status: 403 }
      );
    }

    const body = await request.json().catch(() => ({}));

    const name =
      typeof body?.name === "string" ? body.name.trim() : "";

    const username =
      typeof body?.username === "string"
        ? body.username.trim().toLowerCase()
        : "";

    const email =
      typeof body?.email === "string"
        ? body.email.trim().toLowerCase()
        : "";

    const password =
      typeof body?.password === "string" ? body.password : "";

    if (name.length < 2) {
      return NextResponse.json(
        { error: "Full name must be at least 2 characters." },
        { status: 400 }
      );
    }

    if (!/^[a-z0-9._-]{3,40}$/.test(username)) {
      return NextResponse.json(
        {
          error:
            "Username must be 3-40 characters (letters, numbers, ., _, -).",
        },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid institutional email address." },
        { status: 400 }
      );
    }

    if (password.length < 8) {
      return NextResponse.json(
        { error: "Password must be at least 8 characters long." },
        { status: 400 }
      );
    }

    // Save the first Super Admin directly into MySQL.
    const passwordHash = hashPassword(password);

    const [result] = await pool.execute(
      `INSERT INTO admin_users
        (name, username, email, password_hash, role, is_active)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        name,
        username,
        email,
        passwordHash,
        "Super Admin",
        1,
      ]
    );

    const newAdmin = {
      id: String(result.insertId),
      name,
      username,
      email,
      role: "Super Admin",
    };

    // Persist setup audit log in MySQL.
    await logActivity({
      action: "Setup",
      module: "Authentication",
      summary: `Initial Super Admin account created for ${name}`,
      actor: name,
    });

    const response = NextResponse.json(
      {
        success: true,
        user: newAdmin,
      },
      { status: 201, headers: { "Cache-Control": "no-store, max-age=0" } }
    );

    await attachSessionCookie(response, newAdmin, true);

    return response;
  } catch (error) {
    console.error("[Auth Setup Error]", error);

    if (error.code === "ER_DUP_ENTRY") {
      return NextResponse.json(
        {
          error: "This username or email is already registered.",
        },
        { status: 409 }
      );
    }

    return NextResponse.json(
      { error: "Failed to initialize administrator account." },
      { status: 500 }
    );
  }
}
