
import { loadEnvConfig } from "@next/env";

loadEnvConfig(process.cwd());

const { default: pool } = await import("../lib/db.js");

const {
  digitalPaymentData,
  tcsInvigilatorData,
  studentAchievementsData,
  alumniData,
  blogsData,
  naacData,
  studentVerificationData,
} = await import("../lib/data/extraPagesData.js");

// Website JSON sections
const websiteSections = [
  {
    section_key: "digital_payment",
    content: digitalPaymentData,
  },
  {
    section_key: "tcs_invigilator",
    content: tcsInvigilatorData,
  },
  {
    section_key: "student_achievements",
    content: studentAchievementsData,
  },
  {
    section_key: "alumni",
    content: alumniData,
  },
  {
    section_key: "naac",
    content: naacData,
  },
  {
    section_key: "student_verification",
    content: studentVerificationData,
  },
];

// Convert date: 24 Mar 2026 -> 2026-03-24
function convertDate(dateString) {
  if (!dateString) return null;

  const months = {
    Jan: "01",
    Feb: "02",
    Mar: "03",
    Apr: "04",
    May: "05",
    Jun: "06",
    Jul: "07",
    Aug: "08",
    Sep: "09",
    Oct: "10",
    Nov: "11",
    Dec: "12",
  };

  const match = dateString.trim().match(/^(\d{1,2})\s+([A-Za-z]{3})\s+(\d{4})$/);

  if (!match || !months[match[2]]) {
    throw new Error(`Invalid blog date: ${dateString}`);
  }

  const [, day, month, year] = match;

  return `${year}-${months[month]}-${day.padStart(2, "0")}`;
}

async function seedWebsiteContent(connection) {
  let inserted = 0;
  let updated = 0;

  for (const section of websiteSections) {
    const [existing] = await connection.execute(
      "SELECT id FROM website_content WHERE section_key = ?",
      [section.section_key]
    );

    await connection.execute(
      `INSERT INTO website_content
        (section_key, content, is_active)
       VALUES (?, ?, 1)
       ON DUPLICATE KEY UPDATE
         content = VALUES(content),
         is_active = 1`,
      [section.section_key, JSON.stringify(section.content)]
    );

    const action = existing.length ? "UPDATE" : "INSERT";

    await connection.execute(
      `INSERT INTO website_content_logs
        (section_key, action, admin_id)
       VALUES (?, ?, NULL)`,
      [section.section_key, action]
    );

    if (existing.length) {
      updated++;
    } else {
      inserted++;
    }

    console.log(`✓ ${section.section_key} saved`);
  }

  return { inserted, updated };
}

async function seedBlogs(connection) {
  let totalParagraphs = 0;

  for (const blog of blogsData) {
    const publishDate = convertDate(blog.date);

    // Insert or update blog using unique slug
    await connection.execute(
      `INSERT INTO blogs
        (slug, title, category, author, publish_date,
         image, banner_image, excerpt, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'published')
       ON DUPLICATE KEY UPDATE
         title = VALUES(title),
         category = VALUES(category),
         author = VALUES(author),
         publish_date = VALUES(publish_date),
         image = VALUES(image),
         banner_image = VALUES(banner_image),
         excerpt = VALUES(excerpt),
         status = 'published'`,
      [
        blog.slug,
        blog.title,
        blog.category || null,
        blog.author || null,
        publishDate,
        blog.image || null,
        blog.bannerImage || null,
        blog.excerpt || null,
      ]
    );

    // Get blog ID
    const [rows] = await connection.execute(
      "SELECT id FROM blogs WHERE slug = ?",
      [blog.slug]
    );

    if (!rows.length) {
      throw new Error(`Blog not found after saving: ${blog.slug}`);
    }

    const blogId = rows[0].id;

    // Remove old paragraphs to avoid duplicates on rerun
    await connection.execute(
      "DELETE FROM blog_paragraphs WHERE blog_id = ?",
      [blogId]
    );

    // Insert current paragraphs
    for (let i = 0; i < (blog.paragraphs || []).length; i++) {
      await connection.execute(
        `INSERT INTO blog_paragraphs
          (blog_id, paragraph, sort_order)
         VALUES (?, ?, ?)`,
        [blogId, blog.paragraphs[i], i + 1]
      );

      totalParagraphs++;
    }

    console.log(`✓ Blog saved: ${blog.slug}`);
  }

  return {
    totalBlogs: blogsData.length,
    totalParagraphs,
  };
}

async function main() {
  let connection;

  try {
    console.log("\nStarting website data seeding...\n");

    connection = await pool.getConnection();

    await connection.beginTransaction();

    const sectionResult = await seedWebsiteContent(connection);
    const blogResult = await seedBlogs(connection);

    await connection.commit();

    console.log("\n================================");
    console.log("WEBSITE DATA SEEDING COMPLETED");
    console.log("================================");
    console.log(`Sections inserted: ${sectionResult.inserted}`);
    console.log(`Sections updated: ${sectionResult.updated}`);
    console.log(`Total sections: ${websiteSections.length}`);
    console.log(`Total blogs: ${blogResult.totalBlogs}`);
    console.log(`Total paragraphs: ${blogResult.totalParagraphs}`);
    console.log("================================\n");
  } catch (error) {
    if (connection) {
      await connection.rollback();
    }

    console.error("\nSeeding failed:", error);
    process.exitCode = 1;
  } finally {
    if (connection) {
      connection.release();
    }

    await pool.end();
  }
}

main();