"use client";

import { motion } from "framer-motion";
import { ArrowUp, ArrowDown } from "lucide-react";

interface StatCardProps {
  title: string;
  value: number;
  icon: React.ElementType;
  trend: string;
  trendUp: boolean;
  color: string;
  accent: string;
  index: number;
}

export default function StatCard({
  title,
  value,
  icon: Icon,
  trend,
  trendUp,
  color,
  accent,
  index,
}: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
      whileHover={{ y: -4 }}
      className="relative group"
    >
      <div className="relative rounded-2xl border-2 border-border bg-card p-5 transition-all duration-300 hover:border-primary/30 hover:shadow-xl">
        <div
          className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
        />

        <div className="relative z-10">
          <div className="flex items-start justify-between mb-4">
            <div
              className={`w-10 h-10 rounded-xl ${accent}/10 flex items-center justify-center`}
            >
              <Icon className={`h-5 w-5 ${accent.replace("bg-", "text-")}`} />
            </div>
            <div
              className={`flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full ${trendUp ? "bg-emerald-500/10 text-emerald-600" : "bg-red-500/10 text-red-600"}`}
            >
              {trendUp ? (
                <ArrowUp className="h-3 w-3" />
              ) : (
                <ArrowDown className="h-3 w-3" />
              )}
              {trend}
            </div>
          </div>

          <p className="text-3xl font-black tracking-tighter">
            {value.toLocaleString()}
          </p>
          <p className="text-sm text-muted-foreground mt-1 font-medium">
            {title}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
