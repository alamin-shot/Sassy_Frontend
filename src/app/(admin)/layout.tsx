// frontend/src/app/(admin)/layout.tsx
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import AdminSidebar from "@/components/admin/layout/admin-sidebar";
import AdminTopbar from "@/components/admin/layout/admin-topbar";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("access_token")?.value;
  if (!accessToken) redirect("/login");

  // In production, you'd decode the JWT to verify admin role.
  // Here we trust the middleware and API gate, but we can also do a basic check.
  // For simplicity, we'll just render; actual protection is on API routes.

  return (
    <div className="flex h-screen overflow-hidden">
      <AdminSidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <AdminTopbar />
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  );
}
