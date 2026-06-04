// frontend/src/components/landing/feature-card.tsx
"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { ArrowUpRight } from "lucide-react";
import { colorMap } from "./landingData";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  color: string;
}

export default function FeatureCard({
  icon: Icon,
  title,
  description,
  color,
}: FeatureCardProps) {
  const c = colorMap[color];

  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      className={`group/card relative rounded-2xl border ${c.border} bg-card/60 backdrop-blur-sm p-6 transition-all duration-500 hover:shadow-2xl ${c.glow} overflow-hidden`}
    >
      {/* Orbiting glow orb — infinite, pauses on hover */}
      <div
        className={`absolute -top-12 -right-12 w-24 h-24 rounded-full opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 pointer-events-none`}
        style={{
          background: `radial-gradient(circle, currentColor 0%, transparent 70%)`,
        }}
      >
        <div
          className={`w-full h-full rounded-full ${c.bg} animate-[orbit_8s_linear_infinite] group-hover/card:[animation-play-state:paused]`}
          style={{
            background: `radial-gradient(circle at 30% 30%, currentColor, transparent)`,
            filter: "blur(8px)",
          }}
        />
      </div>

      {/* Floating particles — infinite, pause on hover */}
      <div className="absolute inset-0 pointer-events-none">
        <span
          className={`absolute top-1/4 right-1/4 w-1 h-1 rounded-full ${c.bar} opacity-40 animate-[float-particle_4s_ease-in-out_infinite] group-hover/card:[animation-play-state:paused]`}
        />
        <span
          className={`absolute bottom-1/3 left-1/3 w-1.5 h-1.5 rounded-full ${c.bar} opacity-30 animate-[float-particle_5s_ease-in-out_infinite_0.5s] group-hover/card:[animation-play-state:paused]`}
        />
        <span
          className={`absolute top-1/2 right-1/3 w-0.5 h-0.5 rounded-full ${c.bar} opacity-50 animate-[float-particle_3.5s_ease-in-out_infinite_1s] group-hover/card:[animation-play-state:paused]`}
        />
      </div>

      {/* Hover gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-current opacity-0 group-hover/card:opacity-[0.04] transition-opacity duration-500 pointer-events-none" />

      {/* Top accent bar */}
      <div
        className={`absolute top-0 left-4 right-4 h-[2px] rounded-full ${c.bar} opacity-0 group-hover/card:opacity-100 transition-all duration-500 scale-x-0 group-hover/card:scale-x-100`}
      />

      {/* Icon — pulsing ring animation, pauses on hover */}
      <div className="relative w-12 h-12 mb-5">
        {/* Pulsing ring */}
        <div
          className={`absolute inset-0 rounded-xl ${c.bg} animate-[pulse-ring_3s_ease-in-out_infinite] group-hover/card:[animation-play-state:paused]`}
        />
        {/* Icon container */}
        <div
          className={`relative w-12 h-12 rounded-xl ${c.bg} ${c.text} border ${c.border} flex items-center justify-center transition-all duration-500 group-hover/card:scale-110 group-hover/card:shadow-lg group-hover/card:shadow-current/20`}
        >
          <Icon className="h-6 w-6 transition-transform duration-500 group-hover/card:rotate-12" />
        </div>
      </div>

      {/* Title */}
      <h3 className="font-semibold text-lg mb-2 group-hover/card:text-primary transition-colors duration-300">
        {title}
      </h3>

      {/* Description */}
      <p className="text-muted-foreground text-sm leading-relaxed mb-4">
        {description}
      </p>

      {/* CTA — shows on hover */}
      <div className="flex items-center gap-1 text-xs font-medium text-primary opacity-0 group-hover/card:opacity-100 transition-all duration-300 translate-y-2 group-hover/card:translate-y-0">
        <span>Learn more</span>
        <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5" />
      </div>
    </motion.div>
  );
}
