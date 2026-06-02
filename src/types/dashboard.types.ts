export interface DashboardStats {
  totalProjects: number;
  activeTasks: number;
  completedThisWeek: number;
  teamMembers: number;
}

export interface ActivityFeedItem {
  id: string;
  user: { _id: string; name: string; avatar?: string };
  action: string;
  target: string;
  timestamp: string;
}

export interface TeamMember {
  user: { _id: string; name: string; email: string; avatar?: string };
  role: string;
  joinedAt: string;
}
