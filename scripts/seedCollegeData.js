
import mysql from "mysql2/promise";
import fs from "fs";
import path from "path";
import vm from "vm";
import nextEnv from "@next/env";

const { loadEnvConfig } = nextEnv;
loadEnvConfig(process.cwd());

const dataPath = path.join(
  process.cwd(),
  "lib",
  "data",
  "collegeData.js"
);

function loadCollegeData() {
  let source = fs.readFileSync(dataPath, "utf8");

  source = source.replace(
    /^\s*export\s+const\s+collegeData\s*=/,
    "const collegeData ="
  );

  const script = new vm.Script(
    `${source}\n;collegeData;`
  );

  return script.runInNewContext({});
}

async function seedCollegeData() {
  let connection;

  try {
    console.log("Connecting to MySQL...");

    connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT || 3306),
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      connectTimeout: 10000,
    });

    console.log("Database connected!");

    const data = loadCollegeData();

    // Create ONE table with individual and JSON columns
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS collegedata (
        id INT AUTO_INCREMENT PRIMARY KEY,

        name VARCHAR(255) NOT NULL,
        shortName VARCHAR(255),
        abbreviation VARCHAR(100),
        trust VARCHAR(255),
        group_name VARCHAR(255),
        tagline VARCHAR(255),
        established INT,
        campusSize VARCHAR(100),

        leadership JSON,
        approvals JSON,
        stats JSON,
        contact JSON,

        vision TEXT,
        visionSubtext TEXT,
        mission JSON,
        coreValues JSON,
        qualityPolicy JSON,
        visionGallery JSON,

        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
          ON UPDATE CURRENT_TIMESTAMP
      )
    `);

    const columns = [
      "name",
      "shortName",
      "abbreviation",
      "trust",
      "group_name",
      "tagline",
      "established",
      "campusSize",
      "leadership",
      "approvals",
      "stats",
      "contact",
      "vision",
      "visionSubtext",
      "mission",
      "coreValues",
      "qualityPolicy",
      "visionGallery",
    ];

    const values = [
      data.name,
      data.shortName,
      data.abbreviation,
      data.trust,
      data.group,
      data.tagline,
      data.established,
      data.campusSize,
      JSON.stringify(data.leadership),
      JSON.stringify(data.approvals),
      JSON.stringify(data.stats),
      JSON.stringify(data.contact),
      data.vision,
      data.visionSubtext,
      JSON.stringify(data.mission),
      JSON.stringify(data.coreValues),
      JSON.stringify(data.qualityPolicy),
      JSON.stringify(data.visionGallery),
    ];

    // Check whether a record already exists
    const [existing] = await connection.execute(
      "SELECT id FROM collegedata LIMIT 1"
    );

    if (existing.length > 0) {
      const updateColumns = columns
        .map((column) => `\`${column}\` = ?`)
        .join(", ");

      await connection.execute(
        `UPDATE collegedata SET ${updateColumns} WHERE id = ?`,
        [...values, existing[0].id]
      );

      console.log("Existing college data updated!");

    } else {
      const placeholders = columns.map(() => "?").join(", ");

      await connection.execute(
        `INSERT INTO collegedata (${columns.map(c => `\`${c}\``).join(", ")})
         VALUES (${placeholders})`,
        values
      );

      console.log("New college data inserted!");
    }

    console.log("--------------------------------");
    console.log("COLLEGE DATA SEEDED SUCCESSFULLY");
    console.log("--------------------------------");
    console.log("Table: collegedata");
    console.log("Total records: 1");

  } catch (error) {
    console.error("SEEDING ERROR:", error);
    process.exitCode = 1;

  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

seedCollegeData();
