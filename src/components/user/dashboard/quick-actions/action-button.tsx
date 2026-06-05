"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useState } from "react";

interface ActionButtonProps {
  href: string;
  label: string;
  icon: React.ElementType;
  color: string;
  index: number;
}

export default function ActionButton({
  href,
  label,
  icon: Icon,
  color,
  index,
}: ActionButtonProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Link href={href}>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        className="group relative overflow-hidden rounded-xl border-2 border-border bg-card p-5 transition-all hover:border-primary/30"
      >
        <div
          className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
        />

        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center shadow-lg`}
            >
              <Icon className="h-5 w-5 text-white" />
            </div>
            <span className="font-semibold text-sm">{label}</span>
          </div>

          <motion.div
            animate={{ x: isHovered ? 0 : -20, opacity: isHovered ? 1 : 0 }}
            className="text-primary"
          >
            <ArrowRight className="h-4 w-4" />
          </motion.div>
        </div>

        <div className="absolute bottom-2 right-2 w-8 h-8 border-r-2 border-b-2 border-border/30 rounded-br-lg" />
      </motion.div>
    </Link>
  );
}
