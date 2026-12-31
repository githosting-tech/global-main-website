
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

    // Fetch navigation data
    const [rows] = await connection.execute(
      "SELECT navigationData, quickLinks FROM navigationdata WHERE id = ? LIMIT 1",
      [1]
    );

    if (rows.length === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Navigation data not found.",
        },
        { status: 404 }
      );
    }

    const result = rows[0];

    // Parse JSON columns
    const parseJson = (value, fallback = []) => {
      if (typeof value === "string") {
        try {
          return JSON.parse(value);
        } catch {
          return fallback;
        }
      }

      return value ?? fallback;
    };

    const navigationData = parseJson(result.navigationData);
    const quickLinks = parseJson(result.quickLinks);

    return NextResponse.json(
      {
        success: true,
        message: "Navigation data fetched successfully.",
        totalMenus: navigationData.length,
        totalQuickLinks: quickLinks.length,
        data: {
          navigationData,
          quickLinks,
        },
      },
      {
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
        },
      }
    );

  } catch (error) {
    console.error("NAVIGATION API ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to fetch navigation data.",
      },
      { status: 500 }
    );

  } finally {
    if (connection) {
      connection.release();
    }
  }
}
