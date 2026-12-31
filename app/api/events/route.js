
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

    // Fetch all events
    const [events] = await connection.execute(
      "SELECT * FROM eventsdata ORDER BY created_at DESC"
    );

    if (events.length === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "No events found.",
        },
        { status: 404 }
      );
    }

    // Parse JSON columns
    const formattedEvents = events.map((event) => {
      const formatted = { ...event };

      if (typeof formatted.highlights === "string") {
        try {
          formatted.highlights = JSON.parse(formatted.highlights);
        } catch {
          formatted.highlights = [];
        }
      }

      // Convert featured value into boolean
      formatted.featured = Boolean(formatted.featured);

      return formatted;
    });

    return NextResponse.json(
      {
        success: true,
        message: "Events fetched successfully.",
        total: formattedEvents.length,
        data: formattedEvents,
      },
      {
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
        },
      }
    );

  } catch (error) {
    console.error("EVENTS API ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to fetch events.",
      },
      { status: 500 }
    );

  } finally {
    if (connection) {
      connection.release();
    }
  }
}
