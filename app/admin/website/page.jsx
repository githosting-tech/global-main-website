import { getWebsiteContentFromDb } from "@/lib/admin/dbStore";
import WebsiteContentClient from "@/components/admin/WebsiteContentClient";

export const dynamic = "force-dynamic";

export default async function AdminWebsitePage() {
  const websiteContent = await getWebsiteContentFromDb();
  return <WebsiteContentClient initialContent={websiteContent} />;
}
