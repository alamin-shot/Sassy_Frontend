"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { loginSchema, LoginFormData } from "@/validations/auth.schemas";
import { useLogin } from "@/features/auth/hooks/use-login";
import { Button } from "@/components/shared/ui/button";
import { Input } from "@/components/shared/ui/input";
import Link from "next/link";
import { Mail, Lock, Loader2, ArrowRight } from "lucide-react";
import { useState } from "react";

export default function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });
  const { mutate: login, isPending } = useLogin();
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const onSubmit = (data: LoginFormData) => {
    login(data);
  };

  const inputVariants = {
    focus: { scale: 1.01, transition: { duration: 0.2 } },
    blur: { scale: 1, transition: { duration: 0.2 } },
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <motion.div
        animate={focusedField === "email" ? "focus" : "blur"}
        variants={inputVariants}
      >
        <div className="relative">
          <Mail className="absolute left-3 top-8.5 h-4 w-4 text-muted-foreground/60 pointer-events-none" />
          <Input
            label="Email"
            type="email"
            {...register("email")}
            error={errors.email?.message}
            placeholder="you@example.com"
            className="pl-10"
            onFocus={() => setFocusedField("email")}
            onBlur={() => setFocusedField(null)}
          />
        </div>
      </motion.div>

      <motion.div
        animate={focusedField === "password" ? "focus" : "blur"}
        variants={inputVariants}
      >
        <div className="relative">
          <Lock className="absolute left-3 top-8.5 h-4 w-4 text-muted-foreground/60 pointer-events-none" />
          <Input
            label="Password"
            type="password"
            {...register("password")}
            error={errors.password?.message}
            placeholder="••••••••"
            className="pl-10"
            onFocus={() => setFocusedField("password")}
            onBlur={() => setFocusedField(null)}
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
            className={`flex items-center gap-2 transition-opacity ${isPending ? "opacity-0" : "opacity-100"}`}
          >
            Sign in
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
          {isPending && (
            <span className="absolute inset-0 flex items-center justify-center">
              <Loader2 className="h-5 w-5 animate-spin" />
              <span className="ml-2">Signing in...</span>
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
        <Link
          href="/forgot-password"
          className="hover:text-primary transition-colors"
        >
          Forgot password?
        </Link>
        {" · "}
        <Link
          href="/register"
          className="hover:text-primary transition-colors font-medium"
        >
          Create account
        </Link>
      </motion.p>
    </form>
  );
}
