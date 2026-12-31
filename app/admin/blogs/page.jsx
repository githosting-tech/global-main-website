import { getCollectionItems } from "@/lib/admin/dbStore";
import CollectionModuleClient from "@/components/admin/CollectionModuleClient";

export const dynamic = "force-dynamic";

export default async function AdminBlogsPage() {
  const blogs = await getCollectionItems("blogs");
  const categories = Array.from(
    new Set([
      ...blogs.map((b) => b.category).filter(Boolean),
      "Academics",
      "Computer Science",
      "Placements",
      "Campus Life",
      "Innovation",
    ])
  );

  return (
    <CollectionModuleClient
      collection="blogs"
      title="Institutional Blogs & Articles"
      subtitle="Manage blog posts directly in MySQL (blogsdata)."
      initialItems={blogs}
      addButtonLabel="Add Blog Post"
      emptyMessage="No blog posts recorded in MySQL yet."
      noticeBanner={
        <span>
          <strong>Live Database Sync:</strong> Articles are stored directly in
          the MySQL <code>blogsdata</code> table, including cover images,
          banners, excerpts, and paragraph content.
        </span>
      }
      searchKeys={["title", "slug", "category", "author", "date", "excerpt"]}
      filters={[
        { key: "category", label: "Category", options: categories },
      ]}
      columns={[
        { key: "image", label: "Cover", type: "image", altKey: "title", sortable: false },
        { key: "title", label: "Article Title", subKey: "author" },
        { key: "category", label: "Category", type: "badge", tone: "cyan" },
        { key: "date", label: "Date" },
      ]}
      formFields={[
        { name: "title", label: "Blog Title", required: true, fullWidth: true },
        {
          name: "slug",
          label: "Slug (URL ID)",
          placeholder: "Auto-generated from title if blank",
        },
        {
          name: "category",
          label: "Category",
          type: "select",
          options: categories,
        },
        { name: "date", label: "Display Date", placeholder: "e.g. 24 Mar 2026" },
        {
          name: "author",
          label: "Author / Department",
          placeholder: "e.g. BGIEM Academic Editorial",
        },
        {
          name: "image",
          label: "Card Thumbnail Image",
          type: "image-upload",
          folder: "blogs",
        },
        {
          name: "bannerImage",
          label: "Banner Image",
          type: "image-upload",
          folder: "blogs",
        },
        {
          name: "excerpt",
          label: "Short Excerpt",
          type: "textarea",
          rows: 3,
          fullWidth: true,
        },
        {
          name: "paragraphs",
          label: "Article Paragraphs (one paragraph per line)",
          type: "tags",
          rows: 6,
          fullWidth: true,
        },
      ]}
    />
  );
}
