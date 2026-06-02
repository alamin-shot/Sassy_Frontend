// frontend/src/app/(user)/tasks/page.tsx
"use client";

import { useQuery } from "@tanstack/react-query";
import { getRecentTasks } from "@/features/user/services/dashboard.service";
import { taskKeys } from "@/lib/query-keys";
import { Skeleton } from "@/components/shared/ui/skeleton";
import { Badge } from "@/components/shared/ui/badge";
import type { Task } from "@/types";

export default function TasksPage() {
  const { data: tasks, isLoading } = useQuery({
    queryKey: [...taskKeys.all, "my"],
    queryFn: getRecentTasks, // reusing dashboard's recent tasks for demo
    staleTime: 30_000,
  });

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">My Tasks</h1>
      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-12 rounded-lg" />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border">
          <div className="grid grid-cols-12 gap-4 px-6 py-3 text-xs font-medium text-muted-foreground border-b">
            <div className="col-span-5">Title</div>
            <div className="col-span-2">Priority</div>
            <div className="col-span-2">Status</div>
            <div className="col-span-3">Due</div>
          </div>
          {tasks?.map((task: Task) => (
            <div
              key={task._id}
              className="grid grid-cols-12 gap-4 px-6 py-3 border-b last:border-0 text-sm"
            >
              <div className="col-span-5 font-medium">{task.title}</div>
              <div className="col-span-2">
                <Badge variant="outline">{task.priority}</Badge>
              </div>
              <div className="col-span-2">{task.status.replace("_", " ")}</div>
              <div className="col-span-3 text-muted-foreground">
                {task.dueDate || "—"}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
