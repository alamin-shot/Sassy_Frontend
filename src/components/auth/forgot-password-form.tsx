// frontend/src/components/auth/forgot-password-form.tsx
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  forgotPasswordSchema,
  ForgotPasswordFormData,
} from "@/validations/auth.schemas";
import { useForgotPassword } from "@/features/auth/hooks/use-forgot-password";
import { Button } from "@/components/shared/ui/button";
import { Input } from "@/components/shared/ui/input";
import Link from "next/link";

export default function ForgotPasswordForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
  });
  const { mutate: sendReset, isPending } = useForgotPassword();

  const onSubmit = (data: ForgotPasswordFormData) => {
    sendReset(data.email);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <Input
        label="Email"
        type="email"
        {...register("email")}
        error={errors.email?.message}
        placeholder="you@example.com"
      />
      <Button type="submit" className="w-full" disabled={isPending}>
        {isPending ? "Sending..." : "Send reset link"}
      </Button>
      <p className="text-center text-sm text-muted-foreground">
        <Link href="/login" className="hover:underline">
          Back to login
        </Link>
      </p>
    </form>
  );
}
