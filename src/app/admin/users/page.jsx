import AdminUsersClient from "../../components/AdminUsersClient";
import { AdminPageHeader } from "../../components/AdminUi";

export const dynamic = "force-dynamic";

export default async function AdminUsersPage() {
  return (
    <div className="space-y-5">
      <AdminPageHeader
        eyebrow="Admin / Access"
        title="Users and permissions"
        description="Manage staff access and customer accounts."
      />
      <AdminUsersClient />
    </div>
  );
}
