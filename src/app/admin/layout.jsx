import "./admin.css";
import { AdminShell } from "../components/AdminUi";
import { requireAdmin } from "@/server/auth/session.mjs";

export default async function AdminLayout({ children }) {
  await requireAdmin();

  return <AdminShell>{children}</AdminShell>;
}
