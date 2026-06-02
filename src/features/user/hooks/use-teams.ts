// frontend/src/features/user/hooks/use-teams.ts
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { teamKeys } from "@/lib/query-keys";
import * as teamService from "../services/teams.service";
import toast from "react-hot-toast";

export const useTeamMembers = () => {
  return useQuery({
    queryKey: teamKeys.lists(),
    queryFn: teamService.fetchTeamMembers,
    staleTime: 30_000,
  });
};

export const useInviteMember = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ email, role }: { email: string; role: string }) =>
      teamService.inviteMember(email, role),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: teamKeys.lists() });
      toast.success("Invitation sent");
    },
    onError: (error: Error) => toast.error(error.message),
  });
};

export const useRemoveMember = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: teamService.removeMember,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: teamKeys.lists() });
      toast.success("Member removed");
    },
    onError: (error: Error) => toast.error(error.message),
  });
};
