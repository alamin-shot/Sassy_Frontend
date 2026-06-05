"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import {
  forgotPasswordSchema,
  ForgotPasswordFormData,
} from "@/validations/auth.schemas";
import { useForgotPassword } from "@/features/auth/hooks/use-forgot-password";
import { Button } from "@/components/shared/ui/button";
import { Input } from "@/components/shared/ui/input";
import Link from "next/link";
import { Mail, Loader2, ArrowRight, Send } from "lucide-react";
import { useState } from "react";

export default function ForgotPasswordForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
  });
  const { mutate: sendReset, isPending } = useForgotPassword();

  const onSubmit = (data: ForgotPasswordFormData) => {
    sendReset(data.email, {
      onSuccess: () => setIsSubmitted(true),
    });
  };

  if (isSubmitted) {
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
          <Send className="h-8 w-8 text-green-500" />
        </motion.div>
        <h3 className="text-xl font-semibold">Check your email</h3>
        <p className="text-muted-foreground text-sm">
          We`ve sent a password reset link to your email address.
        </p>
        <Link
          href="/login"
          className="text-sm text-primary hover:underline block mt-4"
        >
          Back to login
        </Link>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div className="relative">
          <Mail className="absolute left-3 top-8.5 h-4 w-4 text-muted-foreground/60" />
          <Input
            label="Email address"
            type="email"
            {...register("email")}
            error={errors.email?.message}
            placeholder="you@example.com"
            className="pl-10"
          />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Button
          type="submit"
          className="w-full group relative overflow-hidden"
          disabled={isPending}
          size="lg"
        >
          <span
            className={`flex items-center justify-center gap-2 transition-opacity ${isPending ? "opacity-0" : "opacity-100"}`}
          >
            Send reset link
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
          {isPending && (
            <span className="absolute inset-0 flex items-center justify-center gap-2">
              <Loader2 className="h-5 w-5 animate-spin" />
              Sending...
            </span>
          )}
        </Button>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-center text-sm text-muted-foreground"
      >
        Remember your password?{" "}
        <Link
          href="/login"
          className="text-primary hover:underline font-medium"
        >
          Back to login
        </Link>
      </motion.p>
    </form>
  );
}
