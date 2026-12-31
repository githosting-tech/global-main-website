import CareerClient from "@/components/pages/CareerClient";
import { getPageSeo } from "@/lib/seo/pageMetadata";
import pool from "@/lib/db";
import { careerData } from "@/lib/data/extraPagesData";

export const metadata = getPageSeo("/career");
export const dynamic = "force-dynamic";

function parseJsonArray(value) {
  if (Array.isArray(value)) return value;
  if (!value) return [];
  try {
    const parsed = typeof value === "string" ? JSON.parse(value) : value;
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function getPublishedCareerOpenings() {
  try {
    const [rows] = await pool.execute(
      `SELECT id, slug, title, department, vacancies, experience,
              qualification, employment_type, salary, benefits, location,
              summary, responsibilities
       FROM career_openings
       WHERE status = 'published'
       ORDER BY sort_order ASC, id DESC`
    );

    return rows.map((row) => ({
      ...row,
      employmentType: row.employment_type,
      responsibilities: parseJsonArray(row.responsibilities),
    }));
  } catch (error) {
    console.error("Career page openings fetch error:", error);
    return [];
  }
}

export default async function CareerPage() {
  const openings = await getPublishedCareerOpenings();

  // Policies and HR contact remain from the existing static data file.
  // Only job openings are loaded from MySQL.
  return (
    <CareerClient
      openings={openings}
      staticCareerData={{ policies: careerData.policies, hrContact: careerData.hrContact }}
    />
  );
}
