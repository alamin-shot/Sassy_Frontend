import { useMutation, useQueryClient } from "@tanstack/react-query";
import { removeMember } from "@/features/user/services/projects.service";
import { projectKeys } from "@/lib/query-keys";
import toast from "react-hot-toast";

export function useRemoveMember() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      projectId,
      memberId,
    }: {
      projectId: string;
      memberId: string;
    }) => removeMember(projectId, memberId),
    onSuccess: (_, { projectId }) => {
      queryClient.invalidateQueries({
        queryKey: projectKeys.detail(projectId),
      });
      toast.success("Member removed successfully");
    },
    onError: (error: Error) => toast.error(error.message),
  });
}
