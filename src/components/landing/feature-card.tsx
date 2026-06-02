// frontend/src/components/landing/feature-card.tsx
"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  color: string;
}

const colorMap: Record<string, string> = {
  primary: "bg-primary/10 text-primary border-primary/20",
  violet: "bg-violet-500/10 text-violet-500 border-violet-500/20",
  cyan: "bg-cyan-500/10 text-cyan-500 border-cyan-500/20",
  orange: "bg-orange-500/10 text-orange-500 border-orange-500/20",
  green: "bg-green-500/10 text-green-500 border-green-500/20",
  pink: "bg-pink-500/10 text-pink-500 border-pink-500/20",
};

export default function FeatureCard({
  icon: Icon,
  title,
  description,
  color,
}: FeatureCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
      className="group rounded-2xl border bg-card p-6 transition-all duration-300 hover:border-primary/30"
    >
      <div
        className={`w-12 h-12 rounded-xl ${colorMap[color]} flex items-center justify-center mb-4 border`}
      >
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
        {title}
      </h3>
      <p className="text-muted-foreground text-sm leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
}
