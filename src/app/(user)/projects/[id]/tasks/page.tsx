"use client";

import { useParams, useRouter } from "next/navigation";
import { useProject } from "@/features/user/hooks/use-projects";
import { useProjectTasks } from "@/features/user/hooks/use-tasks";
import TaskForm from "@/components/user/tasks/task-form";
import KanbanBoard from "@/components/user/tasks/kanban-board";
import { Skeleton } from "@/components/shared/ui/skeleton";
import { motion } from "framer-motion";
import { ArrowLeft, CheckSquare, ListTodo } from "lucide-react";

export default function ProjectTasksPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data: project, isLoading: projLoading } = useProject(id);
  const { data: tasks, isLoading: tasksLoading } = useProjectTasks(id);

  if (projLoading || tasksLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Skeleton className="h-8 w-8 rounded-full" />
          <Skeleton className="h-8 w-48" />
        </div>
        <Skeleton className="h-32 w-full rounded-2xl" />
        <Skeleton className="h-96 w-full rounded-2xl" />
      </div>
    );
  }

  if (!project) {
    return (
      <div className="flex flex-col items-center justify-center py-16">
        <p className="text-muted-foreground">Project not found.</p>
        <button
          onClick={() => router.back()}
          className="mt-4 text-primary hover:underline"
        >
          Go back
        </button>
      </div>
    );
  }

  const taskCount = tasks?.length || 0;
  const completedCount = tasks?.filter((t) => t.status === "done").length || 0;
  const progress =
    taskCount > 0 ? Math.round((completedCount / taskCount) * 100) : 0;

  return (
    <div className="space-y-6 overflow-x-hidden">
      {/* Back button */}
      <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        onClick={() => router.back()}
        className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group"
      >
        <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
        Back to project
      </motion.button>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border-2 border-border bg-card p-6"
        style={{ boxShadow: "var(--shadow-hard)" }}
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
              <ListTodo className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tighter">
                {project.name}
              </h1>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                  <CheckSquare className="h-3 w-3" />
                  {taskCount} tasks
                </span>
                <span className="text-xs text-muted-foreground">•</span>
                <span className="text-xs text-emerald-600">
                  {completedCount} completed
                </span>
              </div>
            </div>
          </div>

          {/* Progress ring */}
          <div className="flex items-center gap-3">
            <div className="relative w-12 h-12">
              <svg className="transform -rotate-90 w-12 h-12">
                <circle
                  cx={22}
                  cy={22}
                  r={18}
                  fill="none"
                  stroke="hsl(var(--muted))"
                  strokeWidth="2.5"
                />
                <motion.circle
                  cx={22}
                  cy={22}
                  r={18}
                  fill="none"
                  stroke="hsl(var(--primary))"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  initial={{ strokeDashoffset: 113.09 }}
                  animate={{
                    strokeDashoffset: 113.09 - (progress / 100) * 113.09,
                  }}
                  transition={{ duration: 0.8 }}
                  style={{ strokeDasharray: 113.09 }}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-[10px] font-bold">{progress}%</span>
              </div>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Overall Progress</p>
              <p className="text-sm font-semibold">
                {completedCount}/{taskCount} done
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Task Form */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="overflow-visible"
      >
        <TaskForm projectId={id} />
      </motion.div>

      {/* Kanban Board - Added wrapper to prevent overflow */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="overflow-x-auto pb-4 -mx-1 px-1"
      >
        <div className="min-w-full">
          <KanbanBoard tasks={tasks || []} />
        </div>
      </motion.div>
    </div>
  );
}
