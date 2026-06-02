// frontend/src/features/admin/services/admin-stats.service.ts
import api from "@/lib/axios";
import { mockAdminStats, mockDelay } from "@/lib/mock-data";
import type { AdminStats } from "@/types";

const USE_MOCKS = process.env.NEXT_PUBLIC_USE_MOCKS === "true";

export const fetchAdminStats = async (): Promise<AdminStats> => {
  if (USE_MOCKS) {
    await mockDelay(400);
    return mockAdminStats;
  }
  try {
    const { data } = await api.get<AdminStats>("/admin/stats");
    return data;
  } catch {
    await mockDelay(300);
    return mockAdminStats;
  }
};
