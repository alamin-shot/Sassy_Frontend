"use client";

import { useDashboard } from "@/features/user/hooks/use-dashboard";
import StatsGrid from "@/components/user/dashboard/stats-grid";
import RecentTasks from "@/components/user/dashboard/recent-tasks";
import ActivityFeed from "@/components/user/dashboard/activity-feed";
import QuickActions from "@/components/user/dashboard/quick-actions";
import { Skeleton } from "@/components/shared/ui/skeleton";

export default function DashboardPage() {
  const { stats, activity, recentTasks, isLoading } = useDashboard();

  if (isLoading || !stats) {
    return <DashboardSkeleton />;
  }

  return (
    <div className="space-y-6 animate-fade-in-up">
      <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
      <StatsGrid stats={stats} />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RecentTasks tasks={recentTasks || []} />
        </div>
        <ActivityFeed items={activity || []} />
      </div>
      <QuickActions />
    </div>
  );
}

function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-8 w-48" />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-28 rounded-xl" />
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <Skeleton className="h-64 lg:col-span-2 rounded-xl" />
        <Skeleton className="h-64 rounded-xl" />
      </div>
      <Skeleton className="h-40 rounded-xl" />
    </div>
  );
}
