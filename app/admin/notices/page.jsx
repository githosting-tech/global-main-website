import { getCollectionItems } from "@/lib/admin/dbStore";
import MultiCollectionTabsClient from "@/components/admin/MultiCollectionTabsClient";

export const dynamic = "force-dynamic";

export default async function AdminNoticesPage() {
  const [notices, news] = await Promise.all([
    getCollectionItems("notices"),
    getCollectionItems("news"),
  ]);
  const categories = Array.from(
    new Set([
      ...news.map((n) => n.category).filter(Boolean),
      "Admissions",
      "Placements",
      "Campus Events",
      "Achievements",
      "Academics",
    ])
  );

  return (
    <MultiCollectionTabsClient
      tabs={[
        {
          key: "notices",
          label: "Official Notice Board",
          count: notices.length,
          collection: "notices",
          title: "Official Academic & Counseling Notices",
          subtitle: "Manage circulars stored in MySQL (newsdata.noticesData).",
          initialItems: notices,
          addButtonLabel: "Post Notice",
          searchKeys: ["title", "date", "link"],
          columns: [
            { key: "title", label: "Notice Headline" },
            { key: "date", label: "Published Date", type: "badge", tone: "blue" },
            { key: "link", label: "Target Link" },
          ],
          formFields: [
            { name: "title", label: "Notice Headline", required: true, fullWidth: true },
            { name: "date", label: "Display Date", required: true, placeholder: "e.g. Nov 19, 2026" },
            {
              name: "link",
              label: "Notice Circular Document (PDF / DOC / XLS)",
              type: "file-upload",
              folder: "notices",
            },
          ],
        },
        {
          key: "news",
          label: "News & Bulletins",
          count: news.length,
          collection: "news",
          title: "Institutional News & Announcements",
          subtitle: "Manage featured news bulletins stored in MySQL (newsdata.newsData).",
          initialItems: news,
          addButtonLabel: "Add News Bulletin",
          searchKeys: ["title", "category", "author", "date"],
          filters: [{ key: "category", label: "Category", options: categories }],
          columns: [
            { key: "title", label: "Bulletin Title", subKey: "excerpt" },
            { key: "category", label: "Category", type: "badge", tone: "cyan" },
            { key: "date", label: "Date" },
            { key: "pinned", label: "Pinned", type: "boolean" },
          ],
          formFields: [
            { name: "title", label: "Headline", required: true, fullWidth: true },
            {
              name: "category",
              label: "Category",
              type: "select",
              required: true,
              options: categories,
            },
            { name: "date", label: "Date", placeholder: "e.g. November 18, 2026" },
            { name: "author", label: "Issuing Authority", placeholder: "e.g. Admission Directorate" },
            {
              name: "pinned",
              label: "Pin Bulletin",
              type: "checkbox",
              checkboxLabel: "Pin as featured bulletin",
            },
            { name: "excerpt", label: "Short Summary", type: "textarea", fullWidth: true },
            { name: "content", label: "Full Content", type: "textarea", rows: 4, fullWidth: true },
          ],
        },
      ]}
    />
  );
}
