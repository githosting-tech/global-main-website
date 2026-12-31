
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

    // Fetch mandatory data
    const [rows] = await connection.execute(
      "SELECT * FROM mandatorydata WHERE id = ? LIMIT 1",
      [1]
    );

    if (rows.length === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Mandatory data not found.",
        },
        { status: 404 }
      );
    }

    const mandatoryData = rows[0];

    // Parse JSON columns
    const jsonColumns = [
      "institutionDetails",
      "committees",
      "downloadsList",
    ];

    for (const column of jsonColumns) {
      const value = mandatoryData[column];

      if (typeof value === "string") {
        try {
          mandatoryData[column] = JSON.parse(value);
        } catch {
          mandatoryData[column] = null;
        }
      }
    }

    return NextResponse.json(
      {
        success: true,
        message: "Mandatory data fetched successfully.",
        data: mandatoryData,
      },
      {
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
        },
      }
    );

  } catch (error) {
    console.error("MANDATORY DATA API ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to fetch mandatory data.",
      },
      { status: 500 }
    );

  } finally {
    if (connection) {
      connection.release();
    }
  }
}
