
import mysql from "mysql2/promise";
import nextEnv from "@next/env";
import fs from "fs";
import path from "path";
import vm from "vm";

const { loadEnvConfig } = nextEnv;

// Load environment variables from .env.local
loadEnvConfig(process.cwd());

async function seedPlacementsData() {
  let connection;

  try {
    // Read placementsData.js
    const filePath = path.join(
      process.cwd(),
      "lib",
      "data",
      "placementsData.js"
    );

    let fileContent = fs.readFileSync(filePath, "utf-8");

    // Convert ES module export into a normal variable
    fileContent = fileContent.replace(
      /export\s+const\s+placementsData\s*=/,
      "const placementsData ="
    );

    fileContent += "\nplacementsData;";

    const placementsData = new vm.Script(fileContent).runInNewContext({});

    // Validate data
    const requiredSections = [
      "overview",
      "highlights",
      "packageBands",
      "topRecruiters",
      "crtModules",
    ];

    if (!placementsData || typeof placementsData !== "object") {
      throw new Error("Invalid placementsData object.");
    }

    for (const section of requiredSections) {
      if (placementsData[section] === undefined) {
        throw new Error(`Missing placements data section: ${section}`);
      }
    }

    // Connect to MySQL
    connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT || 3306),
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
    });

    console.log("MySQL connected successfully.");

    // Insert or update placement data
    const sql = `
      INSERT INTO placementsdata (
        id,
        overview,
        highlights,
        packageBands,
        topRecruiters,
        crtModules
      )
      VALUES (?, ?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE
        overview = VALUES(overview),
        highlights = VALUES(highlights),
        packageBands = VALUES(packageBands),
        topRecruiters = VALUES(topRecruiters),
        crtModules = VALUES(crtModules)
    `;

    await connection.execute(sql, [
      1,
      JSON.stringify(placementsData.overview),
      JSON.stringify(placementsData.highlights),
      JSON.stringify(placementsData.packageBands),
      JSON.stringify(placementsData.topRecruiters),
      JSON.stringify(placementsData.crtModules),
    ]);

    console.log("-----------------------------------");
    console.log("Placements data seeded successfully!");
    console.log("Overview: 1 record");
    console.log(`Highlights: ${placementsData.highlights.length}`);
    console.log(`Package bands: ${placementsData.packageBands.length}`);
    console.log(`Top recruiters: ${placementsData.topRecruiters.length}`);
    console.log(`CRT modules: ${placementsData.crtModules.length}`);
    console.log("-----------------------------------");

  } catch (error) {
    console.error("Error seeding placements data:", error);
  } finally {
    if (connection) {
      await connection.end();
      console.log("MySQL connection closed.");
    }
  }
}

seedPlacementsData();
