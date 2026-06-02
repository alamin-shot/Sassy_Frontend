// frontend/src/features/user/hooks/use-tasks.ts
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { projectKeys } from "@/lib/query-keys";
import * as taskService from "../services/tasks.service";
import toast from "react-hot-toast";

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
    mutationFn: (payload: Parameters<typeof taskService.createTask>[1]) =>
      taskService.createTask(projectId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: projectKeys.tasks(projectId) });
      toast.success("Task created");
    },
    onError: (error: Error) => toast.error(error.message),
  });
};

export const useUpdateTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      taskId,
      ...data
    }: { taskId: string } & Partial<
      Parameters<typeof taskService.updateTask>[1]
    >) => taskService.updateTask(taskId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] }); // broad invalidation, then refine with queryKey factory
      toast.success("Task updated");
    },
    onError: (error: Error) => toast.error(error.message),
  });
};

export const useDeleteTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: taskService.deleteTask,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      toast.success("Task deleted");
    },
    onError: (error: Error) => toast.error(error.message),
  });
};
