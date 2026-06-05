"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { loginSchema, LoginFormData } from "@/validations/auth.schemas";
import { useLogin } from "@/features/auth/hooks/use-login";
import { Button } from "@/components/shared/ui/button";
import { Input } from "@/components/shared/ui/input";
import Link from "next/link";
import {
  Mail,
  Lock,
  Loader2,
  ArrowRight,
  Eye,
  EyeOff,
  Sparkles,
  Shield,
} from "lucide-react";
import { useState } from "react";

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });
  const { mutate: login, isPending } = useLogin();

  const onSubmit = (data: LoginFormData) => login(data);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Email Field */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="relative group"
      >
        <div
          className={`relative transition-all duration-300 ${focusedField === "email" ? "scale-[1.02]" : "scale-100"}`}
        >
          <Mail
            className={`absolute left-4 top-12.5 -translate-y-1/2 h-5 w-5 transition-colors duration-300 ${
              focusedField === "email"
                ? "text-primary"
                : "text-muted-foreground/40 group-hover:text-muted-foreground/60"
            }`}
          />
          <Input
            label="Email address"
            type="email"
            {...register("email")}
            error={errors.email?.message}
            placeholder="you@company.com"
            className="pl-12 py-6 text-base bg-background/50 border-2 focus:border-primary/50 transition-all"
            onFocus={() => setFocusedField("email")}
            onBlur={() => setFocusedField(null)}
          />
        </div>
      </motion.div>

      {/* Password Field */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="relative group"
      >
        <div
          className={`relative transition-all duration-300 ${focusedField === "password" ? "scale-[1.02]" : "scale-100"}`}
        >
          <Lock
            className={`absolute left-4 top-12.5 -translate-y-1/2 h-5 w-5 transition-colors duration-300 ${
              focusedField === "password"
                ? "text-primary"
                : "text-muted-foreground/40 group-hover:text-muted-foreground/60"
            }`}
          />
          <Input
            label="Password"
            type={showPassword ? "text" : "password"}
            {...register("password")}
            error={errors.password?.message}
            placeholder="Enter your password"
            className="pl-12 pr-12 py-6 text-base bg-background/50 border-2 focus:border-primary/50 transition-all"
            onFocus={() => setFocusedField("password")}
            onBlur={() => setFocusedField(null)}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-12.5 -translate-y-1/2 text-muted-foreground/40 hover:text-foreground transition-colors"
          >
            {showPassword ? (
              <EyeOff className="h-5 w-5" />
            ) : (
              <Eye className="h-5 w-5" />
            )}
          </button>
        </div>
      </motion.div>

      {/* Forgot Password */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.25 }}
        className="flex items-center justify-between pt-2"
      >
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-primary/5 flex items-center justify-center">
            <Shield className="h-3.5 w-3.5 text-primary/60" />
          </div>
          <span className="text-xs text-muted-foreground">Secure login</span>
        </div>
        <Link
          href="/forgot-password"
          className="group relative text-sm font-medium text-primary hover:text-primary/80 transition-all"
        >
          <span className="relative z-10">Forgot password?</span>
          <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-primary group-hover:w-full transition-all duration-300" />
        </Link>
      </motion.div>

      {/* Submit Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="pt-4"
      >
        <Button
          type="submit"
          className="w-full relative overflow-hidden group"
          disabled={isPending}
          size="lg"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-primary bg-[length:200%_100%] animate-shimmer" />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
          <span className="relative z-10 flex items-center justify-center gap-3 font-semibold">
            {isPending ? (
              <>
                <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Signing in...</span>
              </>
            ) : (
              <>
                <Sparkles className="h-5 w-5 animate-pulse group-hover:rotate-12 transition-transform" />
                <span>Continue to Dashboard</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-2 transition-transform duration-300" />
              </>
            )}
          </span>
        </Button>
      </motion.div>

      {/* Sign Up Link */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="text-center pt-6"
      >
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-border" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-background px-4 text-muted-foreground">
              New here?
            </span>
          </div>
        </div>

        <Link
          href="/register"
          className="mt-4 inline-flex items-center justify-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-all group"
        >
          Create an account
          <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </motion.div>
    </form>
  );
}
