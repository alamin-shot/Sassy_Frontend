// frontend/src/components/user/dashboard/stats-grid.tsx
import StatCard from "@/components/shared/stat-card";
import { FolderKanban, CheckCircle2, Users, CalendarCheck } from "lucide-react";
import type { DashboardStats } from "@/types";

export default function StatsGrid({ stats }: { stats: DashboardStats }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <StatCard
        title="Total Projects"
        value={stats.totalProjects}
        icon={FolderKanban}
      />
      <StatCard
        title="Active Tasks"
        value={stats.activeTasks}
        icon={CheckCircle2}
      />
      <StatCard
        title="Completed This Week"
        value={stats.completedThisWeek}
        icon={CalendarCheck}
      />
      <StatCard title="Team Members" value={stats.teamMembers} icon={Users} />
    </div>
  );
}
