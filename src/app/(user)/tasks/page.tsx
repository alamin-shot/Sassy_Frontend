// frontend/src/app/(user)/tasks/page.tsx
"use client";

import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { getRecentTasks } from "@/features/user/services/dashboard.service";
import { taskKeys } from "@/lib/query-keys";
import { Skeleton } from "@/components/shared/ui/skeleton";
import { Input } from "@/components/shared/ui/input";
import { Search, ListTodo, Sparkles } from "lucide-react";
import TaskDetailSheet from "@/components/user/tasks/task-detail-sheet";
import EmptyState from "@/components/shared/empty-state";
import type { Task } from "@/types";
import TaskRow from "@/components/user/tasks/task-row";


export default function TasksPage() {
  const { data: tasks, isLoading } = useQuery({
    queryKey: [...taskKeys.all, "my"],
    queryFn: getRecentTasks,
    staleTime: 30_000,
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  const filteredTasks = useMemo(() => {
    if (!tasks) return [];
    return tasks.filter(
      (t) =>
        t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.description?.toLowerCase().includes(searchQuery.toLowerCase()),
    );
  }, [tasks, searchQuery]);

  if (isLoading) return <TasksSkeleton />;

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <div className="flex items-center gap-3 mb-1">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-500/10 flex items-center justify-center">
              <ListTodo className="h-5 w-5 text-amber-500" />
            </div>
            <h1 className="text-3xl font-black tracking-tighter">My Tasks</h1>
          </div>
          <p className="text-sm text-muted-foreground ml-[52px]">
            {filteredTasks.length} task{filteredTasks.length !== 1 ? "s" : ""}{" "}
            remaining
          </p>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
      </motion.div>

      {/* Task List */}
      {filteredTasks.length === 0 ? (
        <EmptyState
          icon={ListTodo}
          title="No tasks found"
          description={
            searchQuery
              ? "Try a different search term"
              : "Create your first task to get started"
          }
        />
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="rounded-2xl border-2 border-border bg-card overflow-hidden"
        >
          {/* Table header */}
          <div className="grid grid-cols-12 gap-4 px-6 py-3 text-xs font-semibold text-muted-foreground bg-muted/30 border-b border-border">
            <div className="col-span-4">Task</div>
            <div className="col-span-2">Priority</div>
            <div className="col-span-2">Status</div>
            <div className="col-span-2">Assignee</div>
            <div className="col-span-2">Due Date</div>
          </div>

          {/* Rows */}
          {filteredTasks.map((task, i) => (
            <TaskRow
              key={task._id}
              task={task}
              index={i}
              onClick={() => setSelectedTask(task)}
            />
          ))}
        </motion.div>
      )}

      {/* Detail Sheet */}
      <TaskDetailSheet
        task={selectedTask}
        open={!!selectedTask}
        onClose={() => setSelectedTask(null)}
      />
    </div>
  );
}

function TasksSkeleton() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-10 w-48" />
      <Skeleton className="h-10 w-72" />
      <div className="space-y-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-14 rounded-xl" />
        ))}
      </div>
    </div>
  );
}
