// frontend/src/components/auth/lottie-player.tsx
"use client";

import { useEffect, useRef } from "react";
import lottie from "lottie-web";

export default function LottiePlayer() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    let animation: ReturnType<typeof lottie.loadAnimation> | null = null;
    let cancelled = false;

    const loadAnimation = async () => {
      try {
        const response = await fetch("/animation/coffee-character.json");
        if (!response.ok) return;

        const animationData = await response.json();
        if (cancelled || !containerRef.current) return;

        // Remove SVGator watermark layer (the rotating star shape)
        // It's the first layer with "ln" containing "coffeecharacter-s-g9"
        if (animationData.layers && Array.isArray(animationData.layers)) {
          animationData.layers = animationData.layers.filter(
            (layer: { ln?: string; nm?: string }) => {
              const name = layer.ln || layer.nm || "";
              // Filter out the watermark layers
              return (
                !name.includes("coffeecharacter-s-g9") &&
                !name.includes("coffeecharacter-s-g10") &&
                !name.includes("coffeecharacter-s-path70") &&
                !name.includes("coffeecharacter-s-path72") &&
                !name.includes("coffeecharacter-s-path73") &&
                !name.includes("coffeecharacter-s-path74")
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
        console.error("Failed to load Lottie animation", error);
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
