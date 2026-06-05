"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import TaskItem from "./task-item";
import type { Task } from "@/types/task.types";

interface RecentTasksProps {
  tasks: Task[];
}

export default function RecentTasks({ tasks }: RecentTasksProps) {
  return (
    <div className="relative">
      <div className="absolute -top-3 -left-3 w-16 h-16 border-t-2 border-l-2 border-primary/20 rounded-tl-2xl" />

      <div
        className="rounded-2xl border-2 border-border bg-card/50 backdrop-blur-sm p-6"
        style={{ boxShadow: "var(--shadow-hard-lg)" }}
      >
        <div className="flex items-center justify-between mb-6 pb-2 border-b-2 border-border/50">
          <div>
            <h3 className="text-lg font-black tracking-tighter">
              Recent Tasks
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              Your upcoming workload
            </p>
          </div>
          <Link
            href="/tasks"
            className="group text-sm font-medium text-muted-foreground hover:text-primary transition-colors flex items-center gap-1"
          >
            View all
            <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="space-y-2">
          <AnimatePresence mode="popLayout">
            {tasks.map((task, i) => (
              <TaskItem key={task._id} task={task} index={i} />
            ))}
          </AnimatePresence>
        </div>

        {tasks.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-8"
          >
            <p className="text-sm text-muted-foreground">
              No tasks yet. Create your first task!
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
