// frontend/src/components/user/dashboard/recent-tasks.tsx
import { motion } from "framer-motion";
import Link from "next/link";
import type { Task } from "@/types/task.types";
import { CheckCircle2, Clock, Circle } from "lucide-react";

const statusIcon: Record<string, React.ElementType> = {
  done: CheckCircle2,
  in_progress: Clock,
  todo: Circle,
};

export default function RecentTasks({ tasks }: { tasks: Task[] }) {
  return (
    <div className="rounded-xl border bg-card p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold">Recent Tasks</h3>
        <Link href="/tasks" className="text-sm text-primary hover:underline">
          View all
        </Link>
      </div>
      <ul className="space-y-3">
        {tasks.map((task, i) => {
          const Icon = statusIcon[task.status] || Circle;
          return (
            <motion.li
              key={task._id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
              className="flex items-center gap-3"
            >
              <Icon className="h-4 w-4 text-muted-foreground" />
              <span className="flex-1 truncate text-sm">{task.title}</span>
              <span
                className={`text-xs px-2 py-0.5 rounded-full ${
                  task.priority === "urgent"
                    ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                    : task.priority === "high"
                      ? "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400"
                      : "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400"
                }`}
              >
                {task.priority}
              </span>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}
