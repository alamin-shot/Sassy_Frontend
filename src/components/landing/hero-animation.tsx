// frontend/src/components/landing/hero-animation.tsx
"use client";

import dynamic from "next/dynamic";

const HeroLottie = dynamic(() => import("./hero-lottie"), {
  ssr: false,
  loading: () => (
    <div className="w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] lg:w-[420px] lg:h-[420px] animate-pulse rounded-full bg-primary/5" />
  ),
});

export default function HeroAnimation() {
  return (
    <div className="relative w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] lg:w-[420px] lg:h-[420px] flex items-center justify-center">
      <HeroLottie />
    </div>
  );
}
