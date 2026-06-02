// frontend/src/components/admin/dashboard/platform-stats.tsx
import StatCard from "@/components/shared/stat-card";
import { Users, FolderKanban, CheckCircle2, TrendingUp } from "lucide-react";
import type { AdminStats } from "@/types";

export default function PlatformStats({ stats }: { stats: AdminStats }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <StatCard title="Total Users" value={stats.totalUsers} icon={Users} />
      <StatCard
        title="Active Projects"
        value={stats.activeProjects}
        icon={FolderKanban}
      />
      <StatCard
        title="Tasks Completed"
        value={stats.tasksCompleted}
        icon={CheckCircle2}
      />
      <StatCard
        title="New Signups (Month)"
        value={stats.newSignupsThisMonth}
        icon={TrendingUp}
      />
    </div>
  );
}
