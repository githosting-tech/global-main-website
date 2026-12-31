import { getCollectionItems } from "@/lib/admin/dbStore";
import MultiCollectionTabsClient from "@/components/admin/MultiCollectionTabsClient";

export const dynamic = "force-dynamic";

export default async function AdminFeesPage() {
  const [feeSchedule, scholarships] = await Promise.all([
    getCollectionItems("feeSchedule"),
    getCollectionItems("scholarships"),
  ]);

  const levels = Array.from(
    new Set([
      ...feeSchedule.map((f) => f.level).filter(Boolean),
      "Undergraduate (B.Tech)",
      "Postgraduate (Master)",
      "Postgraduate (M.Tech)",
      "Diploma (Polytechnic)",
    ])
  );

  return (
    <MultiCollectionTabsClient
      tabs={[
        {
          key: "fee-schedule",
          label: "AFRC Fee Structure",
          count: feeSchedule.length,
          collection: "feeSchedule",
          title: "AFRC Regulated Fee Structure",
          subtitle:
            "Synced live with MySQL programsdata. Manage programme name, level, duration, and approved intake directly here.",
          initialItems: feeSchedule,
          addButtonLabel: "Add Fee Row",
          noticeBanner: (
            <span>
              <strong>Live Database Sync:</strong> Fee schedule rows are synced
              with <code>programsdata</code> in MySQL. Tuition follows AFRC MP
              norms and scholarship eligibility applies per MP Post-Matric /
              MPTAAS / AICTE rules.
            </span>
          ),
          searchKeys: ["course", "shortName", "level", "duration", "intake", "tuitionNorm"],
          filters: [{ key: "level", label: "Level", options: levels }],
          columns: [
            { key: "course", label: "Programme & Discipline", subKey: "level" },
            { key: "duration", label: "Duration" },
            { key: "intake", label: "Approved Intake", type: "badge", tone: "cyan" },
            { key: "tuitionNorm", label: "Annual Tuition Norms", type: "badge", tone: "emerald" },
          ],
          formFields: [
            {
              name: "course",
              label: "Programme & Discipline Name",
              required: true,
              fullWidth: true,
              placeholder: "e.g. B.Tech in Computer Science & Engineering",
            },
            {
              name: "shortName",
              label: "Short Code / Name",
              placeholder: "e.g. B.Tech CSE",
            },
            {
              name: "level",
              label: "Academic Level",
              type: "select",
              required: true,
              options: levels,
            },
            {
              name: "duration",
              label: "Duration",
              required: true,
              placeholder: "e.g. 4 Years (8 Semesters)",
            },
            {
              name: "intake",
              label: "Approved Intake",
              required: true,
              placeholder: "e.g. 120 Seats",
            },
          ],
        },
        {
          key: "scholarships",
          label: "Scholarships & Schemes",
          count: scholarships.length,
          collection: "scholarships",
          title: "Government & Institutional Scholarships",
          subtitle:
            "Manage MP State Post-Matric (MPTAAS) and AICTE Pragati / Saksham scholarships directly in MySQL.",
          initialItems: scholarships,
          addButtonLabel: "Add Scholarship",
          searchKeys: ["name", "authority", "portal", "benefit"],
          columns: [
            { key: "name", label: "Scholarship Scheme", subKey: "authority" },
            { key: "benefit", label: "Benefit" },
            { key: "portal", label: "Portal", type: "badge", tone: "blue" },
            { key: "status", label: "Status", type: "badge", tone: "emerald" },
          ],
          formFields: [
            { name: "name", label: "Scheme Name", required: true, fullWidth: true },
            { name: "authority", label: "Sanctioning Authority", required: true, fullWidth: true },
            { name: "benefit", label: "Benefit Details", fullWidth: true },
            { name: "portal", label: "Application Portal" },
            {
              name: "status",
              label: "Status",
              type: "select",
              defaultValue: "Active",
              options: ["Active", "Upcoming", "Closed"],
            },
          ],
        },
      ]}
    />
  );
}
