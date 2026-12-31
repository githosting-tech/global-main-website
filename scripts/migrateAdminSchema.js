const { loadEnvConfig } = require("@next/env");
const mysql = require("mysql2/promise");

loadEnvConfig(process.cwd());

async function columnExists(conn, tableName, columnName) {
  const [rows] = await conn.execute(
    `SELECT COUNT(*) AS count
     FROM INFORMATION_SCHEMA.COLUMNS
     WHERE TABLE_SCHEMA = DATABASE()
       AND TABLE_NAME = ?
       AND COLUMN_NAME = ?`,
    [tableName, columnName]
  );
  return Number(rows[0]?.count || 0) > 0;
}

async function run() {
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  });

  try {
    console.log("Connected to MySQL database:", process.env.DB_NAME);

    // 1. Add last_login_at column to admin_users if missing
    if (!(await columnExists(conn, "admin_users", "last_login_at"))) {
      await conn.execute(
        "ALTER TABLE admin_users ADD COLUMN last_login_at TIMESTAMP NULL DEFAULT NULL AFTER is_active"
      );
      console.log("Added admin_users.last_login_at");
    } else {
      console.log("OK: admin_users.last_login_at already exists");
    }

    // 2. Add status column to admissions if missing
    if (!(await columnExists(conn, "admissions", "status"))) {
      await conn.execute(
        "ALTER TABLE admissions ADD COLUMN status VARCHAR(50) NOT NULL DEFAULT 'New' AFTER message"
      );
      console.log("Added admissions.status");
    } else {
      console.log("OK: admissions.status already exists");
    }

    // 3. Create activity_logs table
    await conn.execute(`
      CREATE TABLE IF NOT EXISTS activity_logs (
        id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
        action VARCHAR(50) NOT NULL,
        module VARCHAR(100) NOT NULL,
        summary TEXT NOT NULL,
        actor VARCHAR(150) NOT NULL DEFAULT 'Administrator',
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_activity_created_at (created_at)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);
    console.log("OK: activity_logs table ready");

    // 4. Create enquiries table (for Admission Enquiries & Contact Messages)
    await conn.execute(`
      CREATE TABLE IF NOT EXISTS enquiries (
        id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
        kind VARCHAR(50) NOT NULL DEFAULT 'Admission Enquiry',
        name VARCHAR(255) NOT NULL,
        phone VARCHAR(40) NOT NULL DEFAULT '',
        email VARCHAR(255) DEFAULT NULL,
        course VARCHAR(255) DEFAULT NULL,
        city VARCHAR(150) DEFAULT NULL,
        subject VARCHAR(255) DEFAULT NULL,
        message TEXT DEFAULT NULL,
        status VARCHAR(50) NOT NULL DEFAULT 'New',
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_enquiries_kind (kind),
        INDEX idx_enquiries_status (status),
        INDEX idx_enquiries_created_at (created_at)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);
    console.log("OK: enquiries table ready");

    // 5. Create scholarships table (feeSchedule reads live from programsdata)
    await conn.execute(`
      CREATE TABLE IF NOT EXISTS scholarships (
        id VARCHAR(100) NOT NULL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        authority VARCHAR(255) NOT NULL,
        benefit TEXT NOT NULL,
        portal VARCHAR(150) DEFAULT NULL,
        status VARCHAR(50) NOT NULL DEFAULT 'Active',
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);
    console.log("OK: scholarships table ready");

    // Seed initial 3 verified scholarships only if table is empty
    const [schCount] = await conn.execute("SELECT COUNT(*) AS count FROM scholarships");
    if (Number(schCount[0]?.count || 0) === 0) {
      const defaults = [
        [
          "sch-mptaas",
          "MP Post-Matric Scholarship (SC / ST / OBC)",
          "Tribal & Backward Classes Welfare Dept., Govt. of MP",
          "Up to 100% Tuition Fee Reimbursement (DBT via MPTAAS)",
          "MPTAAS Portal",
          "Active",
        ],
        [
          "sch-pragati",
          "AICTE Pragati Scholarship for Girl Students",
          "AICTE, New Delhi",
          "Merit-based technical education financial assistance",
          "National Scholarship Portal (NSP)",
          "Active",
        ],
        [
          "sch-saksham",
          "AICTE Saksham Scholarship Scheme",
          "AICTE, New Delhi",
          "Financial support for differently-abled technical scholars",
          "National Scholarship Portal (NSP)",
          "Active",
        ],
      ];
      for (const row of defaults) {
        await conn.execute(
          `INSERT INTO scholarships (id, name, authority, benefit, portal, status)
           VALUES (?, ?, ?, ?, ?, ?)`,
          row
        );
      }
      console.log("Seeded 3 default scholarships");
    }

    console.log("Migration completed cleanly.");
  } finally {
    await conn.end();
  }
}

run().catch((err) => {
  console.error("Migration failed:", err);
  process.exit(1);
});
