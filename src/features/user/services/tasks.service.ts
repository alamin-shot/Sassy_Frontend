// frontend/src/features/user/services/tasks.service.ts
import api from "@/lib/axios";
import { mockTasks, mockDelay } from "@/lib/mock-data";
import type { Task } from "@/types";

const USE_MOCKS = process.env.NEXT_PUBLIC_USE_MOCKS === "true";

export const fetchProjectTasks = async (projectId: string): Promise<Task[]> => {
  if (USE_MOCKS) {
    await mockDelay(400);
    return mockTasks.filter((t) => t.project === projectId);
  }
  try {
    const { data } = await api.get<Task[]>(`/projects/${projectId}/tasks`);
    return data;
  } catch {
    await mockDelay(300);
    return mockTasks.filter((t) => t.project === projectId);
  }
};

export const createTask = async (
  projectId: string,
  payload: Partial<Task>,
): Promise<Task> => {
  const { data } = await api.post<Task>(
    `/projects/${projectId}/tasks`,
    payload,
  );
  return data;
};

export const updateTask = async (
  projectId: string,
  taskId: string,
  payload: Partial<Task>,
): Promise<Task> => {
  const { data } = await api.patch<Task>(
    `/projects/${projectId}/tasks/${taskId}`,
    payload,
  );
  return data;
};

export const deleteTask = async (
  projectId: string,
  taskId: string,
): Promise<void> => {
  await api.delete(`/projects/${projectId}/tasks/${taskId}`);
};

export const reorderTask = async (payload: {
  taskId: string;
  newStatus: string;
  newPosition: number;
}): Promise<Task> => {
  const { data } = await api.patch<Task>("/tasks/reorder", payload);
  return data;
};
