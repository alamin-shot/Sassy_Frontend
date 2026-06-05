// frontend/src/features/user/services/projects.service.ts
import api from "@/lib/axios";
import { mockProjects, mockDelay } from "@/lib/mock-data";
import type { Project } from "@/types";

const USE_MOCKS = process.env.NEXT_PUBLIC_USE_MOCKS === "true";

export const fetchProjects = async (): Promise<Project[]> => {
  if (USE_MOCKS) {
    await mockDelay(400);
    return mockProjects;
  }
  try {
    const { data } = await api.get<Project[]>("/projects");
    return data;
  } catch {
    await mockDelay(300);
    return mockProjects;
  }
};

export const fetchProject = async (id: string): Promise<Project> => {
  if (USE_MOCKS) {
    await mockDelay(300);
    const project = mockProjects.find((p) => p._id === id);
    if (!project) throw new Error("Project not found");
    return project;
  }
  const { data } = await api.get<Project>(`/projects/${id}`);
  return data;
};

export const createProject = async (payload: {
  name: string;
  description?: string;
  coverImage?: string | null;
}): Promise<Project> => {
  const { data } = await api.post<Project>("/projects", payload);
  return data;
};

export const updateProject = async (
  id: string,
  payload: Partial<Project>,
): Promise<Project> => {
  const { data } = await api.patch<Project>(`/projects/${id}`, payload);
  return data;
};

export const deleteProject = async (id: string): Promise<void> => {
  await api.delete(`/projects/${id}`);
};

export const addMember = async (
  projectId: string,
  email: string,
  role: string,
): Promise<Project> => {
  const { data } = await api.post<Project>(`/projects/${projectId}/members`, {
    email,
    role,
  });
  return data;
};

export const removeMember = async (
  projectId: string,
  memberId: string,
): Promise<Project> => {
  const { data } = await api.delete<Project>(
    `/projects/${projectId}/members/${memberId}`,
  );
  return data;
};
