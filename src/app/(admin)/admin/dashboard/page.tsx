// frontend/src/app/(admin)/admin/dashboard/page.tsx
"use client";

import { useAdminStats } from "@/features/admin/hooks/use-admin-stats";
import { useAdminUsers } from "@/features/admin/hooks/use-admin-users";
import PlatformStats from "@/components/admin/dashboard/platform-stats";
import GrowthChart from "@/components/admin/dashboard/growth-chart";
import RecentSignups from "@/components/admin/dashboard/recent-signups";
import { Skeleton } from "@/components/shared/ui/skeleton";

export default function AdminDashboardPage() {
  const { data: stats, isLoading: statsLoading } = useAdminStats();
  const { data: users, isLoading: usersLoading } = useAdminUsers();

  if (statsLoading || usersLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-48" />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-28 rounded-xl" />
          ))}
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          <Skeleton className="h-64 rounded-xl" />
          <Skeleton className="h-64 rounded-xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Admin Dashboard</h1>
      <PlatformStats stats={stats!} />
      <div className="grid gap-6 lg:grid-cols-2">
        <GrowthChart />
        <RecentSignups users={users || []} />
      </div>
    </div>
  );
}
