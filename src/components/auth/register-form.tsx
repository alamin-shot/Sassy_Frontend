"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { registerSchema, RegisterFormData } from "@/validations/auth.schemas";
import { useRegister } from "@/features/auth/hooks/use-register";
import { Button } from "@/components/shared/ui/button";
import { Input } from "@/components/shared/ui/input";
import Link from "next/link";
import { User, Mail, Lock, Loader2, ArrowRight } from "lucide-react";

export default function RegisterForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });
  const { mutate: signUp, isPending } = useRegister();

  const onSubmit = (data: RegisterFormData) => {
    signUp(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <motion.div
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.05 }}
      >
        <div className="relative">
          <User className="absolute left-3 top-8.5 h-4 w-4 text-muted-foreground/60 pointer-events-none" />
          <Input
            label="Full name"
            {...register("name")}
            error={errors.name?.message}
            placeholder="Alex Morgan"
            className="pl-10"
          />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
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
          />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.15 }}
      >
        <div className="relative">
          <Lock className="absolute left-3 top-8.5 h-4 w-4 text-muted-foreground/60 pointer-events-none" />
          <Input
            label="Password"
            type="password"
            {...register("password")}
            error={errors.password?.message}
            placeholder="Min. 8 characters"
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
            className={`flex items-center gap-2 transition-opacity ${isPending ? "opacity-0" : "opacity-100"}`}
          >
            Create account
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
          {isPending && (
            <span className="absolute inset-0 flex items-center justify-center">
              <Loader2 className="h-5 w-5 animate-spin" />
              <span className="ml-2">Creating...</span>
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
        Already have an account?{" "}
        <Link
          href="/login"
          className="hover:text-primary transition-colors font-medium"
        >
          Sign in
        </Link>
      </motion.p>
    </form>
  );
}
