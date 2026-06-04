// frontend/src/components/landing/cta-animation.tsx
"use client";

import { motion, useInView } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useRef } from "react";

export default function CtaAnimation() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="relative inline-block mb-8"
    >
      {/* Outer ring — thick, color-shifting */}
      <div
        className="absolute -inset-12 rounded-full border-2 border-transparent animate-[spin_14s_linear_infinite]"
        style={{
          background:
            "conic-gradient(from 0deg, #3b82f6, #8b5cf6, #06b6d4, #10b981, #f59e0b, #ef4444, #3b82f6)",
          mask: "radial-gradient(farthest-side, transparent calc(100% - 3px), #000 calc(100% - 2px))",
          WebkitMask:
            "radial-gradient(farthest-side, transparent calc(100% - 3px), #000 calc(100% - 2px))",
        }}
      />

      {/* Middle ring — reverse, thinner, dashed */}
      <div
        className="absolute -inset-8 rounded-full border border-dashed animate-[spin_20s_linear_infinite_reverse]"
        style={{ borderColor: "rgba(139,92,246,0.4)" }}
      />

      {/* Inner ring — fast, dotted, cyan */}
      <div className="absolute -inset-4 rounded-full border-2 border-dotted border-cyan-400/30 animate-[spin_8s_linear_infinite]" />

      {/* Floating particles trapped in orbit */}
      <div className="absolute -inset-16 animate-[spin_10s_linear_infinite]">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_#3b82f6] animate-pulse" />
      </div>
      <div className="absolute -inset-16 animate-[spin_16s_linear_infinite_reverse]">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-1.5 h-1.5 rounded-full bg-violet-400 shadow-[0_0_6px_#8b5cf6] animate-pulse" />
      </div>
      <div className="absolute -inset-14 animate-[spin_12s_linear_infinite]">
        <div className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-cyan-400 shadow-[0_0_4px_#06b6d4]" />
      </div>

      {/* Ambient glow behind icon */}
      <div className="absolute inset-0 rounded-2xl bg-primary/20 blur-xl animate-pulse-slow" />

      {/* Core icon */}
      <div className="relative bg-gradient-to-br from-primary via-violet-500 to-cyan-500 rounded-2xl p-8 shadow-2xl shadow-primary/30 animate-[gradient-shift_4s_ease-in-out_infinite] bg-[length:200%_200%]">
        <Sparkles className="h-10 w-10 text-white" />
      </div>
    </motion.div>
  );
}
