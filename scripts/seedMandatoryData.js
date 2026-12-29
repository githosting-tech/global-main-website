
import mysql from "mysql2/promise";
import nextEnv from "@next/env";
import fs from "fs";
import path from "path";
import vm from "vm";

const { loadEnvConfig } = nextEnv;

// Load environment variables from .env.local
loadEnvConfig(process.cwd());

async function seedMandatoryData() {
  let connection;

  try {
    // Read the original JavaScript data file
    const filePath = path.join(
      process.cwd(),
      "lib",
      "data",
      "mandatoryData.js"
    );

    let fileContent = fs.readFileSync(filePath, "utf-8");

    // Convert ES module export into a variable for evaluation
    fileContent = fileContent.replace(
      /export\s+const\s+mandatoryData\s*=/,
      "const mandatoryData ="
    );

    fileContent += "\nmandatoryData;";

    const mandatoryData = new vm.Script(fileContent).runInNewContext({});

    if (
      !mandatoryData ||
      !mandatoryData.institutionDetails ||
      !Array.isArray(mandatoryData.committees) ||
      !Array.isArray(mandatoryData.downloadsList)
    ) {
      throw new Error("Invalid mandatoryData structure.");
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

    // Insert or update the complete data
    const sql = `
      INSERT INTO mandatorydata (
        id,
        institutionDetails,
        committees,
        downloadsList
      )
      VALUES (?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE
        institutionDetails = VALUES(institutionDetails),
        committees = VALUES(committees),
        downloadsList = VALUES(downloadsList)
    `;

    await connection.execute(sql, [
      1,
      JSON.stringify(mandatoryData.institutionDetails),
      JSON.stringify(mandatoryData.committees),
      JSON.stringify(mandatoryData.downloadsList),
    ]);

    console.log("-----------------------------------");
    console.log("Mandatory data seeded successfully!");
    console.log("Institution details: 1 record");
    console.log(`Committees: ${mandatoryData.committees.length}`);
    console.log(`Downloads: ${mandatoryData.downloadsList.length}`);
    console.log("-----------------------------------");

  } catch (error) {
    console.error("Error seeding mandatory data:", error);
  } finally {
    if (connection) {
      await connection.end();
      console.log("MySQL connection closed.");
    }
  }
}

seedMandatoryData();
