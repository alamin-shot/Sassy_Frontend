import { useMutation } from "@tanstack/react-query";
import { forgotPassword } from "../services/auth.service";
import toast from "react-hot-toast";

export const useForgotPassword = () => {
  return useMutation({
    mutationFn: (email: string) => forgotPassword(email),
    onSuccess: (data) => {
      toast.success(data.message || "Password reset email sent");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Request failed");
    },
  });
};
