"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useAppDispatch } from "@/store/hooks";
import { clearCredentials } from "@/store/slices/auth.slice";
import { logout } from "../services/auth.service";
import toast from "react-hot-toast";

export const useLogout = () => {
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: logout,
    onSuccess: () => {
      dispatch(clearCredentials());
      queryClient.clear();
      toast.success("Logged out");
      router.push("/login");
    },
    onError: () => {
      dispatch(clearCredentials());
      queryClient.clear();
      router.push("/login");
    },
  });
};
