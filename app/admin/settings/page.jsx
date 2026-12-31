import { getActivityLogs } from "@/lib/admin/dbStore";
import AdminSettingsClient from "@/components/admin/AdminSettingsClient";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const activityLogs = await getActivityLogs(50);
  return <AdminSettingsClient activityLogs={activityLogs} />;
}
