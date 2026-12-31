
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

    // Fetch all departments
    const [departments] = await connection.execute(
      "SELECT * FROM departmentsdata ORDER BY name ASC"
    );

    if (departments.length === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "No departments found.",
        },
        { status: 404 }
      );
    }

    // Parse JSON columns
    const jsonColumns = [
      "hod",
      "mission",
      "faculty",
      "laboratories",
      "programsOffered",
      "keyStats",
    ];

    const formattedDepartments = departments.map((department) => {
      const formatted = { ...department };

      for (const column of jsonColumns) {
        const value = formatted[column];

        if (typeof value === "string") {
          try {
            formatted[column] = JSON.parse(value);
          } catch {
            formatted[column] = null;
          }
        }
      }

      return formatted;
    });

    return NextResponse.json(
      {
        success: true,
        message: "Departments fetched successfully.",
        total: formattedDepartments.length,
        data: formattedDepartments,
      },
      {
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
        },
      }
    );

  } catch (error) {
    console.error("DEPARTMENTS API ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to fetch departments.",
      },
      { status: 500 }
    );

  } finally {
    if (connection) {
      connection.release();
    }
  }
}
