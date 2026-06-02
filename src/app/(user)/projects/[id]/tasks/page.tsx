// frontend/src/app/(user)/projects/[id]/tasks/page.tsx
"use client";

import { useParams } from "next/navigation";
import { useProject } from "@/features/user/hooks/use-projects";
import { useProjectTasks } from "@/features/user/hooks/use-tasks";
import TaskForm from "@/components/user/tasks/task-form";
import KanbanBoard from "@/components/user/tasks/kanban-board";
import { Skeleton } from "@/components/shared/ui/skeleton";

export default function ProjectTasksPage() {
  const { id } = useParams<{ id: string }>();
  const { data: project, isLoading: projLoading } = useProject(id);
  const { data: tasks, isLoading: tasksLoading } = useProjectTasks(id);

  if (projLoading || tasksLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-64 w-full rounded-xl" />
      </div>
    );
  }

  if (!project) return <p>Project not found.</p>;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">{project.name} · Tasks</h1>
      <TaskForm projectId={id} />
      <KanbanBoard tasks={tasks || []} />
    </div>
  );
}