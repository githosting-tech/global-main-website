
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

    // Fetch all facilities
    const [facilities] = await connection.execute(
      "SELECT * FROM facilitiesdata ORDER BY created_at DESC"
    );

    if (facilities.length === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "No facilities found.",
        },
        { status: 404 }
      );
    }

    // Parse JSON columns
    const formattedFacilities = facilities.map((facility) => {
      const formatted = { ...facility };

      if (typeof formatted.features === "string") {
        try {
          formatted.features = JSON.parse(formatted.features);
        } catch {
          formatted.features = [];
        }
      }

      return formatted;
    });

    return NextResponse.json(
      {
        success: true,
        message: "Facilities fetched successfully.",
        total: formattedFacilities.length,
        data: formattedFacilities,
      },
      {
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
        },
      }
    );

  } catch (error) {
    console.error("FACILITIES API ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to fetch facilities.",
      },
      { status: 500 }
    );

  } finally {
    if (connection) {
      connection.release();
    }
  }
}
