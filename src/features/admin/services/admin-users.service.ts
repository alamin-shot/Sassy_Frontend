// frontend/src/features/admin/services/admin-users.service.ts
import api from "@/lib/axios";
import { mockAdminUsers, mockDelay } from "@/lib/mock-data";
import type { AdminUser } from "@/types";

const USE_MOCKS = process.env.NEXT_PUBLIC_USE_MOCKS === "true";

export const fetchAdminUsers = async (): Promise<AdminUser[]> => {
  if (USE_MOCKS) {
    await mockDelay(400);
    return mockAdminUsers;
  }
  try {
    const { data } = await api.get<AdminUser[]>("/admin/users");
    return data;
  } catch {
    await mockDelay(300);
    return mockAdminUsers;
  }
};

export const updateUserStatus = async (
  userId: string,
  updates: { isActive?: boolean; role?: string },
) => {
  await api.patch(`/admin/users/${userId}`, updates);
};
