// frontend/src/components/user/dashboard/quick-actions.tsx
"use client";

import { Sparkles } from "lucide-react";
import ActionButton from "./action-button";
import { QUICK_ACTIONS } from "./actions-data";
import { motion } from "framer-motion";

export default function QuickActions() {
  return (
    <motion.div
      className="relative mt-2"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="rounded-2xl border-2 border-border bg-linear-to-r from-primary/5 via-transparent to-primary/5 p-6 shadow-lg">
        <div className="flex items-center gap-2 mb-5">
          <Sparkles className="h-5 w-5 text-primary" />
          <h3 className="font-black tracking-tighter">Quick Actions</h3>
          <div className="flex-1" />
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {QUICK_ACTIONS.map((action, idx) => (
            <ActionButton key={action.label} {...action} index={idx} />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
