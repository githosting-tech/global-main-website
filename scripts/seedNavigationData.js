
import mysql from "mysql2/promise";
import nextEnv from "@next/env";
import fs from "fs";
import path from "path";
import vm from "vm";

const { loadEnvConfig } = nextEnv;

// Load environment variables
loadEnvConfig(process.cwd());

async function seedNavigationData() {
  let connection;

  try {
    // Read navigationData.js
    const filePath = path.join(
      process.cwd(),
      "lib",
      "data",
      "navigationData.js"
    );

    let fileContent = fs.readFileSync(filePath, "utf-8");

    // Convert both exports into normal JavaScript variables
    fileContent = fileContent.replace(
      /export\s+const\s+navigationData\s*=/,
      "const navigationData ="
    );

    fileContent = fileContent.replace(
      /export\s+const\s+quickLinks\s*=/,
      "const quickLinks ="
    );

    // Return both variables from the VM
    fileContent += "\n({ navigationData, quickLinks });";

    const data = new vm.Script(fileContent).runInNewContext({});

    const { navigationData, quickLinks } = data;

    // Validate data
    if (
      !Array.isArray(navigationData) ||
      !Array.isArray(quickLinks)
    ) {
      throw new Error("Invalid navigationData or quickLinks structure.");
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

    // Insert or update navigation data
    const sql = `
      INSERT INTO navigationdata (
        id,
        navigationData,
        quickLinks
      )
      VALUES (?, ?, ?)
      ON DUPLICATE KEY UPDATE
        navigationData = VALUES(navigationData),
        quickLinks = VALUES(quickLinks)
    `;

    await connection.execute(sql, [
      1,
      JSON.stringify(navigationData),
      JSON.stringify(quickLinks),
    ]);

    console.log("-----------------------------------");
    console.log("Navigation data seeded successfully!");
    console.log(`Main navigation menus: ${navigationData.length}`);
    console.log(`Quick links: ${quickLinks.length}`);
    console.log("-----------------------------------");

  } catch (error) {
    console.error("Error seeding navigation data:", error);
  } finally {
    if (connection) {
      await connection.end();
      console.log("MySQL connection closed.");
    }
  }
}

seedNavigationData();