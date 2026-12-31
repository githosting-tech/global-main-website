import { requireAdminSession } from "@/lib/admin/auth";
import { canManageUsers } from "@/lib/admin/permissions";
import { getAdminUsersFromDb } from "@/lib/admin/dbStore";
import AdminUsersClient from "@/components/admin/AdminUsersClient";

export const dynamic = "force-dynamic";

export default async function AdminUsersPage() {
  const session = await requireAdminSession();
  const admins = await getAdminUsersFromDb();

  return (
    <AdminUsersClient
      initialUsers={admins}
      canManage={canManageUsers(session.role)}
      currentUserId={session.id}
    />
  );
}
