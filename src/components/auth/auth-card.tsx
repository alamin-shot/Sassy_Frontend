// frontend/src/components/auth/auth-card-wrapper.tsx
"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { Suspense } from "react";
import AuthBackground from "./auth-background";
import AuthDecorations from "./auth-decorations";

const AuthCharacter = dynamic(() => import("./auth-character"), {
  ssr: false,
  loading: () => (
    <div className="hidden lg:flex w-72 h-72 items-center justify-center">
      <div className="w-48 h-48 animate-pulse rounded-full bg-primary/5" />
    </div>
  ),
});

interface AuthCardWrapperProps {
  title: string;
  description?: string;
  children: React.ReactNode;
  variant: "login" | "register" | "forgot";
}

export default function AuthCardWrapper({
  title,
  description,
  children,
  variant,
}: AuthCardWrapperProps) {
  const isLogin = variant === "login";

  return (
    <div className="relative flex min-h-screen items-center justify-center px-4 overflow-hidden">
      <AuthBackground />
      <AuthDecorations />

      <div
        className={`flex w-full max-w-6xl items-center justify-center gap-6 lg:gap-12 ${
          isLogin
            ? "flex-col-reverse lg:flex-row"
            : "flex-col lg:flex-row-reverse"
        }`}
      >
        {/* Character — centered above form on mobile, side on desktop */}
        <Suspense fallback={<div className="w-72 h-72 hidden lg:block" />}>
          <div className="flex-shrink-0 flex items-center justify-center w-full lg:w-auto">
            <AuthCharacter variant={variant} />
          </div>
        </Suspense>

        {/* Form card */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            duration: 0.5,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
          className="w-full max-w-md flex-shrink-0"
        >
          <div className="relative rounded-2xl border bg-card/80 backdrop-blur-xl p-8 shadow-2xl ring-1 ring-foreground/5">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 via-transparent to-violet-500/5 pointer-events-none" />

            <div className="relative">
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="mb-6 text-center"
              >
                <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
                {description && (
                  <p className="mt-2 text-sm text-muted-foreground">
                    {description}
                  </p>
                )}
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                  className="mx-auto mt-3 h-0.5 w-12 rounded-full bg-primary/40"
                />
              </motion.div>

              {children}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
