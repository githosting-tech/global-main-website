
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

    // Fetch gallery images
    const [gallery] = await connection.execute(
      "SELECT id, title, category, image, caption, categories FROM gallerydata ORDER BY id ASC"
    );

    if (gallery.length === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "No gallery images found.",
        },
        { status: 404 }
      );
    }

    // Categories are stored only in the first gallery record
    let galleryCategories = [];

    const firstRecordCategories = gallery[0].categories;

    if (typeof firstRecordCategories === "string") {
      try {
        galleryCategories = JSON.parse(firstRecordCategories);
      } catch {
        galleryCategories = [];
      }
    } else if (Array.isArray(firstRecordCategories)) {
      galleryCategories = firstRecordCategories;
    }

    // Remove categories field from individual gallery items
    const galleryData = gallery.map(
      ({ categories, ...item }) => item
    );

    return NextResponse.json(
      {
        success: true,
        message: "Gallery data fetched successfully.",
        totalImages: galleryData.length,
        totalCategories: galleryCategories.length,
        galleryCategories,
        data: galleryData,
      },
      {
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
        },
      }
    );

  } catch (error) {
    console.error("GALLERY API ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to fetch gallery data.",
      },
      { status: 500 }
    );

  } finally {
    if (connection) {
      connection.release();
    }
  }
}
