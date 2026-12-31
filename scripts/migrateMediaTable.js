const { loadEnvConfig } = require("@next/env");
const mysql = require("mysql2/promise");

loadEnvConfig(process.cwd());

async function run() {
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  });

  try {
    await conn.execute(`
      CREATE TABLE IF NOT EXISTS media_files (
        id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
        file_name VARCHAR(255) NOT NULL,
        original_name VARCHAR(255) NOT NULL,
        mime_type VARCHAR(150) NOT NULL,
        file_size BIGINT UNSIGNED NOT NULL,
        media_type ENUM('image', 'document', 'video') NOT NULL,
        storage_provider VARCHAR(50) NOT NULL DEFAULT 'local-disk',
        storage_path VARCHAR(500) NOT NULL,
        public_url VARCHAR(500) NOT NULL,
        folder VARCHAR(100) NOT NULL DEFAULT 'general',
        alt_text VARCHAR(255) DEFAULT NULL,
        uploaded_by VARCHAR(150) DEFAULT 'Administrator',
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        UNIQUE KEY uq_media_file_name (media_type, file_name),
        INDEX idx_media_type (media_type),
        INDEX idx_media_folder (folder),
        INDEX idx_media_created_at (created_at)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);
    console.log("OK: media_files table ready in", process.env.DB_NAME);
  } finally {
    await conn.end();
  }
}

run().catch((err) => {
  console.error("Media migration failed:", err);
  process.exit(1);
});
