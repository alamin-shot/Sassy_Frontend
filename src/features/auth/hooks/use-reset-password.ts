import { useMutation } from "@tanstack/react-query";
import { resetPassword } from "../services/auth.service";
import toast from "react-hot-toast";

export const useResetPassword = () => {
  return useMutation({
    mutationFn: ({ token, password }: { token: string; password: string }) =>
      resetPassword(token, password),
    onSuccess: (data) => {
      toast.success(data.message || "Password reset successful");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Reset failed");
    },
  });
};
