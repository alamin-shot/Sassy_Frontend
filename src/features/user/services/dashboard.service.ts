// frontend/src/features/user/services/dashboard.service.ts
import api from "@/lib/axios";
import {
  mockDashboardStats,
  mockActivityFeed,
  mockTasks,
  mockDelay,
} from "@/lib/mock-data";
import type { DashboardStats, ActivityFeedItem } from "@/types";
import type { Task } from "@/types/task.types";

const USE_MOCKS = process.env.NEXT_PUBLIC_USE_MOCKS === "true";

const getStatsFromAPI = async (): Promise<DashboardStats> => {
  const { data } = await api.get<DashboardStats>("/users/dashboard/stats");
  return data;
};

const getActivityFromAPI = async (): Promise<ActivityFeedItem[]> => {
  const { data } = await api.get<ActivityFeedItem[]>(
    "/users/dashboard/activity",
  );
  return data;
};

const getRecentTasksFromAPI = async (): Promise<Task[]> => {
  const { data } = await api.get<Task[]>("/tasks?sort=-updatedAt&limit=5");
  return data;
};

export const getDashboardStats = async (): Promise<DashboardStats> => {
  if (USE_MOCKS) {
    await mockDelay(300);
    return mockDashboardStats;
  }
  try {
    return await getStatsFromAPI();
  } catch {
    await mockDelay(200);
    return mockDashboardStats;
  }
};

export const getActivityFeed = async (): Promise<ActivityFeedItem[]> => {
  if (USE_MOCKS) {
    await mockDelay(400);
    return mockActivityFeed;
  }
  try {
    return await getActivityFromAPI();
  } catch {
    await mockDelay(300);
    return mockActivityFeed;
  }
};

export const getRecentTasks = async (): Promise<Task[]> => {
  if (USE_MOCKS) {
    await mockDelay(400);
    return mockTasks.slice(0, 5);
  }
  try {
    return await getRecentTasksFromAPI();
  } catch {
    await mockDelay(300);
    return mockTasks.slice(0, 5);
  }
};
