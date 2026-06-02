// frontend/src/app/(user)/layout.tsx
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import Sidebar from "@/components/user/layout/sidebar";
import Topbar from "@/components/user/layout/topbar";
import MobileNav from "@/components/user/layout/mobile-nav";

export default async function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("access_token")?.value;

  if (!accessToken) {
    redirect("/login");
  }

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Topbar />
        <main className="flex-1 overflow-y-auto p-4 pb-20 md:p-6 md:pb-6">
          {children}
        </main>
      </div>
      <MobileNav />
    </div>
  );
}
