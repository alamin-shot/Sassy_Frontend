// frontend/src/features/admin/services/admin-projects.service.ts
import api from "@/lib/axios";
import { mockAdminProjects, mockDelay } from "@/lib/mock-data";
import type { AdminProject } from "@/types";

const USE_MOCKS = process.env.NEXT_PUBLIC_USE_MOCKS === "true";

export const fetchAdminProjects = async (): Promise<AdminProject[]> => {
  if (USE_MOCKS) {
    await mockDelay(400);
    return mockAdminProjects;
  }
  try {
    const { data } = await api.get<AdminProject[]>("/admin/projects");
    return data;
  } catch {
    await mockDelay(300);
    return mockAdminProjects;
  }
};
