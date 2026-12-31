import { getCollectionItems } from "@/lib/admin/dbStore";
import CollectionModuleClient from "@/components/admin/CollectionModuleClient";

export const dynamic = "force-dynamic";

export default async function AdminCoursesPage() {
  const courses = await getCollectionItems("courses");
  const levels = Array.from(new Set(courses.map((c) => c.level).filter(Boolean)));
  const categories = Array.from(new Set(courses.map((c) => c.category).filter(Boolean)));

  return (
    <CollectionModuleClient
      collection="courses"
      title="Courses & Academic Programs"
      subtitle="Manage B.Tech, M.Tech, MBA, and Polytechnic Diploma programs directly in MySQL."
      initialItems={courses}
      addButtonLabel="Add Course"
      searchKeys={["name", "shortName", "department", "level", "category", "intake"]}
      filters={[
        { key: "level", label: "Level", options: levels },
        { key: "category", label: "Category", options: categories },
      ]}
      columns={[
        { key: "shortName", label: "Program", subKey: "name" },
        { key: "level", label: "Level", type: "badge", tone: "cyan" },
        { key: "department", label: "Department" },
        { key: "duration", label: "Duration" },
        { key: "intake", label: "Intake", type: "badge", tone: "emerald" },
      ]}
      formFields={[
        { name: "name", label: "Full Program Title", required: true, fullWidth: true },
        { name: "shortName", label: "Short Name", required: true, placeholder: "e.g. B.Tech CSE" },
        {
          name: "level",
          label: "Academic Level",
          type: "select",
          required: true,
          options: [
            "Undergraduate (B.Tech)",
            "Postgraduate (Master)",
            "Postgraduate (M.Tech)",
            "Diploma (Polytechnic)",
          ],
        },
        {
          name: "category",
          label: "Category",
          type: "select",
          options: ["Engineering", "Management", "Diploma"],
        },
        { name: "department", label: "Department", required: true },
        { name: "duration", label: "Duration", placeholder: "e.g. 4 Years (8 Semesters)" },
        { name: "intake", label: "Sanctioned Intake", placeholder: "e.g. 60 Seats" },
        { name: "affiliation", label: "Affiliation & Approval" },
        { name: "eligibility", label: "Eligibility Criteria", type: "textarea", fullWidth: true },
        { name: "overview", label: "Program Overview", type: "textarea", fullWidth: true },
      ]}
    />
  );
}
