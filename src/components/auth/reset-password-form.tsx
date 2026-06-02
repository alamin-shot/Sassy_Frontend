// frontend/src/components/auth/reset-password-form.tsx
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  resetPasswordSchema,
  ResetPasswordFormData,
} from "@/validations/auth.schemas";
import { useResetPassword } from "@/features/auth/hooks/use-reset-password";
import { Button } from "@/components/shared/ui/button";
import { Input } from "@/components/shared/ui/input";
import { useParams } from "next/navigation";

export default function ResetPasswordForm() {
  const { token } = useParams<{ token: string }>();
  const { mutate: resetPassword, isPending } = useResetPassword();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { token },
  });

  const onSubmit = (data: ResetPasswordFormData) => resetPassword(data);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <input type="hidden" {...register("token")} />
      <Input
        label="New password"
        type="password"
        {...register("password")}
        error={errors.password?.message}
        placeholder="At least 8 characters"
      />
      <Button type="submit" className="w-full" disabled={isPending}>
        {isPending ? "Resetting..." : "Reset password"}
      </Button>
    </form>
  );
}
