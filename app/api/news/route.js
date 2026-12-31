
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

    // Fetch news and notices
    const [rows] = await connection.execute(
      "SELECT newsData, noticesData FROM newsdata WHERE id = ? LIMIT 1",
      [1]
    );

    if (rows.length === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "News and notices data not found.",
        },
        { status: 404 }
      );
    }

    const result = rows[0];

    // Parse JSON columns safely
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

    const newsData = parseJson(result.newsData);
    const noticesData = parseJson(result.noticesData);

    return NextResponse.json(
      {
        success: true,
        message: "News and notices fetched successfully.",
        totalNews: newsData.length,
        totalNotices: noticesData.length,
        data: {
          newsData,
          noticesData,
        },
      },
      {
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
        },
      }
    );

  } catch (error) {
    console.error("NEWS API ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to fetch news and notices.",
      },
      { status: 500 }
    );

  } finally {
    if (connection) {
      connection.release();
    }
  }
}
