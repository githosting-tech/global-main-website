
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
  "placementTeamData.js"
);

let connection;

async function seedTeamMembers() {
  try {
    // Check whether the source file exists
    if (!fs.existsSync(dataFilePath)) {
      throw new Error(`Data file not found: ${dataFilePath}`);
    }

    // Read the existing JavaScript data file
    let sourceCode = fs.readFileSync(dataFilePath, "utf8");

    // Convert the exported array into a regular variable
    sourceCode = sourceCode.replace(
      /export\s+const\s+teamMembers\s*=/,
      "const teamMembers ="
    );

    // Evaluate the array
    const script = new vm.Script(`${sourceCode}\nteamMembers;`);
    const teamMembers = script.runInNewContext({});

    // Validate the data
    if (!Array.isArray(teamMembers) || teamMembers.length === 0) {
      throw new Error("teamMembers must be a non-empty array.");
    }

    for (const member of teamMembers) {
      if (!member.name || !member.photo || !member.role) {
        throw new Error(
          `Invalid team member data: ${member.name || "Unknown member"}`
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

    // Insert new members or update existing members
    const query = `
      INSERT INTO teammembersdata (
        name,
        photo,
        role,
        dept,
        qualification,
        certification,
        experience,
        contact,
        email
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE
        photo = VALUES(photo),
        role = VALUES(role),
        dept = VALUES(dept),
        qualification = VALUES(qualification),
        certification = VALUES(certification),
        experience = VALUES(experience),
        contact = VALUES(contact),
        email = VALUES(email)
    `;

    for (const member of teamMembers) {
      await connection.execute(query, [
        member.name,
        member.photo,
        member.role,
        member.dept || null,
        member.qualification || null,
        member.certification || null,
        member.experience || null,
        member.contact || null,
        member.email || null,
      ]);
    }

    await connection.commit();

    console.log("Team members seeded successfully!");
    console.log(`Total team members processed: ${teamMembers.length}`);
  } catch (error) {
    if (connection) {
      await connection.rollback();
    }

    console.error("Error seeding team members:", error);
    process.exitCode = 1;
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

seedTeamMembers();
