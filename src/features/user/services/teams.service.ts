// frontend/src/features/user/services/teams.service.ts
import api from "@/lib/axios";
import { mockTeamMembers, mockDelay } from "@/lib/mock-data";
import type { TeamMember } from "@/types";

const USE_MOCKS = process.env.NEXT_PUBLIC_USE_MOCKS === "true";

export const fetchTeamMembers = async (): Promise<TeamMember[]> => {
  if (USE_MOCKS) {
    await mockDelay(400);
    return mockTeamMembers;
  }
  try {
    const { data } = await api.get<TeamMember[]>("/teams");
    return data;
  } catch {
    await mockDelay(300);
    return mockTeamMembers;
  }
};

export const inviteMember = async (
  email: string,
  role: string,
): Promise<void> => {
  await api.post("/teams/invite", { email, role });
};

export const removeMember = async (memberId: string): Promise<void> => {
  await api.delete(`/teams/members/${memberId}`);
};
