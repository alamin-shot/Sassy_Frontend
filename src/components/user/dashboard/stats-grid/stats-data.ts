import { FolderKanban, CheckCircle2, CalendarCheck, Users } from "lucide-react";

export const getStatsConfig = (stats: {
  totalProjects: number;
  activeTasks: number;
  completedThisWeek: number;
  teamMembers: number;
}) => [
  {
    title: "Total Projects",
    value: stats.totalProjects,
    icon: FolderKanban,
    trend: "+12%",
    trendUp: true,
    color: "from-amber-500/20 to-orange-500/20",
    accent: "bg-amber-500",
  },
  {
    title: "Active Tasks",
    value: stats.activeTasks,
    icon: CheckCircle2,
    trend: "-3%",
    trendUp: false,
    color: "from-blue-500/20 to-indigo-500/20",
    accent: "bg-blue-500",
  },
  {
    title: "Completed This Week",
    value: stats.completedThisWeek,
    icon: CalendarCheck,
    trend: "+28%",
    trendUp: true,
    color: "from-emerald-500/20 to-teal-500/20",
    accent: "bg-emerald-500",
  },
  {
    title: "Team Members",
    value: stats.teamMembers,
    icon: Users,
    trend: "+2",
    trendUp: true,
    color: "from-violet-500/20 to-purple-500/20",
    accent: "bg-violet-500",
  },
];
