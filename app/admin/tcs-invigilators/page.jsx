import { getCollectionItems } from "@/lib/admin/dbStore";
import TcsInvigilatorsClient from "@/components/admin/TcsInvigilatorsClient";

export const dynamic = "force-dynamic";

export default async function AdminTcsInvigilatorsPage() {
  const items = await getCollectionItems("tcsInvigilators");
  return <TcsInvigilatorsClient initialItems={items} />;
}
