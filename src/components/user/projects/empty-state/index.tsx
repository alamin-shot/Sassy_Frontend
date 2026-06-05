"use client";

import { motion } from "framer-motion";
import { FolderOpen, Plus } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/shared/ui/button";

export default function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center py-16 text-center"
    >
      <div className="relative">
        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center mb-4">
          <FolderOpen className="h-12 w-12 text-primary/60" />
        </div>
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-primary animate-pulse"
        />
      </div>
      <h3 className="text-xl font-black tracking-tighter mb-2">
        No projects yet
      </h3>
      <p className="text-sm text-muted-foreground mb-6 max-w-sm">
        Get started by creating your first project. It only takes a minute.
      </p>
      <Link href="/projects/new">
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Create Project
        </Button>
      </Link>
    </motion.div>
  );
}
