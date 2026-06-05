"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Clock, Circle, Flag } from "lucide-react";
import { priorityColors } from "./constants";
import type { Task } from "@/types/task.types";

interface TaskItemProps {
  task: Task;
  index: number;
}

const statusIconMap: Record<string, React.ElementType> = {
  done: CheckCircle2,
  in_progress: Clock,
  todo: Circle,
};

export default function TaskItem({ task, index }: TaskItemProps) {
  const Icon = statusIconMap[task.status] || Circle;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      whileHover={{ x: 4 }}
      className={`relative rounded-xl border border-border p-4 transition-all duration-200 cursor-pointer ${priorityColors[task.priority as keyof typeof priorityColors] || priorityColors.medium}`}
    >
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 mt-0.5">
          <Icon
            className={`h-4 w-4 ${task.status === "done" ? "text-emerald-500" : "text-muted-foreground"}`}
          />
        </div>

        <div className="flex-1 min-w-0">
          <p
            className={`text-sm font-medium ${task.status === "done" ? "line-through text-muted-foreground" : ""}`}
          >
            {task.title}
          </p>
          <div className="flex items-center gap-3 mt-1.5">
            {task.dueDate && (
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {new Date(task.dueDate).toLocaleDateString()}
              </span>
            )}
            <span
              className={`text-xs px-1.5 py-0.5 rounded font-medium ${
                task.priority === "urgent"
                  ? "bg-red-500/20 text-red-600"
                  : task.priority === "high"
                    ? "bg-orange-500/20 text-orange-600"
                    : "bg-blue-500/20 text-blue-600"
              }`}
            >
              {task.priority}
            </span>
          </div>
        </div>

        <Flag className="h-4 w-4 text-muted-foreground/50 group-hover:text-muted-foreground transition-colors" />
      </div>
    </motion.div>
  );
}
