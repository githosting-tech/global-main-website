import { NextResponse } from "next/server";
import pool from "@/lib/db";
import { invalidateSiteCache } from "@/lib/admin/revalidate";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { success: false, message: "Invalid enquiry payload." },
        { status: 400 }
      );
    }

    const name = String(body.name || body.fullName || "").trim().slice(0, 150);
    const phone = String(body.phone || "").trim().slice(0, 20);
    const emailRaw = String(body.email || "").trim().slice(0, 150);
    const email = emailRaw || null;
    const subject = String(
      body.subject || body.course || "General Enquiry"
    )
      .trim()
      .slice(0, 150);

    const cityNote = body.city ? `City: ${String(body.city).trim()}` : "";
    const rawMsg = String(body.message || "").trim();
    const message = [rawMsg, cityNote].filter(Boolean).join("\n") || subject;

    if (!name || !phone) {
      return NextResponse.json(
        { success: false, message: "Name and phone number are required." },
        { status: 400 }
      );
    }

    if (!subject || !message) {
      return NextResponse.json(
        { success: false, message: "Subject and message are required." },
        { status: 400 }
      );
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { success: false, message: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const [result] = await pool.execute(
      `INSERT INTO enquiries (name, phone, email, subject, message)
       VALUES (?, ?, ?, ?, ?)`,
      [name, phone, email, subject, message]
    );

    invalidateSiteCache("enquiries");

    return NextResponse.json(
      {
        success: true,
        message: "Enquiry submitted successfully.",
        id: result.insertId,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[Public Enquiry API Error]", error);
    return NextResponse.json(
      { success: false, message: "Unable to submit enquiry. Please try again." },
      { status: 500 }
    );
  }
}
