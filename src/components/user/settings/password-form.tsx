// frontend/src/components/user/settings/password-form.tsx
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useChangePassword } from "@/features/user/hooks/use-user-settings";
import { Button } from "@/components/shared/ui/button";
import { Input } from "@/components/shared/ui/input";

const passwordSchema = z.object({
  oldPassword: z.string().min(1, "Current password is required"),
  newPassword: z.string().min(8, "Must be at least 8 characters"),
});

type PasswordFormData = z.infer<typeof passwordSchema>;

export default function PasswordForm() {
  const { mutate: change, isPending } = useChangePassword();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<PasswordFormData>({
    resolver: zodResolver(passwordSchema),
  });

  const onSubmit = (data: PasswordFormData) => {
    change(data, { onSuccess: () => reset() });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input
        label="Current password"
        type="password"
        {...register("oldPassword")}
        error={errors.oldPassword?.message}
      />
      <Input
        label="New password"
        type="password"
        {...register("newPassword")}
        error={errors.newPassword?.message}
      />
      <Button type="submit" disabled={isPending}>
        {isPending ? "Changing..." : "Change password"}
      </Button>
    </form>
  );
}
