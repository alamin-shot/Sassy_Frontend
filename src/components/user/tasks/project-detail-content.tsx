// frontend/src/components/user/projects/project-detail-content.tsx
"use client";

import { useProject } from "@/features/user/hooks/use-projects";
import { useProjectTasks } from "@/features/user/hooks/use-tasks";
import KanbanBoard from "@/components/user/tasks/kanban-board";
import ProjectHeader from "@/components/user/projects/project-header";

export default function ProjectDetailContent({
  projectId,
}: {
  projectId: string;
}) {
  const { data: project } = useProject(projectId);
  const { data: tasks } = useProjectTasks(projectId);

  if (!project) return <p>Project not found.</p>;

  return (
    <div className="space-y-6">
      <ProjectHeader project={project} />
      <KanbanBoard tasks={tasks || []} projectId={projectId} />
    </div>
  );
}
