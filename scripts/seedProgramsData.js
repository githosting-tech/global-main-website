
import fs from "fs";
import path from "path";
import vm from "vm";
import mysql from "mysql2/promise";
import nextEnv from "@next/env";

const { loadEnvConfig } = nextEnv;
loadEnvConfig(process.cwd());

const dataFilePath = path.join(
  process.cwd(),
  "lib",
  "data",
  "programsData.js"
);

let connection;

async function seedProgramsData() {
  try {
    // Check if the source data file exists
    if (!fs.existsSync(dataFilePath)) {
      throw new Error(`Data file not found: ${dataFilePath}`);
    }

    // Read the JavaScript file
    let sourceCode = fs.readFileSync(dataFilePath, "utf8");

    // Convert exported variable into a regular variable
    sourceCode = sourceCode.replace(
      /export\s+const\s+programsData\s*=/,
      "const programsData ="
    );

    // Execute the data file and get programsData
    const script = new vm.Script(`${sourceCode}\nprogramsData;`);
    const programsData = script.runInNewContext({});

    // Validate the data
    if (!Array.isArray(programsData) || programsData.length === 0) {
      throw new Error("programsData must be a non-empty array.");
    }

    for (const program of programsData) {
      if (!program.id || !program.slug || !program.name) {
        throw new Error(
          `Invalid program data: ${program.name || "Unknown program"}`
        );
      }

      if (
        !Array.isArray(program.highlights) ||
        !Array.isArray(program.careers)
      ) {
        throw new Error(
          `Highlights and careers must be arrays for: ${program.name}`
        );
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

    await connection.beginTransaction();

    // Insert or update programs
    const query = `
      INSERT INTO programsdata (
        id,
        slug,
        level,
        category,
        name,
        shortName,
        department,
        duration,
        intake,
        affiliation,
        eligibility,
        overview,
        highlights,
        careers
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE
        slug = VALUES(slug),
        level = VALUES(level),
        category = VALUES(category),
        name = VALUES(name),
        shortName = VALUES(shortName),
        department = VALUES(department),
        duration = VALUES(duration),
        intake = VALUES(intake),
        affiliation = VALUES(affiliation),
        eligibility = VALUES(eligibility),
        overview = VALUES(overview),
        highlights = VALUES(highlights),
        careers = VALUES(careers)
    `;

    for (const program of programsData) {
      await connection.execute(query, [
        program.id,
        program.slug,
        program.level,
        program.category,
        program.name,
        program.shortName || null,
        program.department || null,
        program.duration || null,
        program.intake || null,
        program.affiliation || null,
        program.eligibility || null,
        program.overview || null,
        JSON.stringify(program.highlights || []),
        JSON.stringify(program.careers || []),
      ]);
    }

    await connection.commit();

    console.log("Programs data seeded successfully!");
    console.log(`Total programs processed: ${programsData.length}`);

  } catch (error) {
    if (connection) {
      await connection.rollback();
    }

    console.error("Error seeding programs data:", error);
    process.exitCode = 1;

  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

seedProgramsData();
