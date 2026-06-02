import api from "@/lib/axios";
import type { UserProfile } from "@/types";

export const updateProfile = async (data: {
  name?: string;
  avatar?: string;
}): Promise<UserProfile> => {
  const { data: updated } = await api.patch<UserProfile>("/users/me", data);
  return updated;
};

export const changePassword = async (
  oldPassword: string,
  newPassword: string,
): Promise<void> => {
  await api.patch("/users/me/password", { oldPassword, newPassword });
};
