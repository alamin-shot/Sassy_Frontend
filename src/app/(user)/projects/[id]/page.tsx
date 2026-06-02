// frontend/src/app/(user)/projects/[id]/page.tsx
"use client";

import { useProject } from "@/features/user/hooks/use-projects";
import { useProjectTasks } from "@/features/user/hooks/use-tasks";
import ProjectHeader from "@/components/user/projects/project-header";
import KanbanBoard from "@/components/user/tasks/kanban-board";
import { Skeleton } from "@/components/shared/ui/skeleton";
import { useParams } from "next/navigation";

export default function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data: project, isLoading: projectLoading } = useProject(id);
  const { data: tasks, isLoading: tasksLoading } = useProjectTasks(id);

  if (projectLoading || tasksLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-8 w-full max-w-lg" />
        <div className="flex gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-64 w-72 rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  if (!project) return <p>Project not found.</p>;

  return (
    <div className="space-y-6">
      <ProjectHeader project={project} />
      <KanbanBoard tasks={tasks || []} />
    </div>
  );
}
