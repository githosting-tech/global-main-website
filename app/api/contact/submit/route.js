import { NextResponse } from "next/server";
import pool from "@/lib/db";

const ALLOWED_SUBJECTS = [
  "Admission & Branch Counseling",
  "Campus Visit & Infrastructure Tour",
  "Recruiter / Corporate Placement Tie-up",
  "Education Loan & Fee Inquiry",
  "Alumni & Other Matters",
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+\d()\s-]+$/;

export async function POST(request) {
  try {
    let body;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid request body." },
        { status: 400 }
      );
    }

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const subject = typeof body.subject === "string" ? body.subject.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (!name || name.length < 2 || name.length > 150) {
      return NextResponse.json(
        { error: "Please enter a valid name (2–150 characters)." },
        { status: 400 }
      );
    }

    const phoneDigits = phone.replace(/\D/g, "");
    if (!phone || !PHONE_REGEX.test(phone) || phoneDigits.length < 10 || phoneDigits.length > 15) {
      return NextResponse.json(
        { error: "Please enter a valid phone number." },
        { status: 400 }
      );
    }

    if (email && (email.length > 150 || !EMAIL_REGEX.test(email))) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!ALLOWED_SUBJECTS.includes(subject)) {
      return NextResponse.json(
        { error: "Please select a valid enquiry subject." },
        { status: 400 }
      );
    }

    if (!message || message.length < 5 || message.length > 5000) {
      return NextResponse.json(
        { error: "Message must be between 5 and 5000 characters." },
        { status: 400 }
      );
    }

    await pool.execute(
      `INSERT INTO enquiries (name, phone, email, subject, message)
       VALUES (?, ?, ?, ?, ?)`,
      [name, phone, email || null, subject, message]
    );

    return NextResponse.json(
      { success: true, message: "Your enquiry has been submitted successfully." },
      { status: 201 }
    );
  } catch (error) {
    console.error("Contact enquiry submission error:", error);
    return NextResponse.json(
      { error: "Something went wrong while submitting your enquiry. Please try again." },
      { status: 500 }
    );
  }
}
