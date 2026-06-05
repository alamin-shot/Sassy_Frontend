import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteProject } from "@/features/user/services/projects.service";
import { projectKeys } from "@/lib/query-keys";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

export function useDeleteProject() {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteProject(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: projectKeys.lists() });
      toast.success("Project deleted successfully");
      router.push("/projects");
    },
    onError: (error: Error) => toast.error(error.message),
  });
}
