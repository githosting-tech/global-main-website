import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

export const SESSION_COOKIE_NAME = "bgiem_admin_session";
export const DEFAULT_SESSION_TTL_SECONDS = 60 * 60 * 12; // 12 hours
export const REMEMBER_SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

const LOCAL_DATA_DIR = path.join(process.cwd(), ".bgiem-data");
const TMP_DATA_DIR = path.join(os.tmpdir(), ".bgiem-data");

function getSessionSecret() {
  if (process.env.SESSION_SECRET && process.env.SESSION_SECRET.length >= 16) {
    return process.env.SESSION_SECRET;
  }

  if (process.env.VERCEL === "1" || process.env.NODE_ENV === "production") {
    if (!globalThis.__bgiemSessionSecretWarned) {
      globalThis.__bgiemSessionSecretWarned = true;
      console.error(
        "[Auth] SESSION_SECRET is missing or shorter than 16 characters. " +
          "Set SESSION_SECRET in your production environment variables so " +
          "sessions verify consistently across serverless instances."
      );
    }
  }

  if (globalThis.__bgiemSessionSecret) {
    return globalThis.__bgiemSessionSecret;
  }

  const dirs = process.env.VERCEL
    ? [TMP_DATA_DIR]
    : [LOCAL_DATA_DIR, TMP_DATA_DIR];

  for (const dir of dirs) {
    try {
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      const secretFile = path.join(dir, ".session-secret");
      if (fs.existsSync(secretFile)) {
        const existing = fs.readFileSync(secretFile, "utf8").trim();
        if (existing.length >= 32) {
          globalThis.__bgiemSessionSecret = existing;
          return existing;
        }
      }
      const generated = crypto.randomBytes(32).toString("hex");
      fs.writeFileSync(secretFile, generated, { encoding: "utf8", mode: 0o600 });
      globalThis.__bgiemSessionSecret = generated;
      return generated;
    } catch {
      // Try next writable location
    }
  }

  const ephemeral = crypto.randomBytes(32).toString("hex");
  globalThis.__bgiemSessionSecret = ephemeral;
  return ephemeral;
}

function toBase64Url(input) {
  return Buffer.from(input)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

function fromBase64Url(input) {
  const padded = input.replace(/-/g, "+").replace(/_/g, "/");
  const padLen = (4 - (padded.length % 4)) % 4;
  return Buffer.from(padded + "=".repeat(padLen), "base64").toString("utf8");
}

export function signSessionToken(payload, ttlSeconds = DEFAULT_SESSION_TTL_SECONDS) {
  const now = Math.floor(Date.now() / 1000);
  const header = { alg: "HS256", typ: "JWT" };
  const body = {
    sub: payload.sub,
    username: payload.username,
    name: payload.name,
    role: payload.role,
    iat: now,
    exp: now + ttlSeconds,
  };

  const encodedHeader = toBase64Url(JSON.stringify(header));
  const encodedBody = toBase64Url(JSON.stringify(body));
  const signingInput = `${encodedHeader}.${encodedBody}`;

  const signature = crypto
    .createHmac("sha256", getSessionSecret())
    .update(signingInput)
    .digest("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");

  return `${signingInput}.${signature}`;
}

export function verifySessionToken(token) {
  if (!token || typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 3) return null;

  const [encodedHeader, encodedBody, providedSig] = parts;
  if (!encodedHeader || !encodedBody || !providedSig) return null;

  const signingInput = `${encodedHeader}.${encodedBody}`;
  const expectedSig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(signingInput)
    .digest("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");

  const a = Buffer.from(providedSig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return null;
  }

  try {
    const payload = JSON.parse(fromBase64Url(encodedBody));
    const now = Math.floor(Date.now() / 1000);
    if (!payload?.sub || !payload?.username || !payload?.exp || payload.exp <= now) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

