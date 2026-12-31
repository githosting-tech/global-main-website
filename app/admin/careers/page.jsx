import { getCollectionItems } from "@/lib/admin/dbStore";
import CareersTabsClient from "@/components/admin/CareersTabsClient";

export const dynamic = "force-dynamic";

export default async function AdminCareersPage() {
  const [applications, openings] = await Promise.all([
    getCollectionItems("careerApplications"),
    getCollectionItems("careerOpenings"),
  ]);

  const positions = Array.from(
    new Set([
      ...openings.map((o) => o.title).filter(Boolean),
      ...applications.map((a) => a.positionApplied).filter(Boolean),
      "Faculty / Academic Position",
    ])
  );

  const departments = Array.from(
    new Set(openings.map((o) => o.department).filter(Boolean))
  );

  return (
    <CareersTabsClient
      applications={applications}
      positions={positions}
      openingsTab={{
        label: "placements",
        count: openings.length,
        collection: "careerOpenings",
        title: "placements",
        subtitle:
          "Manage job vacancies directly from MySQL.",
        initialItems: openings,
        addButtonLabel: "Add Opening",
        emptyMessage: "No /placements recorded in MySQL yet.",
        noticeBanner: (
          <span>
            <strong>Live Database Sync:</strong> Openings are managed directly
            in the MySQL <code>career_openings</code> table. Only records with
            status <code>published</code> appear on the public{" "}
            <code>/career</code> page.
          </span>
        ),
        searchKeys: [
          "title",
          "slug",
          "department",
          "qualification",
          "location",
          "status",
        ],
        filters: [
          {
            key: "status",
            label: "Status",
            options: ["published", "draft", "closed"],
          },
          ...(departments.length > 0
            ? [{ key: "department", label: "Department", options: departments }]
            : []),
        ],
        columns: [
          { key: "title", label: "Position", subKey: "department" },
          { key: "vacancies", label: "Vacancies" },
          { key: "qualification", label: "Qualification" },
          { key: "experience", label: "Experience" },
          {
            key: "status",
            label: "Status",
            type: "badge",
            tone: "emerald",
          },
          { key: "sortOrder", label: "Order" },
        ],
        formFields: [
          { name: "title", label: "Job Title", required: true },
          {
            name: "slug",
            label: "Slug (URL ID)",
            placeholder: "Auto-generated from title if blank",
          },
          { name: "department", label: "Department", required: true },
          {
            name: "vacancies",
            label: "Vacancies",
            defaultValue: "Open",
            placeholder: "e.g. 2 or Open",
          },
          {
            name: "experience",
            label: "Experience",
            required: true,
            placeholder: "e.g. Fresher or 7 Years (Required)",
          },
          {
            name: "qualification",
            label: "Qualification",
            required: true,
            placeholder: "e.g. B.Tech | BCA | MCA",
          },
          {
            name: "employmentType",
            label: "Employment Type",
            defaultValue: "Full-time, Regular / Permanent",
          },
          {
            name: "salary",
            label: "Salary / Compensation",
            placeholder: "Optional",
          },
          {
            name: "benefits",
            label: "Benefits & Schedule",
            placeholder: "Optional",
          },
          {
            name: "location",
            label: "Location",
            defaultValue: "BGIEM Campus, Patan Bypass, Jabalpur (M.P.)",
          },
          {
            name: "status",
            label: "Status",
            type: "select",
            defaultValue: "draft",
            options: ["draft", "published", "closed"],
          },
          {
            name: "sortOrder",
            label: "Sort Order",
            type: "number",
            defaultValue: "0",
          },
          {
            name: "summary",
            label: "Role Summary",
            type: "textarea",
            required: true,
            fullWidth: true,
          },
          {
            name: "responsibilities",
            label: "Key Responsibilities (one per line)",
            type: "tags",
            rows: 5,
            required: true,
            fullWidth: true,
          },
        ],
      }}
    />
  );
}
