
import { NextResponse } from "next/server";
import { captchaLimit } from "@/lib/rateLimit";

export const runtime = "nodejs";

const ALLOWED_HOSTNAMES = [
  "globalengineeringcollege.com",
  "www.globalengineeringcollege.com",
  "localhost",
  "127.0.0.1",
  "10.10.34.68",
];

export async function POST(request) {
  try {
    // 1. Identify visitor IP
    const forwardedFor = request.headers.get("x-forwarded-for");
    const ip = forwardedFor?.split(",")[0]?.trim();

    if (!ip) {
      return NextResponse.json(
        { success: false, message: "Unable to identify request." },
        { status: 400 }
      );
    }

    // 2. Apply rate limit
    const { success, reset, remaining } =
      await captchaLimit.limit(ip);

    if (!success) {
      return NextResponse.json(
        {
          success: false,
          message: "Too many verification attempts. Please try again later.",
          remaining: 0,
          reset,
        },
        { status: 429 }
      );
    }

    // 3. Read CAPTCHA token
    const { token } = await request.json();

    if (!token || typeof token !== "string" || token.length > 2048) {
      return NextResponse.json(
        { success: false, message: "Invalid CAPTCHA token." },
        { status: 400 }
      );
    }

    // 4. Verify secret
    const secret = process.env.TURNSTILE_SECRET_KEY;

    if (!secret) {
      console.error("Turnstile secret key is missing.");

      return NextResponse.json(
        { success: false, message: "Security configuration error." },
        { status: 500 }
      );
    }

    // 5. Cloudflare Siteverify
    const body = new URLSearchParams();
    body.append("secret", secret);
    body.append("response", token);

    const verification = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body,
        cache: "no-store",
        signal: AbortSignal.timeout(10000),
      }
    );

    if (!verification.ok) {
      throw new Error("Cloudflare verification service unavailable.");
    }

    const result = await verification.json();

    if (
      !result.success ||
      !ALLOWED_HOSTNAMES.includes(result.hostname)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "CAPTCHA verification failed. Please try again.",
        },
        { status: 403 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "CAPTCHA verified successfully.",
      remaining,
    });

  } catch (error) {
    console.error("CAPTCHA verification error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to verify CAPTCHA. Please try again.",
      },
      { status: 500 }
    );
  }
}
