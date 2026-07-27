import { redirect } from "next/navigation";
import { getSession } from "../../lib/auth";
import AdminDashboard from "./adminDashboard";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await getSession();
  if (!session || session.role !== "admin") redirect("/admin/login");
  return <AdminDashboard email={session.email} />;
}
