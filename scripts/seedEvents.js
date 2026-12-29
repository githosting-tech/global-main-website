
import mysql from "mysql2/promise";
import fs from "fs";
import path from "path";
import vm from "vm";
import nextEnv from "@next/env";

const { loadEnvConfig } = nextEnv;

loadEnvConfig(process.cwd());

// Existing eventsData.js file path
const dataPath = path.join(
  process.cwd(),
  "lib",
  "data",
  "eventsData.js"
);

// Load eventsData from JavaScript file
function loadEventsData() {
  const originalSource = fs.readFileSync(dataPath, "utf8");

  const source = originalSource.replace(
    /^\s*export\s+const\s+eventsData\s*=/,
    "const eventsData ="
  );

  if (source === originalSource) {
    throw new Error(
      "Could not find export const eventsData in eventsData.js"
    );
  }

  const script = new vm.Script(
    `${source}\n;eventsData;`,
    { filename: "eventsData.js" }
  );

  const events = script.runInNewContext({});

  if (!Array.isArray(events)) {
    throw new Error("eventsData must be an array.");
  }

  return events;
}

async function seedEvents() {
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

    const events = loadEventsData();

    // Create eventsdata table
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS eventsdata (
        id VARCHAR(100) PRIMARY KEY,
        slug VARCHAR(150) NOT NULL,
        title VARCHAR(255) NOT NULL,
        subtitle VARCHAR(500),
        category VARCHAR(150),
        featured BOOLEAN DEFAULT FALSE,
        footfall VARCHAR(255),
        date VARCHAR(255),
        image VARCHAR(500),
        description TEXT,
        highlights JSON,

        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
          ON UPDATE CURRENT_TIMESTAMP
      )
    `);

    console.log("Events table checked successfully!");

    const query = `
      INSERT INTO eventsdata (
        id,
        slug,
        title,
        subtitle,
        category,
        featured,
        footfall,
        date,
        image,
        description,
        highlights
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)

      ON DUPLICATE KEY UPDATE
        slug = VALUES(slug),
        title = VALUES(title),
        subtitle = VALUES(subtitle),
        category = VALUES(category),
        featured = VALUES(featured),
        footfall = VALUES(footfall),
        date = VALUES(date),
        image = VALUES(image),
        description = VALUES(description),
        highlights = VALUES(highlights)
    `;

    await connection.beginTransaction();

    try {
      for (const event of events) {
        if (!event.id || !event.title) {
          throw new Error(
            "Every event must have an id and title."
          );
        }

        const values = [
          event.id,
          event.slug ?? null,
          event.title,
          event.subtitle ?? null,
          event.category ?? null,
          Boolean(event.featured),
          event.footfall ?? null,
          event.date ?? null,
          event.image ?? null,
          event.description ?? null,
          JSON.stringify(event.highlights ?? []),
        ];

        await connection.execute(query, values);

        console.log(`Seeded: ${event.title}`);
      }

      await connection.commit();

    } catch (error) {
      await connection.rollback();
      throw error;
    }

    console.log("--------------------------------");
    console.log("EVENTS SEEDED SUCCESSFULLY");
    console.log("--------------------------------");
    console.log("Total events:", events.length);
    console.log("Table: eventsdata");

  } catch (error) {
    console.error("EVENT SEEDING FAILED:", error);
    process.exitCode = 1;

  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

seedEvents();
