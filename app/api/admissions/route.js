import { NextResponse } from "next/server";
import pool from "@/lib/db";
import { invalidateSiteCache } from "@/lib/admin/revalidate";

export const runtime = "nodejs";

export async function POST(request) {
  let connection;

  try {
    const data = await request.json();

    const {
      fullName,
      fatherName,
      phone,
      email,
      qualifyingExam,
      percentage,
      jeeScore,
      category,
      preferredBranch,
      city,
      state,
      message,
    } = data;

    // Required field validation
    if (
      !fullName?.trim() ||
      !fatherName?.trim() ||
      !phone?.trim() ||
      !email?.trim() ||
      !qualifyingExam?.trim() ||
      !percentage?.trim() ||
      !category?.trim() ||
      !preferredBranch?.trim() ||
      !city?.trim()
    ) {
      return NextResponse.json(
        { success: false, message: "Please fill all required fields." },
        { status: 400 },
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return NextResponse.json(
        { success: false, message: "Invalid email address." },
        { status: 400 },
      );
    }

    connection = await pool.getConnection();

    // Verify actual database connection
    const [dbCheck] = await connection.execute(
      "SELECT DATABASE() AS currentDatabase",
    );

    console.log("=================================");
    console.log("ADMISSION DATABASE:", dbCheck[0].currentDatabase);
    console.log("=================================");

    const applicationNo = `BGIEM-2026-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

    await connection.execute(
      `INSERT INTO admissions (
        application_no,
        full_name,
        father_name,
        phone,
        email,
        category,
        qualifying_exam,
        percentage,
        jee_score,
        preferred_branch,
        city,
        state,
        message
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        applicationNo,
        fullName.trim(),
        fatherName.trim(),
        phone.trim(),
        email.trim(),
        category.trim(),
        qualifyingExam.trim(),
        percentage.trim(),
        jeeScore?.trim() || null,
        preferredBranch.trim(),
        city.trim(),
        state?.trim() || "Madhya Pradesh",
        message?.trim() || null,
      ],
    );

    invalidateSiteCache("admissions");

    return NextResponse.json({
      success: true,
      message: "Application submitted successfully.",
      applicationNo,
    });
  } catch (error) {
    console.error("Admission API Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to submit application. Please try again.",
      },
      { status: 500 },
    );
  } finally {
    if (connection) connection.release();
  }
}
