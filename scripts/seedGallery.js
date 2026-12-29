
import mysql from "mysql2/promise";
import fs from "fs";
import path from "path";
import vm from "vm";
import nextEnv from "@next/env";

const { loadEnvConfig } = nextEnv;

loadEnvConfig(process.cwd());

// Existing galleryData.js file path
const dataPath = path.join(
  process.cwd(),
  "lib",
  "data",
  "galleryData.js"
);

// Load gallery data and categories
function loadGalleryData() {
  const originalSource = fs.readFileSync(dataPath, "utf8");

  const source = originalSource.replace(
    /^\s*export\s+const\s+galleryData\s*=/m,
    "const galleryData ="
  ).replace(
    /^\s*export\s+const\s+galleryCategories\s*=/m,
    "const galleryCategories ="
  );

  if (
    !source.includes("const galleryData =") ||
    !source.includes("const galleryCategories =")
  ) {
    throw new Error(
      "Could not find galleryData or galleryCategories exports."
    );
  }

  const script = new vm.Script(
    `${source}\n;({ galleryData, galleryCategories });`,
    { filename: "galleryData.js" }
  );

  const result = script.runInNewContext({});

  if (
    !Array.isArray(result.galleryData) ||
    !Array.isArray(result.galleryCategories)
  ) {
    throw new Error("Invalid gallery data structure.");
  }

  return result;
}

async function seedGallery() {
  let connection;

  try {
    console.log("Connecting to MySQL database...");

    connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT || 3306),
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      connectTimeout: 10000,
    });

    console.log("Database connected successfully!");

    const { galleryData, galleryCategories } =
      loadGalleryData();

    // Create gallerydata table
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS gallerydata (
        id INT PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        category VARCHAR(100),
        image VARCHAR(500),
        caption TEXT,

        categories JSON DEFAULT NULL,

        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
          ON UPDATE CURRENT_TIMESTAMP
      )
    `);

    console.log("Gallery table checked successfully!");

    const query = `
      INSERT INTO gallerydata (
        id,
        title,
        category,
        image,
        caption,
        categories
      )
      VALUES (?, ?, ?, ?, ?, ?)

      ON DUPLICATE KEY UPDATE
        title = VALUES(title),
        category = VALUES(category),
        image = VALUES(image),
        caption = VALUES(caption),
        categories = VALUES(categories)
    `;

    await connection.beginTransaction();

    try {
      for (const item of galleryData) {
        if (!Number.isInteger(item.id) || !item.title) {
          throw new Error(
            "Every gallery item must have a valid numeric id and title."
          );
        }

        const values = [
          item.id,
          item.title,
          item.category ?? null,
          item.image ?? null,
          item.caption ?? null,

          // Categories stored only in the designated row
          item.id === galleryData[0].id
            ? JSON.stringify(galleryCategories)
            : null,
        ];

        await connection.execute(query, values);

        console.log(`Seeded: ${item.title}`);
      }

      await connection.commit();

    } catch (error) {
      await connection.rollback();
      throw error;
    }

    console.log("--------------------------------");
    console.log("GALLERY SEEDED SUCCESSFULLY");
    console.log("--------------------------------");
    console.log("Total gallery images:", galleryData.length);
    console.log("Total categories:", galleryCategories.length);
    console.log("Table: gallerydata");

  } catch (error) {
    console.error("GALLERY SEEDING FAILED:", error);
    process.exitCode = 1;

  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

seedGallery();
