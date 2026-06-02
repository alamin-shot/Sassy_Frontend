// frontend/src/features/user/hooks/use-user-settings.ts
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAppDispatch } from "@/store/hooks";
import { setCredentials } from "@/store/slices/auth.slice";
import * as userService from "../services/user.service";
import toast from "react-hot-toast";

export const useUpdateProfile = () => {
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: userService.updateProfile,
    onSuccess: (data) => {
      dispatch(setCredentials(data));
      queryClient.invalidateQueries({ queryKey: ["user"] });
      toast.success("Profile updated");
    },
    onError: (error: Error) => toast.error(error.message),
  });
};

export const useChangePassword = () => {
  return useMutation({
    mutationFn: ({
      oldPassword,
      newPassword,
    }: {
      oldPassword: string;
      newPassword: string;
    }) => userService.changePassword(oldPassword, newPassword),
    onSuccess: () => toast.success("Password changed"),
    onError: (error: Error) => toast.error(error.message),
  });
};
