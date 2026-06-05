"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import {
  resetPasswordSchema,
  ResetPasswordFormData,
} from "@/validations/auth.schemas";
import { useResetPassword } from "@/features/auth/hooks/use-reset-password";
import { Button } from "@/components/shared/ui/button";
import { Input } from "@/components/shared/ui/input";
import { useParams, useRouter } from "next/navigation";
import { Lock, Eye, EyeOff, Loader2, CheckCircle } from "lucide-react";
import { useState } from "react";

export default function ResetPasswordForm() {
  const { token } = useParams<{ token: string }>();
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { mutate: resetPassword, isPending } = useResetPassword();

  const {
    register,
    handleSubmit, // ← MAKE SURE THIS IS HERE
    watch,
    formState: { errors },
  } = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { token },
  });

  const password = watch("password");

  const onSubmit = (data: ResetPasswordFormData) => {
    resetPassword(data, {
      onSuccess: () => {
        setIsSuccess(true);
        setTimeout(() => router.push("/login"), 2000);
      },
    });
  };

  if (isSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center space-y-4"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", delay: 0.2 }}
          className="mx-auto w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center"
        >
          <CheckCircle className="h-8 w-8 text-green-500" />
        </motion.div>
        <h3 className="text-xl font-semibold">Password reset successful!</h3>
        <p className="text-muted-foreground text-sm">
          Redirecting you to login...
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <input type="hidden" {...register("token")} />

      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div className="relative">
          <Lock className="absolute left-3 top-8.5 h-4 w-4 text-muted-foreground/60" />
          <Input
            label="New password"
            type={showPassword ? "text" : "password"}
            {...register("password")}
            error={errors.password?.message}
            placeholder="Enter new password"
            className="pl-10 pr-10"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-8.5 text-muted-foreground/60 hover:text-foreground transition-colors"
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4" />
            ) : (
              <Eye className="h-4 w-4" />
            )}
          </button>
        </div>
      </motion.div>

      {password && password.length > 0 && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="space-y-1"
        >
          {[
            { text: "At least 8 characters", check: password.length >= 8 },
            {
              text: "Contains uppercase & lowercase",
              check: /[A-Z]/.test(password) && /[a-z]/.test(password),
            },
            {
              text: "Contains number or special char",
              check: /[\d!@#$%^&*]/.test(password),
            },
          ].map((req, i) => (
            <div key={i} className="flex items-center gap-2 text-xs">
              <div
                className={`w-1.5 h-1.5 rounded-full ${req.check ? "bg-green-500" : "bg-muted-foreground/30"}`}
              />
              <span
                className={
                  req.check
                    ? "text-green-600 dark:text-green-400"
                    : "text-muted-foreground"
                }
              >
                {req.text}
              </span>
            </div>
          ))}
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Button type="submit" className="w-full" disabled={isPending} size="lg">
          {isPending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin mr-2" />
              Resetting...
            </>
          ) : (
            "Reset password"
          )}
        </Button>
      </motion.div>
    </form>
  );
}
