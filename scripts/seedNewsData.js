
import mysql from "mysql2/promise";
import nextEnv from "@next/env";
import fs from "fs";
import path from "path";
import vm from "vm";

const { loadEnvConfig } = nextEnv;

// Load environment variables from .env.local
loadEnvConfig(process.cwd());

async function seedNewsData() {
  let connection;

  try {
    // Read newsData.js
    const filePath = path.join(
      process.cwd(),
      "lib",
      "data",
      "newsData.js"
    );

    let fileContent = fs.readFileSync(filePath, "utf-8");

    // Convert both exports into normal JavaScript variables
    fileContent = fileContent.replace(
      /export\s+const\s+newsData\s*=/,
      "const newsData ="
    );

    fileContent = fileContent.replace(
      /export\s+const\s+noticesData\s*=/,
      "const noticesData ="
    );

    // Return both arrays
    fileContent += "\n({ newsData, noticesData });";

    const data = new vm.Script(fileContent).runInNewContext({});

    const { newsData, noticesData } = data;

    // Validate data
    if (
      !Array.isArray(newsData) ||
      !Array.isArray(noticesData)
    ) {
      throw new Error("Invalid newsData or noticesData structure.");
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

    // Insert or update news and notices
    const sql = `
      INSERT INTO newsdata (
        id,
        newsData,
        noticesData
      )
      VALUES (?, ?, ?)
      ON DUPLICATE KEY UPDATE
        newsData = VALUES(newsData),
        noticesData = VALUES(noticesData)
    `;

    await connection.execute(sql, [
      1,
      JSON.stringify(newsData),
      JSON.stringify(noticesData),
    ]);

    console.log("-----------------------------------");
    console.log("News data seeded successfully!");
    console.log(`Total news articles: ${newsData.length}`);
    console.log(`Total notices: ${noticesData.length}`);
    console.log("-----------------------------------");

  } catch (error) {
    console.error("Error seeding news data:", error);
  } finally {
    if (connection) {
      await connection.end();
      console.log("MySQL connection closed.");
    }
  }
}

seedNewsData();
