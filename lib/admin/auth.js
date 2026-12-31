
import crypto from "node:crypto";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { NextResponse } from "next/server";
import pool from "@/lib/db";

import {
  SESSION_COOKIE_NAME,
  DEFAULT_SESSION_TTL_SECONDS,
  REMEMBER_SESSION_TTL_SECONDS,
  signSessionToken,
  verifySessionToken,
} from "./session";

export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

export function verifyPassword(password, storedHash) {
  if (!password || !storedHash || !storedHash.includes(":")) {
    return false;
  }

  const [salt, expectedHex] = storedHash.split(":");

  if (!salt || !expectedHex) return false;

  try {
    const derived = crypto.scryptSync(password, salt, 64);
    const expected = Buffer.from(expectedHex, "hex");

    if (derived.length !== expected.length) return false;

    return crypto.timingSafeEqual(derived, expected);
  } catch {
    return false;
  }
}

function getEnvAdminAccount() {
  const username = (
    process.env.ADMIN_USERNAME ||
    process.env.ADMIN_EMAIL ||
    ""
  ).trim().toLowerCase();

  const email = (
    process.env.ADMIN_EMAIL ||
    username
  ).trim().toLowerCase();

  const passwordHash = (process.env.ADMIN_PASSWORD_HASH || "").trim();
  const plainPassword = process.env.ADMIN_PASSWORD || "";

  if (!username || (!passwordHash && !plainPassword)) {
    return null;
  }

  return {
    id: "env-admin",
    username,
    email,
    name: process.env.ADMIN_NAME || "BGIEM Administrator",
    role: "Super Admin",
    passwordHash,
    plainPassword,
    active: true,
  };
}

// Check whether any administrator exists in MySQL.
export async function needsInitialSetup() {
  const [rows] = await pool.execute(
    "SELECT COUNT(*) AS total FROM admin_users"
  );

  const total = Number(rows[0]?.total || 0);
  const envAdmin = getEnvAdminAccount();

  return total === 0 && !envAdmin;
}

// Authenticate administrator using MySQL.
export async function authenticateCredentials(identifier, password) {
  const normalized = String(identifier || "").trim().toLowerCase();

  if (!normalized || !password) return null;

  const [rows] = await pool.execute(
    `SELECT
       id,
       name,
       username,
       email,
       password_hash,
       role,
       is_active
     FROM admin_users
     WHERE LOWER(username) = ? OR LOWER(email) = ?
     LIMIT 1`,
    [normalized, normalized]
  );

  const matched = rows[0];

  if (matched) {
    if (!matched.is_active || !verifyPassword(password, matched.password_hash)) {
      return null;
    }

    await pool.execute(
      "UPDATE admin_users SET last_login_at = NOW() WHERE id = ?",
      [matched.id]
    );

    return {
      id: String(matched.id),
      username: matched.username,
      email: matched.email,
      name: matched.name,
      role: matched.role || "Admin",
    };
  }

  // Optional environment-based backup administrator.
  const envAdmin = getEnvAdminAccount();

  if (
    envAdmin &&
    (envAdmin.username === normalized || envAdmin.email === normalized)
  ) {
    let valid = false;

    if (envAdmin.passwordHash) {
      valid = verifyPassword(password, envAdmin.passwordHash);
    } else if (envAdmin.plainPassword) {
      const a = Buffer.from(String(password));
      const b = Buffer.from(String(envAdmin.plainPassword));

      valid = a.length === b.length && crypto.timingSafeEqual(a, b);
    }

    if (valid) {
      return {
        id: envAdmin.id,
        username: envAdmin.username,
        email: envAdmin.email,
        name: envAdmin.name,
        role: envAdmin.role,
      };
    }
  }

  return null;
}

async function shouldUseSecureCookie() {
  if (process.env.COOKIE_SECURE === "true") return true;
  if (process.env.COOKIE_SECURE === "false") return false;
  if (process.env.VERCEL === "1") return true;

  try {
    const hdrs = await headers();
    const rawProto = (hdrs.get("x-forwarded-proto") || "").toLowerCase();
    const proto = rawProto.split(",")[0]?.trim() || "";
    const origin = (hdrs.get("origin") || "").toLowerCase();
    const referer = (hdrs.get("referer") || "").toLowerCase();

    if (
      proto === "https" ||
      origin.startsWith("https://") ||
      referer.startsWith("https://")
    ) {
      return true;
    }
  } catch {
    // Ignore header access errors.
  }

  return false;
}

export async function createSessionCookiePayload(user, rememberMe = false) {
  const ttl = rememberMe
    ? REMEMBER_SESSION_TTL_SECONDS
    : DEFAULT_SESSION_TTL_SECONDS;

  const token = signSessionToken(
    {
      sub: String(user.id),
      username: user.username,
      name: user.name,
      role: user.role,
    },
    ttl
  );

  const isSecure = await shouldUseSecureCookie();

  return {
    name: SESSION_COOKIE_NAME,
    value: token,
    options: {
      httpOnly: true,
      secure: isSecure,
      sameSite: "lax",
      path: "/",
      ...(rememberMe ? { maxAge: ttl } : {}),
    },
  };
}

export async function attachSessionCookie(response, user, rememberMe = false) {
  const cookie = await createSessionCookiePayload(user, rememberMe);
  response.cookies.set(cookie.name, cookie.value, cookie.options);
  return response;
}

export async function setSessionCookie(user, rememberMe = false) {
  const cookie = await createSessionCookiePayload(user, rememberMe);
  const cookieStore = await cookies();
  cookieStore.set(cookie.name, cookie.value, cookie.options);
}

export async function clearSessionCookie() {
  const isSecure = await shouldUseSecureCookie();
  const cookieStore = await cookies();

  cookieStore.set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    secure: isSecure,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}

export async function getAdminSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;

  if (!token) return null;

  const payload = verifySessionToken(token);

  if (!payload) return null;

  // Environment-based backup administrator.
  if (payload.sub === "env-admin") {
    const envAdmin = getEnvAdminAccount();

    if (!envAdmin) return null;

    return {
      id: envAdmin.id,
      username: envAdmin.username,
      email: envAdmin.email,
      name: envAdmin.name,
      role: envAdmin.role,
      exp: payload.exp,
    };
  }

  // Verify that the MySQL administrator still exists and is active.
  const [rows] = await pool.execute(
    `SELECT id, name, username, email, role, is_active
     FROM admin_users
     WHERE id = ?
     LIMIT 1`,
    [payload.sub]
  );

  const user = rows[0];

  if (!user || !user.is_active) {
    return null;
  }

  return {
    id: String(user.id),
    username: user.username,
    email: user.email,
    name: user.name,
    role: user.role || payload.role || "Admin",
    exp: payload.exp,
  };
}

export async function requireAdminSession() {
  const session = await getAdminSession();

  if (!session) {
    redirect("/login");
  }

  return session;
}

export async function requireAdminApiSession() {
  const session = await getAdminSession();

  if (!session) {
    return {
      errorResponse: NextResponse.json(
        { error: "Unauthorized. Administrator session required." },
        { status: 401 }
      ),
      session: null,
    };
  }

  return {
    errorResponse: null,
    session,
  };
}
