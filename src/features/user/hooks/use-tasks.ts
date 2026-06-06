// frontend/src/features/user/hooks/use-tasks.ts
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { projectKeys } from "@/lib/query-keys";
import * as taskService from "../services/tasks.service";
import toast from "react-hot-toast";
import type { Task } from "@/types";

export const useProjectTasks = (projectId: string) => {
  return useQuery({
    queryKey: projectKeys.tasks(projectId),
    queryFn: () => taskService.fetchProjectTasks(projectId),
    enabled: !!projectId,
    staleTime: 10_000,
  });
};

export const useCreateTask = (projectId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: Record<string, unknown>) =>
      taskService.createTask(projectId, payload as Partial<Task>),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: projectKeys.tasks(projectId) });
      toast.success("Task created");
    },
    onError: (error: Error) => toast.error(error.message),
  });
};

export const useUpdateTask = (projectId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      taskId,
      ...data
    }: {
      taskId: string;
      status?: string;
      position?: number;
      title?: string;
      description?: string;
      priority?: string;
      assignee?: string | null;
      dueDate?: string | null;
    }) => taskService.updateTask(projectId, taskId, data as Partial<Task>),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: projectKeys.tasks(projectId) });
      toast.success("Task updated");
    },
    onError: (error: Error) => toast.error(error.message),
  });
};

export const useDeleteTask = (projectId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (taskId: string) => taskService.deleteTask(projectId, taskId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: projectKeys.tasks(projectId) });
      toast.success("Task deleted");
    },
    onError: (error: Error) => toast.error(error.message),
  });
};
