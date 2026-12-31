import { NextResponse } from "next/server";
import { SESSION_COOKIE_NAME, verifySessionToken } from "./lib/admin/session";

export function proxy(request) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;

  // Opaque MySQL-backed session tokens (64 hex chars, no dots) are verified
  // inside app/admin/layout.jsx (requireAdminSession) against MySQL admin_sessions.
  const isOpaqueDbToken = Boolean(token) && /^[a-f0-9]{64}$/i.test(token);
  const hasSharedSecret =
    Boolean(process.env.SESSION_SECRET) &&
    process.env.SESSION_SECRET.length >= 16;

  const isLegacyValidJwt =
    Boolean(token) &&
    token.includes(".") &&
    hasSharedSecret &&
    Boolean(verifySessionToken(token));

  const hasCandidateSession = isOpaqueDbToken || isLegacyValidJwt;

  if (pathname.startsWith("/admin") && !hasCandidateSession) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Only redirect away from /login for verified legacy JWTs;
  // opaque DB tokens are checked by app/login/page.jsx against MySQL to avoid redirect loops.
  if (pathname === "/login" && isLegacyValidJwt) {
    return NextResponse.redirect(new URL("/admin", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/login"],
};
