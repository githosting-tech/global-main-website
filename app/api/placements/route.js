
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

    // Fetch placements data
    const [rows] = await connection.execute(
      "SELECT * FROM placementsdata WHERE id = ? LIMIT 1",
      [1]
    );

    if (rows.length === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Placements data not found.",
        },
        { status: 404 }
      );
    }

    const placementsData = rows[0];

    // Parse JSON columns
    const jsonColumns = [
      "overview",
      "highlights",
      "packageBands",
      "topRecruiters",
      "crtModules",
    ];

    for (const column of jsonColumns) {
      const value = placementsData[column];

      if (typeof value === "string") {
        try {
          placementsData[column] = JSON.parse(value);
        } catch {
          placementsData[column] = null;
        }
      }
    }

    return NextResponse.json(
      {
        success: true,
        message: "Placements data fetched successfully.",
        data: placementsData,
      },
      {
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
        },
      }
    );

  } catch (error) {
    console.error("PLACEMENTS API ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to fetch placements data.",
      },
      { status: 500 }
    );

  } finally {
    if (connection) {
      connection.release();
    }
  }
}
