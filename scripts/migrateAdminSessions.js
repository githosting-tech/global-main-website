import "@next/env";
import mysql from "mysql2/promise";

async function run() {
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  });

  await conn.execute(`
    CREATE TABLE IF NOT EXISTS admin_sessions (
      id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
      token_hash CHAR(64) NOT NULL UNIQUE,
      user_id VARCHAR(64) NOT NULL,
      username VARCHAR(150) NOT NULL,
      name VARCHAR(150) NOT NULL,
      role VARCHAR(60) NOT NULL DEFAULT 'Admin',
      expires_at DATETIME NOT NULL,
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      INDEX idx_admin_sessions_expires (expires_at),
      INDEX idx_admin_sessions_user (user_id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);

  const [cols] = await conn.query("DESCRIBE admin_sessions");
  console.log(
    "admin_sessions ready:",
    cols.map((c) => c.Field).join(", ")
  );

  await conn.end();
}

run().catch((err) => {
  console.error(err?.message || err);
  process.exit(1);
});
