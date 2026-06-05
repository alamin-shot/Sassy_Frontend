"use client";

import { getStatsConfig } from "./stats-data";
import StatCard from "./stat-card";
import type { DashboardStats } from "@/types";

export default function StatsGrid({ stats }: { stats: DashboardStats }) {
  const statsConfig = getStatsConfig(stats);

  return (
    <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
      {statsConfig.map((stat, idx) => (
        <StatCard key={stat.title} {...stat} index={idx} />
      ))}
    </div>
  );
}
