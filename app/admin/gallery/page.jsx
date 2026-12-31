import { getCollectionItems, readGalleryCategories } from "@/lib/admin/dbStore";
import CollectionModuleClient from "@/components/admin/CollectionModuleClient";

export const dynamic = "force-dynamic";

export default async function AdminGalleryPage() {
  const [gallery, dbCategories] = await Promise.all([
    getCollectionItems("gallery"),
    readGalleryCategories(),
  ]);
  const categories = Array.from(
    new Set(
      [
        ...dbCategories.filter((c) => c !== "All"),
        ...gallery.map((g) => g.category).filter(Boolean),
        "Campus",
        "Academics",
        "Events",
        "Placements",
        "NCC",
        "Sports",
      ]
    )
  );

  return (
    <CollectionModuleClient
      collection="gallery"
      title="Photo Gallery & Media Assets"
      subtitle="Manage campus photographs directly in MySQL (gallerydata) — changes sync immediately with /gallery."
      initialItems={gallery}
      addButtonLabel="Add Gallery Photo"
      noticeBanner={
        <span>
          <strong>Live Database Sync:</strong> Adding, editing, or deleting a
          photo updates the MySQL <code>gallerydata</code> table and immediately
          revalidates the public <code>/gallery</code> page.
        </span>
      }
      searchKeys={["title", "category", "caption", "image"]}
      filters={[{ key: "category", label: "Category", options: categories }]}
      columns={[
        { key: "image", label: "Photo", type: "image", subKey: "title", sortable: false },
        { key: "category", label: "Category", type: "badge", tone: "cyan" },
        { key: "caption", label: "Caption" },
      ]}
      formFields={[
        { name: "title", label: "Photo Title", required: true, fullWidth: true },
        {
          name: "category",
          label: "Gallery Category",
          type: "select",
          required: true,
          options: categories,
        },
        {
          name: "image",
          label: "Gallery Image",
          type: "image-upload",
          folder: "gallery",
          required: true,
        },
        { name: "caption", label: "Caption", type: "textarea", fullWidth: true },
      ]}
    />
  );
}
