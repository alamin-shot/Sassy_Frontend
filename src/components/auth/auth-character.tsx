// frontend/src/components/auth/auth-character.tsx
"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";

const LottiePlayer = dynamic(() => import("./lottie-player"), {
  ssr: false,
  loading: () => (
    <div className="w-56 h-56 lg:w-64 lg:h-64 animate-pulse rounded-full bg-primary/5" />
  ),
}) as ComponentType;

interface AuthCharacterProps {
  variant: "login" | "register" | "forgot";
}

export default function AuthCharacter({ variant }: AuthCharacterProps) {
  const animationClass =
    variant === "login"
      ? "animate-bounce-slow"
      : variant === "register"
        ? "animate-bounce-slower"
        : "";

  return (
    <div
      className={`w-56 h-56 lg:w-64 lg:h-64 flex items-center justify-center ${animationClass}`}
    >
      <div className="w-full h-full max-w-[220px] max-h-[220px] lg:max-w-[250px] lg:max-h-[250px]">
        <LottiePlayer />
      </div>
    </div>
  );
}
