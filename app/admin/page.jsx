import { getDashboardSnapshotFromDb } from "@/lib/admin/dbStore";
import DashboardHomeClient from "@/components/admin/DashboardHomeClient";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const snapshot = await getDashboardSnapshotFromDb();
  return <DashboardHomeClient snapshot={snapshot} />;
}
