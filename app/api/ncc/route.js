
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

    // Fetch NCC data
    const [rows] = await connection.execute(
      "SELECT * FROM nccdata WHERE id = ? LIMIT 1",
      [1]
    );

    if (rows.length === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "NCC data not found.",
        },
        { status: 404 }
      );
    }

    const nccData = rows[0];

    // Parse JSON columns
    const jsonColumns = [
      "overview",
      "anoProfile",
      "defenseVacancies",
      "camps",
      "communityActivities",
      "certificates",
      "achievements",
      "gallery",
    ];

    for (const column of jsonColumns) {
      const value = nccData[column];

      if (typeof value === "string") {
        try {
          nccData[column] = JSON.parse(value);
        } catch {
          nccData[column] = null;
        }
      }
    }

    return NextResponse.json(
      {
        success: true,
        message: "NCC data fetched successfully.",
        data: nccData,
      },
      {
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
        },
      }
    );

  } catch (error) {
    console.error("NCC DATA API ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to fetch NCC data.",
      },
      { status: 500 }
    );

  } finally {
    if (connection) {
      connection.release();
    }
  }
}
