import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateProject } from "@/features/user/services/projects.service";
import { projectKeys } from "@/lib/query-keys";
import toast from "react-hot-toast";

export function useUpdateProject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: { name?: string; description?: string };
    }) => updateProject(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: projectKeys.detail(id) });
      queryClient.invalidateQueries({ queryKey: projectKeys.lists() });
      toast.success("Project updated successfully");
    },
    onError: (error: Error) => toast.error(error.message),
  });
}
