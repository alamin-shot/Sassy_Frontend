// frontend/src/components/landing/hero-lottie.tsx
"use client";

import { useEffect, useRef } from "react";
import lottie from "lottie-web";

export default function HeroLottie() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    let animation: ReturnType<typeof lottie.loadAnimation> | null = null;
    let cancelled = false;

    const loadAnimation = async () => {
      try {
        const response = await fetch("/animation/CoffeeCup_Hi.json");
        if (!response.ok) return;

        const animationData = await response.json();
        if (cancelled || !containerRef.current) return;

        // Remove watermark layers
        if (animationData.layers && Array.isArray(animationData.layers)) {
          animationData.layers = animationData.layers.filter(
            (layer: { ln?: string; nm?: string }) => {
              const name = layer.ln || layer.nm || "";
              return (
                !name.includes("-s-g9") &&
                !name.includes("-s-g10") &&
                !name.includes("-s-path70") &&
                !name.includes("-s-path72") &&
                !name.includes("-s-path73") &&
                !name.includes("-s-path74")
              );
            },
          );
        }

        animation = lottie.loadAnimation({
          container: containerRef.current,
          animationData,
          loop: true,
          autoplay: true,
          renderer: "svg",
          rendererSettings: {
            preserveAspectRatio: "xMidYMid meet",
            progressiveLoad: true,
          },
        });
      } catch (error) {
        console.error("Failed to load hero animation", error);
      }
    };

    loadAnimation();

    return () => {
      cancelled = true;
      animation?.destroy();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-full [&>svg]:!bg-transparent"
      aria-hidden="true"
    />
  );
}
