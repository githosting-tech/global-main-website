import BlogsClient from "@/components/pages/BlogsClient";
import { getPageSeo } from "@/lib/seo/pageMetadata";
import { getPublicBlogsFromDb } from "@/lib/admin/dbStore";
import { blogsData } from "@/lib/data/extraPagesData";

export const metadata = getPageSeo("/blogs");
export const dynamic = "force-dynamic";

export default async function BlogsPage() {
  let blogs = blogsData;
  try {
    const dbBlogs = await getPublicBlogsFromDb();
    if (Array.isArray(dbBlogs) && dbBlogs.length > 0) {
      blogs = dbBlogs;
    }
  } catch (error) {
    console.error("[BlogsPage DB Fallback]", error?.message || error);
  }

  return <BlogsClient blogs={blogs} />;
}
