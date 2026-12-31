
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

    // Fetch all programs
    const [programs] = await connection.execute(
      "SELECT * FROM programsdata ORDER BY level ASC, name ASC"
    );

    if (programs.length === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "No programs found.",
        },
        { status: 404 }
      );
    }

    // Parse JSON columns
    const jsonColumns = ["highlights", "careers"];

    const formattedPrograms = programs.map((program) => {
      const formatted = { ...program };

      for (const column of jsonColumns) {
        const value = formatted[column];

        if (typeof value === "string") {
          try {
            formatted[column] = JSON.parse(value);
          } catch {
            formatted[column] = [];
          }
        }
      }

      return formatted;
    });

    return NextResponse.json(
      {
        success: true,
        message: "Programs fetched successfully.",
        total: formattedPrograms.length,
        data: formattedPrograms,
      },
      {
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
        },
      }
    );

  } catch (error) {
    console.error("PROGRAMS API ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to fetch programs.",
      },
      { status: 500 }
    );

  } finally {
    if (connection) {
      connection.release();
    }
  }
}
