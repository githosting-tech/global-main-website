import { getCollectionItems } from "@/lib/admin/dbStore";
import MultiCollectionTabsClient from "@/components/admin/MultiCollectionTabsClient";

export const dynamic = "force-dynamic";

export default async function AdminAlumniPage() {
  const [prideAlumni, alumniGallery, alumniRecords] = await Promise.all([
    getCollectionItems("prideAlumni"),
    getCollectionItems("alumniGallery"),
    getCollectionItems("alumniRecords"),
  ]);

  const branches = Array.from(
    new Set(prideAlumni.map((a) => a.branch).filter(Boolean))
  );

  return (
    <MultiCollectionTabsClient
      tabs={[
        {
          key: "pride-alumni",
          label: "Pride Alumni",
          count: prideAlumni.length,
          collection: "prideAlumni",
          title: "Pride Alumni Directory",
          subtitle:
            "Manage distinguished alumni stored in MySQL (alumni_data.pride_alumni).",
          initialItems: prideAlumni,
          addButtonLabel: "Add Alumnus",
          emptyMessage: "No pride alumni records found in MySQL.",
          noticeBanner: (
            <span>
              <strong>Live Database Sync:</strong> Entries are read and saved
              directly inside <code>alumni_data.pride_alumni</code> in MySQL.
            </span>
          ),
          searchKeys: ["name", "branch", "batch", "company", "role"],
          filters:
            branches.length > 0
              ? [{ key: "branch", label: "Branch", options: branches }]
              : [],
          columns: [
            {
              key: "photo",
              label: "Photo",
              type: "image",
              altKey: "name",
              sortable: false,
            },
            { key: "name", label: "Alumnus Name", subKey: "role" },
            { key: "branch", label: "Branch", type: "badge", tone: "cyan" },
            { key: "batch", label: "Batch", type: "badge", tone: "blue" },
            { key: "company", label: "Company / Organization" },
          ],
          formFields: [
            { name: "name", label: "Full Name", required: true },
            { name: "branch", label: "Branch", placeholder: "e.g. CSE, IT, ME, CE" },
            { name: "batch", label: "Batch", placeholder: "e.g. 2015–2019" },
            { name: "company", label: "Company / Organization" },
            {
              name: "role",
              label: "Role / Designation",
              fullWidth: true,
            },
            {
              name: "photo",
              label: "Alumni Photograph",
              type: "image-upload",
              folder: "alumni",
              fullWidth: true,
            },
          ],
        },
        {
          key: "alumni-gallery",
          label: "Meet Gallery",
          count: alumniGallery.length,
          collection: "alumniGallery",
          title: "Alumni Meet Gallery",
          subtitle:
            "Manage alumni reunion photos stored in MySQL (alumni_data.meet_gallery).",
          initialItems: alumniGallery,
          addButtonLabel: "Add Photo",
          emptyMessage: "No alumni meet gallery photos found in MySQL.",
          noticeBanner: (
            <span>
              <strong>Live Database Sync:</strong> Photos are read and saved
              directly inside <code>alumni_data.meet_gallery</code> in MySQL.
            </span>
          ),
          searchKeys: ["caption"],
          columns: [
            {
              key: "src",
              label: "Photograph",
              type: "image",
              altKey: "caption",
              sortable: false,
            },
            { key: "caption", label: "Caption" },
          ],
          formFields: [
            {
              name: "src",
              label: "Gallery Photo",
              type: "image-upload",
              folder: "alumni",
              required: true,
              fullWidth: true,
            },
            {
              name: "caption",
              label: "Caption",
              placeholder: "e.g. Annual GEMAA Alumni Meet Gathering",
              fullWidth: true,
            },
          ],
        },
        {
          key: "alumni-association",
          label: "Association Info",
          count: alumniRecords.length,
          collection: "alumniRecords",
          title: "Alumni Association Details",
          subtitle:
            "Manage association overview, aim, objectives, and portal link in MySQL (alumni_data).",
          initialItems: alumniRecords,
          addButtonLabel: "Add Association",
          emptyMessage: "No alumni association record found in MySQL.",
          noticeBanner: (
            <span>
              <strong>Live Database Sync:</strong> Updating association details
              preserves existing <code>pride_alumni</code> and{" "}
              <code>meet_gallery</code> arrays untouched.
            </span>
          ),
          searchKeys: ["associationName", "shortName", "portalUrl", "overview"],
          columns: [
            {
              key: "associationName",
              label: "Association Name",
              subKey: "shortName",
            },
            { key: "portalUrl", label: "Portal URL" },
            {
              key: "mechanicalShowcase",
              label: "Showcase Image",
              type: "image",
              altKey: "associationName",
              sortable: false,
            },
          ],
          formFields: [
            {
              name: "associationName",
              label: "Association Name",
              required: true,
              fullWidth: true,
            },
            {
              name: "shortName",
              label: "Short Name",
              placeholder: "e.g. GEMAA / BGEMAA",
            },
            {
              name: "portalUrl",
              label: "Alumni Portal URL",
              type: "url",
              placeholder: "https://alumni.globalengineeringcollege.com/",
            },
            {
              name: "overview",
              label: "Association Overview",
              type: "textarea",
              rows: 3,
              fullWidth: true,
            },
            {
              name: "meetInfo",
              label: "Annual Meet Information",
              type: "textarea",
              rows: 3,
              fullWidth: true,
            },
            {
              name: "aim",
              label: "Aim",
              type: "textarea",
              rows: 2,
              fullWidth: true,
            },
            {
              name: "objectives",
              label: "Objectives (one per line)",
              type: "tags",
              rows: 5,
              fullWidth: true,
            },
            {
              name: "mechanicalShowcase",
              label: "Mechanical Showcase Image",
              type: "image-upload",
              folder: "alumni",
              fullWidth: true,
            },
          ],
        },
      ]}
    />
  );
}
