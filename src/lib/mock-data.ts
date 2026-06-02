// frontend/src/lib/mock-data.ts
import type {
  UserProfile,
  Project,
  Task,
  TeamMember,
  DashboardStats,
  ActivityFeedItem,
  AdminStats,
  AdminUser,
  AdminProject,
} from "@/types/index";

// --- Helper to create ISO dates relative to now ---
const daysAgo = (n: number): string =>
  new Date(Date.now() - n * 86400000).toISOString();

// --- Users (keep passwords hashed only in backend) ---
export const mockUsers: UserProfile[] = [
  {
    _id: "u1",
    name: "Alex Morgan",
    email: "alex@saasify.io",
    avatar: "https://i.pravatar.cc/150?u=alex",
    role: "user",
    createdAt: daysAgo(90),
    updatedAt: daysAgo(2),
  },
  {
    _id: "u2",
    name: "Jamie Chen",
    email: "jamie@saasify.io",
    avatar: "https://i.pravatar.cc/150?u=jamie",
    role: "user",
    createdAt: daysAgo(45),
    updatedAt: daysAgo(5),
  },
  {
    _id: "u3",
    name: "Admin Sarah",
    email: "sarah@saasify.io",
    avatar: "https://i.pravatar.cc/150?u=sarah",
    role: "admin",
    createdAt: daysAgo(120),
    updatedAt: daysAgo(1),
  },
];

// --- Projects ---
export const mockProjects: Project[] = [
  {
    _id: "p1",
    name: "SaaS Redesign",
    description: "Full visual overhaul of the dashboard and onboarding flow.",
    owner: mockUsers[0],
    members: [
      {
        user: mockUsers[0],
        role: "owner",
      },
      {
        user: mockUsers[1],
        role: "owner",
      },
    ],
    status: "active",
    progress: 68,
    taskCount: { total: 24, completed: 16 },
    createdAt: daysAgo(60),
    updatedAt: daysAgo(1),
  },
  {
    _id: "p2",
    name: "Mobile App v2",
    description:
      "React Native rewrite with new navigation and offline support.",
    owner: mockUsers[1],
    members: [
      {
        user: mockUsers[1],
        role: "owner",
      },
    ],
    status: "active",
    progress: 42,
    taskCount: { total: 31, completed: 13 },
    createdAt: daysAgo(30),
    updatedAt: daysAgo(2),
  },
  {
    _id: "p3",
    name: "Internal Tools",
    description: "Admin panel and analytics pipeline improvements.",
    owner: mockUsers[2],
    members: [
      { user: mockUsers[2], role: "owner" },
      { user: mockUsers[0], role: "editor" },
    ],
    status: "archived",
    progress: 100,
    taskCount: { total: 12, completed: 12 },
    createdAt: daysAgo(150),
    updatedAt: daysAgo(10),
  },
];

// --- Tasks (Kanban-ready) ---
export const mockTasks: Task[] = [
  {
    _id: "t1",
    title: "Design new onboarding screens",
    description: "Create high-fidelity mockups for 5‑step flow.",
    status: "in_progress",
    priority: "high",
    project: "p1",
    assignee: mockUsers[0],
    dueDate: daysAgo(-2), // in 2 days
    position: 1000,
    createdAt: daysAgo(10),
    updatedAt: daysAgo(1),
  },
  {
    _id: "t2",
    title: "Implement dark mode variables",
    description: "Add CSS custom properties and switch component.",
    status: "todo",
    priority: "medium",
    project: "p1",
    assignee: mockUsers[1],
    dueDate: daysAgo(-7),
    position: 2000,
    createdAt: daysAgo(8),
    updatedAt: daysAgo(3),
  },
  {
    _id: "t3",
    title: "Set up CI/CD pipeline",
    description: "GitHub Actions with lint, test, and deploy to Vercel.",
    status: "done",
    priority: "high",
    project: "p2",
    assignee: mockUsers[1],
    dueDate: daysAgo(5),
    position: 3000,
    createdAt: daysAgo(15),
    updatedAt: daysAgo(4),
  },
  {
    _id: "t4",
    title: "Write API documentation",
    description: "OpenAPI spec for all endpoints.",
    status: "todo",
    priority: "low",
    project: "p2",
    assignee: mockUsers[0],
    dueDate: daysAgo(-14),
    position: 4000,
    createdAt: daysAgo(3),
    updatedAt: daysAgo(2),
  },
];

// --- Team / Members ---
export const mockTeamMembers: TeamMember[] = [
  { user: mockUsers[0], role: "owner", joinedAt: daysAgo(60) },
  { user: mockUsers[1], role: "editor", joinedAt: daysAgo(45) },
  { user: mockUsers[2], role: "viewer", joinedAt: daysAgo(30) },
];

// --- Dashboard Stats ---
export const mockDashboardStats: DashboardStats = {
  totalProjects: 5,
  activeTasks: 12,
  completedThisWeek: 8,
  teamMembers: 4,
};

// --- Activity Feed ---
export const mockActivityFeed: ActivityFeedItem[] = [
  {
    id: "a1",
    user: mockUsers[0],
    action: "completed task",
    target: "Design new onboarding screens",
    timestamp: daysAgo(0.1),
  },
  {
    id: "a2",
    user: mockUsers[1],
    action: "commented on",
    target: "Mobile App v2",
    timestamp: daysAgo(0.5),
  },
  {
    id: "a3",
    user: mockUsers[2],
    action: "invited",
    target: "Alex Morgan to Internal Tools",
    timestamp: daysAgo(1),
  },
];

// --- Admin Analytics ---
export const mockAdminStats: AdminStats = {
  totalUsers: 128,
  activeProjects: 37,
  tasksCompleted: 1204,
  newSignupsThisMonth: 23,
  growthPercent: 12.5,
};

export const mockAdminUsers: AdminUser[] = [
  {
    _id: "u1",
    name: "Alex Morgan",
    email: "alex@saasify.io",
    role: "user",
    status: "active",
    projectsOwned: 2,
    tasksCompleted: 45,
    createdAt: daysAgo(90),
    isActive: true,
  },
  {
    _id: "u2",
    name: "Jamie Chen",
    email: "jamie@saasify.io",
    role: "user",
    status: "active",
    projectsOwned: 1,
    tasksCompleted: 22,
    createdAt: daysAgo(45),
    isActive: true,
  },
  {
    _id: "u3",
    name: "Sarah Park",
    email: "sarah@saasify.io",
    role: "admin",
    status: "active",
    projectsOwned: 3,
    tasksCompleted: 89,
    createdAt: daysAgo(120),
    isActive: true,
  },
  {
    _id: "u4",
    name: "Mike Li",
    email: "mike@saasify.io",
    role: "user",
    status: "suspended",
    projectsOwned: 0,
    tasksCompleted: 5,
    createdAt: daysAgo(200),
    isActive: false,
  },
];

export const mockAdminProjects: AdminProject[] = [
  {
    _id: "p1",
    name: "SaaS Redesign",
    owner: { name: "Alex Morgan", email: "alex@saasify.io" },
    status: "active",
    taskCount: 24,
    memberCount: 3,
    createdAt: daysAgo(60),
  },
  {
    _id: "p2",
    name: "Mobile App v2",
    owner: { name: "Jamie Chen", email: "jamie@saasify.io" },
    status: "active",
    taskCount: 31,
    memberCount: 1,
    createdAt: daysAgo(30),
  },
];

// Utility to simulate network delay
export const mockDelay = (ms = 400): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));
