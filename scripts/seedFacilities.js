
import mysql from "mysql2/promise";
import fs from "fs";
import path from "path";
import vm from "vm";
import nextEnv from "@next/env";

const { loadEnvConfig } = nextEnv;

loadEnvConfig(process.cwd());

// Existing facilitiesData.js file path
const dataPath = path.join(
  process.cwd(),
  "lib",
  "data",
  "facilitiesData.js"
);

// Load facilitiesData from JavaScript file
function loadFacilitiesData() {
  const originalSource = fs.readFileSync(dataPath, "utf8");

  const source = originalSource.replace(
    /^\s*export\s+const\s+facilitiesData\s*=/,
    "const facilitiesData ="
  );

  if (source === originalSource) {
    throw new Error(
      "Could not find export const facilitiesData in facilitiesData.js"
    );
  }

  const script = new vm.Script(
    `${source}\n;facilitiesData;`,
    { filename: "facilitiesData.js" }
  );

  const facilities = script.runInNewContext({});

  if (!Array.isArray(facilities)) {
    throw new Error("facilitiesData must be an array.");
  }

  return facilities;
}

async function seedFacilities() {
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

    const facilities = loadFacilitiesData();

    // Create facilitiesdata table
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS facilitiesdata (
        id VARCHAR(100) PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        tagline VARCHAR(500),
        slug VARCHAR(150),
        icon VARCHAR(100),
        image VARCHAR(500),
        description TEXT,
        features JSON,
        timings TEXT,

        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
          ON UPDATE CURRENT_TIMESTAMP
      )
    `);

    console.log("Facilities table checked successfully!");

    const query = `
      INSERT INTO facilitiesdata (
        id,
        title,
        tagline,
        slug,
        icon,
        image,
        description,
        features,
        timings
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)

      ON DUPLICATE KEY UPDATE
        title = VALUES(title),
        tagline = VALUES(tagline),
        slug = VALUES(slug),
        icon = VALUES(icon),
        image = VALUES(image),
        description = VALUES(description),
        features = VALUES(features),
        timings = VALUES(timings)
    `;

    await connection.beginTransaction();

    try {
      for (const facility of facilities) {
        if (!facility.id || !facility.title) {
          throw new Error(
            "Every facility must have an id and title."
          );
        }

        const values = [
          facility.id,
          facility.title,
          facility.tagline ?? null,
          facility.slug ?? null,
          facility.icon ?? null,
          facility.image ?? null,
          facility.description ?? null,
          JSON.stringify(facility.features ?? []),
          facility.timings ?? null,
        ];

        await connection.execute(query, values);

        console.log(`Seeded: ${facility.title}`);
      }

      await connection.commit();

    } catch (error) {
      await connection.rollback();
      throw error;
    }

    console.log("--------------------------------");
    console.log("FACILITIES SEEDED SUCCESSFULLY");
    console.log("--------------------------------");
    console.log("Total facilities:", facilities.length);
    console.log("Table: facilitiesdata");

  } catch (error) {
    console.error("FACILITIES SEEDING FAILED:", error);
    process.exitCode = 1;

  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

seedFacilities();
