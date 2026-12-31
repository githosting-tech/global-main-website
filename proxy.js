import { NextResponse } from "next/server";
import { SESSION_COOKIE_NAME, verifySessionToken } from "./lib/admin/session";

export function proxy(request) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  const hasSharedSecret =
    Boolean(process.env.SESSION_SECRET) &&
    process.env.SESSION_SECRET.length >= 16;

  // When a shared SESSION_SECRET is configured, verify cryptographically in proxy.
  // Otherwise, fall through when a cookie exists so app/admin/layout.jsx
  // (requireAdminSession in the Node API region) performs full HMAC + MySQL verification
  // instead of falsely rejecting valid cookies across Vercel edge/lambda regions.
  const session = token
    ? hasSharedSecret
      ? verifySessionToken(token)
      : { deferredToServer: true }
    : null;

  if (pathname.startsWith("/admin") && !session) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (pathname === "/login" && session && hasSharedSecret) {
    return NextResponse.redirect(new URL("/admin", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/login"],
};
