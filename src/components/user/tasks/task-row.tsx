// frontend/src/components/user/tasks/task-row.tsx
"use client";

import { motion } from "framer-motion";
import { Calendar, ChevronRight } from "lucide-react";
import Image from "next/image";
import type { Task } from "@/types";
import TaskPriorityBadge from "./task-priority-badge";
import TaskStatusBadge from "./task-status-badge";

interface TaskRowProps {
  task: Task;
  index: number;
  onClick: () => void;
}

export default function TaskRow({ task, index, onClick }: TaskRowProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.04, duration: 0.3 }}
      whileHover={{ backgroundColor: "hsl(var(--muted) / 0.3)" }}
      onClick={onClick}
      className="grid grid-cols-12 gap-4 px-6 py-3.5 border-b border-border last:border-0 text-sm cursor-pointer group transition-colors"
    >
      {/* Title */}
      <div className="col-span-4 flex items-center gap-3">
        <div className="w-1.5 h-1.5 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />
        <span className="font-medium truncate group-hover:text-primary transition-colors">
          {task.title}
        </span>
      </div>

      {/* Priority */}
      <div className="col-span-2 flex items-center">
        <TaskPriorityBadge priority={task.priority} />
      </div>

      {/* Status */}
      <div className="col-span-2 flex items-center">
        <TaskStatusBadge status={task.status} />
      </div>

      {/* Assignee */}
      <div className="col-span-2 flex items-center gap-2">
        {task.assignee ? (
          <>
            <Image
              src={
                task.assignee.avatar ||
                `https://i.pravatar.cc/20?u=${task.assignee._id}`
              }
              alt=""
              width={20}
              height={20}
              className="rounded-full"
            />
            <span className="text-muted-foreground truncate text-xs">
              {task.assignee.name}
            </span>
          </>
        ) : (
          <span className="text-muted-foreground text-xs">Unassigned</span>
        )}
      </div>

      {/* Due Date */}
      <div className="col-span-1 flex items-center gap-1.5 text-muted-foreground text-xs">
        <Calendar className="h-3 w-3" />
        {task.dueDate
          ? new Date(task.dueDate).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            })
          : "—"}
      </div>

      {/* Arrow */}
      <div className="col-span-1 flex items-center justify-end">
        <ChevronRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1" />
      </div>
    </motion.div>
  );
}
