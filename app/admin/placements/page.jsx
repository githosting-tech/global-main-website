import { getCollectionItems } from "@/lib/admin/dbStore";
import MultiCollectionTabsClient from "@/components/admin/MultiCollectionTabsClient";

export const dynamic = "force-dynamic";

export default async function AdminPlacementsPage() {
  const [recruiters, packageBands, crtModules] = await Promise.all([
    getCollectionItems("recruiters"),
    getCollectionItems("packageBands"),
    getCollectionItems("crtModules"),
  ]);
  const categories = Array.from(
    new Set(recruiters.map((r) => r.category).filter(Boolean))
  );

  return (
    <MultiCollectionTabsClient
      tabs={[
        {
          key: "recruiters",
          label: "Top Recruiters",
          count: recruiters.length,
          collection: "recruiters",
          title: "Corporate Recruiters Directory",
          subtitle: "Manage recruiters stored in MySQL (placementsdata.topRecruiters).",
          initialItems: recruiters,
          addButtonLabel: "Add Recruiter",
          searchKeys: ["name", "role", "package", "category"],
          filters: [{ key: "category", label: "Industry", options: categories }],
          columns: [
            { key: "name", label: "Company / Recruiter" },
            { key: "role", label: "Offered Role" },
            { key: "package", label: "CTC Package", type: "badge", tone: "emerald" },
            { key: "category", label: "Sector", type: "badge", tone: "blue" },
          ],
          formFields: [
            { name: "name", label: "Company Name", required: true },
            { name: "role", label: "Offered Role / Profile", required: true },
            { name: "package", label: "Package / CTC", placeholder: "e.g. ₹6.5 LPA" },
            { name: "category", label: "Industry Sector", placeholder: "e.g. Product Tech, IT Services" },
          ],
        },
        {
          key: "package-bands",
          label: "Package Bands",
          count: packageBands.length,
          collection: "packageBands",
          title: "Placement Package Bands",
          subtitle: "Manage offer distribution bands stored in MySQL (placementsdata.packageBands).",
          initialItems: packageBands,
          addButtonLabel: "Add Package Band",
          searchKeys: ["range", "count", "badge"],
          columns: [
            { key: "range", label: "CTC Range" },
            { key: "count", label: "Offers Count", type: "badge", tone: "cyan" },
            { key: "badge", label: "Tier Badge", type: "badge", tone: "amber" },
          ],
          formFields: [
            { name: "range", label: "Salary Range", required: true, placeholder: "e.g. ₹10 LPA – ₹20 LPA" },
            { name: "count", label: "Offer Count", required: true, placeholder: "e.g. 85+ Offers" },
            { name: "badge", label: "Tier Badge", placeholder: "e.g. Dream Offers" },
          ],
        },
        {
          key: "crt-modules",
          label: "Training (CRT) Activities",
          count: crtModules.length,
          collection: "crtModules",
          title: "Campus Recruitment Training (CRT) Phases",
          subtitle: "Manage structured training phases stored in MySQL (placementsdata.crtModules).",
          initialItems: crtModules,
          addButtonLabel: "Add Training Module",
          searchKeys: ["title", "duration", "desc"],
          columns: [
            { key: "title", label: "Training Phase", subKey: "desc" },
            { key: "duration", label: "Semester / Schedule", type: "badge", tone: "blue" },
          ],
          formFields: [
            { name: "title", label: "Phase Title", required: true, fullWidth: true },
            { name: "duration", label: "Duration / Semesters", required: true },
            { name: "desc", label: "Training Description", type: "textarea", fullWidth: true },
          ],
        },
      ]}
    />
  );
}
