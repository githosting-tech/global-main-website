
import mysql from "mysql2/promise";
import fs from "fs";
import path from "path";
import vm from "vm";
import nextEnv from "@next/env";

const { loadEnvConfig } = nextEnv;

loadEnvConfig(process.cwd());

// Your existing departmentsData.js location
const dataPath = path.join(
  process.cwd(),
  "lib",
  "data",
  "departmentsData.js"
);

// Load existing JavaScript data
function loadDepartmentsData() {
  let source = fs.readFileSync(dataPath, "utf8");

  source = source.replace(
    /^\s*export\s+const\s+departmentsData\s*=/,
    "const departmentsData ="
  );

  if (source === fs.readFileSync(dataPath, "utf8")) {
    throw new Error(
      "Could not find departmentsData export in the source file."
    );
  }

  const script = new vm.Script(
    `${source}\n;departmentsData;`,
    { filename: "departmentsData.js" }
  );

  const departments = script.runInNewContext({});

  if (!Array.isArray(departments)) {
    throw new Error("departmentsData must be an array.");
  }

  return departments;
}

async function seedDepartments() {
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

    const departments = loadDepartmentsData();

    // Create departmentsdata table
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS departmentsdata (
        id VARCHAR(100) PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        shortName VARCHAR(100),
        tagline VARCHAR(255),
        iconName VARCHAR(100),

        hod JSON,
        vision TEXT,
        mission JSON,
        faculty JSON,
        laboratories JSON,
        programsOffered JSON,
        keyStats JSON,

        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
          ON UPDATE CURRENT_TIMESTAMP
      )
    `);

    console.log("Departments table checked successfully!");

    // Insert or update each department
    const query = `
      INSERT INTO departmentsdata (
        id,
        name,
        shortName,
        tagline,
        iconName,
        hod,
        vision,
        mission,
        faculty,
        laboratories,
        programsOffered,
        keyStats
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)

      ON DUPLICATE KEY UPDATE
        name = VALUES(name),
        shortName = VALUES(shortName),
        tagline = VALUES(tagline),
        iconName = VALUES(iconName),
        hod = VALUES(hod),
        vision = VALUES(vision),
        mission = VALUES(mission),
        faculty = VALUES(faculty),
        laboratories = VALUES(laboratories),
        programsOffered = VALUES(programsOffered),
        keyStats = VALUES(keyStats)
    `;

    await connection.beginTransaction();

    try {
      for (const department of departments) {

        if (!department.id || !department.name) {
          throw new Error(
            "Every department must have an id and name."
          );
        }

        const values = [
          department.id,
          department.name,
          department.shortName ?? null,
          department.tagline ?? null,
          department.iconName ?? null,

          department.hod
            ? JSON.stringify(department.hod)
            : null,

          department.vision ?? null,

          department.mission
            ? JSON.stringify(department.mission)
            : null,

          department.faculty
            ? JSON.stringify(department.faculty)
            : null,

          department.laboratories
            ? JSON.stringify(department.laboratories)
            : null,

          department.programsOffered
            ? JSON.stringify(department.programsOffered)
            : null,

          department.keyStats
            ? JSON.stringify(department.keyStats)
            : null,
        ];

        await connection.execute(query, values);

        console.log(
          `Seeded: ${department.name}`
        );
      }

      await connection.commit();

    } catch (error) {
      await connection.rollback();
      throw error;
    }

    console.log("--------------------------------");
    console.log("DEPARTMENTS SEEDED SUCCESSFULLY");
    console.log("--------------------------------");
    console.log("Total departments:", departments.length);
    console.log("Table: departmentsdata");

  } catch (error) {
    console.error("DEPARTMENT SEEDING FAILED:", error);
    process.exitCode = 1;

  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

seedDepartments();
