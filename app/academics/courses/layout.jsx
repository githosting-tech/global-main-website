import JsonLd from "@/components/seo/JsonLd";
import { getPageSeo } from "@/lib/seo/pageMetadata";
import { INSTITUTION_NAME, SITE_URL } from "@/lib/seo/siteConfig";
import { getPrograms } from "@/services/contentService";

export const metadata = getPageSeo("/academics/courses");

export default async function CoursesCatalogLayout({ children }) {
  const programsData = await getPrograms();
  const coursesSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Academic Courses at ${INSTITUTION_NAME}`,
    itemListElement: programsData.map((course, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "Course",
        name: course.name,
        description: course.overview,
        provider: {
          "@type": "EducationalOrganization",
          name: INSTITUTION_NAME,
          sameAs: SITE_URL,
        },
      },
    })),
  };

  return (
    <>
      <JsonLd data={coursesSchema} />
      {children}
    </>
  );
}
