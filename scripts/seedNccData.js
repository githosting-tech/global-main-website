
import mysql from "mysql2/promise";
import nextEnv from "@next/env";
import fs from "fs";
import path from "path";
import vm from "vm";

const { loadEnvConfig } = nextEnv;

// Load environment variables from .env.local
loadEnvConfig(process.cwd());

async function seedNccData() {
  let connection;

  try {
    // Read NCC data file
    const filePath = path.join(
      process.cwd(),
      "lib",
      "data",
      "nccData.js"
    );

    let fileContent = fs.readFileSync(filePath, "utf-8");

    // Convert ES module export into a normal variable
    fileContent = fileContent.replace(
      /export\s+const\s+nccData\s*=/,
      "const nccData ="
    );

    fileContent += "\nnccData;";

    const nccData = new vm.Script(fileContent).runInNewContext({});

    // Validate data
    const requiredSections = [
      "overview",
      "anoProfile",
      "defenseVacancies",
      "camps",
      "communityActivities",
      "certificates",
      "achievements",
      "gallery",
    ];

    if (!nccData || typeof nccData !== "object") {
      throw new Error("Invalid nccData object.");
    }

    for (const section of requiredSections) {
      if (nccData[section] === undefined) {
        throw new Error(`Missing NCC data section: ${section}`);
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

    // Insert or update NCC data
    const sql = `
      INSERT INTO nccdata (
        id,
        overview,
        anoProfile,
        defenseVacancies,
        camps,
        communityActivities,
        certificates,
        achievements,
        gallery
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE
        overview = VALUES(overview),
        anoProfile = VALUES(anoProfile),
        defenseVacancies = VALUES(defenseVacancies),
        camps = VALUES(camps),
        communityActivities = VALUES(communityActivities),
        certificates = VALUES(certificates),
        achievements = VALUES(achievements),
        gallery = VALUES(gallery)
    `;

    await connection.execute(sql, [
      1,
      JSON.stringify(nccData.overview),
      JSON.stringify(nccData.anoProfile),
      JSON.stringify(nccData.defenseVacancies),
      JSON.stringify(nccData.camps),
      JSON.stringify(nccData.communityActivities),
      JSON.stringify(nccData.certificates),
      JSON.stringify(nccData.achievements),
      JSON.stringify(nccData.gallery),
    ]);

    console.log("-----------------------------------");
    console.log("NCC data seeded successfully!");
    console.log("Overview: 1 record");
    console.log("ANO Profile: 1 record");
    console.log(`Defense vacancies: ${nccData.defenseVacancies.length}`);
    console.log(`Community activities: ${nccData.communityActivities.length}`);
    console.log(`Certificates: ${nccData.certificates.length}`);
    console.log(`Achievements: ${nccData.achievements.length}`);
    console.log(`Gallery images: ${nccData.gallery.length}`);
    console.log("-----------------------------------");

  } catch (error) {
    console.error("Error seeding NCC data:", error);
  } finally {
    if (connection) {
      await connection.end();
      console.log("MySQL connection closed.");
    }
  }
}

seedNccData();
