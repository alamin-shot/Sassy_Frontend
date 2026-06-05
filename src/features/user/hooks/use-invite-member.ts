import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addMember } from "@/features/user/services/projects.service";
import { projectKeys } from "@/lib/query-keys";
import toast from "react-hot-toast";

export function useInviteMember() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      projectId,
      email,
      role,
    }: {
      projectId: string;
      email: string;
      role: string;
    }) => addMember(projectId, email, role),
    onSuccess: (_, { projectId }) => {
      queryClient.invalidateQueries({
        queryKey: projectKeys.detail(projectId),
      });
      toast.success("Member invited successfully");
    },
    onError: (error: Error) => toast.error(error.message),
  });
}
