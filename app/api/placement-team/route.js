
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

    // Fetch all placement team members
    const [teamMembers] = await connection.execute(
      "SELECT * FROM teammembersdata ORDER BY id ASC"
    );

    if (teamMembers.length === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "No placement team members found.",
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Placement team members fetched successfully.",
        total: teamMembers.length,
        data: teamMembers,
      },
      {
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
        },
      }
    );

  } catch (error) {
    console.error("PLACEMENT TEAM API ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to fetch placement team members.",
      },
      { status: 500 }
    );

  } finally {
    if (connection) {
      connection.release();
    }
  }
}
