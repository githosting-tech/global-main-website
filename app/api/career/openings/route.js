import { NextResponse } from "next/server";
import pool from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request) {
  // API Key Validation
  const apiKey = request.headers.get("x-api-key");
  const secretKey = process.env.CAREER_API_KEY;

  if (!secretKey || !apiKey || apiKey !== secretKey) {
    return NextResponse.json(
      {
        success: false,
        message: "Unauthorized access",
      },
      { status: 401 }
    );
  }

  try {
    const [rows] = await pool.query(
      `SELECT * FROM career_openings
       WHERE status = 'published'
       ORDER BY sort_order ASC, id DESC`
    );

    const openings = rows.map((row) => ({
      ...row,
      responsibilities:
        typeof row.responsibilities === "string"
          ? JSON.parse(row.responsibilities)
          : row.responsibilities,
    }));

    return NextResponse.json(
      {
        success: true,
        openings,
      },
      {
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
        },
      }
    );
  } catch (error) {
    console.error("Career openings API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch career openings",
      },
      { status: 500 }
    );
  }
}