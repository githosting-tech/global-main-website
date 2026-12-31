import { NextResponse } from "next/server";
import pool from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request) {
  let connection;

  try {
    // API Key validation
    const apiKey = request.headers.get("x-api-key");

    if (
      !process.env.API_KEY ||
      apiKey !== process.env.API_KEY
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized access. Invalid API key.",
        },
        { status: 401 }
      );
    }

    connection = await pool.getConnection();

    const [rows] = await connection.execute(
      "SELECT * FROM collegedata LIMIT 1"
    );

    if (rows.length === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "College data not found.",
        },
        { status: 404 }
      );
    }

    const college = rows[0];

    // Parse JSON columns
    const jsonColumns = [
      "leadership",
      "approvals",
      "stats",
      "contact",
      "mission",
      "coreValues",
      "qualityPolicy",
      "visionGallery",
    ];

    for (const column of jsonColumns) {
      if (typeof college[column] === "string") {
        college[column] = JSON.parse(college[column]);
      }
    }

    return NextResponse.json(
      {
        success: true,
        message: "College data fetched successfully.",
        data: college,
      },
      {
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
        },
      }
    );

  } catch (error) {
    console.error("COLLEGE DATA API ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to fetch college data.",
      },
      { status: 500 }
    );

  } finally {
    if (connection) connection.release();
  }
}