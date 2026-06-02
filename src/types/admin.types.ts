export interface AdminStats {
  totalUsers: number;
  activeProjects: number;
  tasksCompleted: number;
  newSignupsThisMonth: number;
  growthPercent: number;
}

export interface AdminUser {
  _id: string;
  name: string;
  email: string;
  role: string;
  status: "active" | "suspended";
  projectsOwned: number;
  tasksCompleted: number;
  createdAt: string;
  isActive: boolean;
}

export interface AdminProject {
  _id: string;
  name: string;
  owner: { name: string; email: string };
  status: string;
  taskCount: number;
  memberCount: number;
  createdAt: string;
}
