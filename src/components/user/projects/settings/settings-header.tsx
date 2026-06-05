"use client";

import { motion } from "framer-motion";
import { Settings, ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

export default function SettingsHeader() {
  const router = useRouter();

  return (
    <div className="space-y-4">
      <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        onClick={() => router.back()}
        className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group"
      >
        <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
        Back to project
      </motion.button>

      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 mb-4">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          >
            <Settings className="h-8 w-8 text-primary" />
          </motion.div>
        </div>
        <h1 className="text-3xl font-black tracking-tighter">
          Project Settings
        </h1>
        <div className="flex items-center justify-center gap-2 mt-2">
          <div className="w-12 h-px bg-primary/50" />
          <p className="text-sm text-muted-foreground">
            Configure your project
          </p>
          <div className="w-12 h-px bg-primary/50" />
        </div>
      </motion.div>
    </div>
  );
}
