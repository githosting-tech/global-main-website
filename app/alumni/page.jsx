import AlumniClient from "@/components/pages/AlumniClient";
import { getPageSeo } from "@/lib/seo/pageMetadata";
import { getPublicAlumniFromDb } from "@/lib/admin/dbStore";
import { alumniData } from "@/lib/data/extraPagesData";

export const metadata = getPageSeo("/alumni");
export const dynamic = "force-dynamic";

export default async function AlumniPage() {
  let alumni = alumniData;
  try {
    const dbAlumni = await getPublicAlumniFromDb();
    if (dbAlumni) {
      alumni = dbAlumni;
    }
  } catch (error) {
    console.error("[AlumniPage DB Fallback]", error?.message || error);
  }

  return <AlumniClient alumni={alumni} />;
}
