// frontend/src/features/admin/hooks/use-admin-users.ts
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  fetchAdminUsers,
  updateUserStatus,
} from "../services/admin-users.service";
import { adminKeys } from "@/lib/query-keys";
import toast from "react-hot-toast";

export const useAdminUsers = () => {
  return useQuery({
    queryKey: adminKeys.users(),
    queryFn: fetchAdminUsers,
  });
};

export const useUpdateUserStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      userId,
      updates,
    }: {
      userId: string;
      updates: { isActive?: boolean; role?: string };
    }) => updateUserStatus(userId, updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: adminKeys.users() });
      toast.success("User updated");
    },
    onError: (error: Error) => toast.error(error.message),
  });
};
