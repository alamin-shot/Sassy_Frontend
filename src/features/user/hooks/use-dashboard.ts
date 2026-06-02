// frontend/src/features/user/hooks/use-dashboard.ts
import { useQueries } from "@tanstack/react-query";
import {
  getDashboardStats,
  getActivityFeed,
  getRecentTasks,
} from "../services/dashboard.service";
import { userKeys } from "@/lib/query-keys";

export const useDashboard = () => {
  const [statsQuery, activityQuery, recentTasksQuery] = useQueries({
    queries: [
      {
        queryKey: [...userKeys.all, "stats"],
        queryFn: getDashboardStats,
        staleTime: 30_000,
      },
      {
        queryKey: [...userKeys.all, "activity"],
        queryFn: getActivityFeed,
        staleTime: 60_000,
      },
      {
        queryKey: [...userKeys.all, "recent-tasks"],
        queryFn: getRecentTasks,
        staleTime: 30_000,
      },
    ],
  });

  return {
    stats: statsQuery.data,
    activity: activityQuery.data,
    recentTasks: recentTasksQuery.data,
    isLoading:
      statsQuery.isLoading ||
      activityQuery.isLoading ||
      recentTasksQuery.isLoading,
    isError:
      statsQuery.isError || activityQuery.isError || recentTasksQuery.isError,
  };
};
