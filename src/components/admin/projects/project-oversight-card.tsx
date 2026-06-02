// frontend/src/components/admin/projects/project-oversight-card.tsx
import type { AdminProject } from "@/types";

export default function ProjectOversightCard({
  project,
}: {
  project: AdminProject;
}) {
  return (
    <div className="rounded-xl border p-5 hover:shadow-md transition-shadow">
      <h3 className="font-semibold">{project.name}</h3>
      <div className="mt-2 flex items-center gap-4 text-sm text-muted-foreground">
        <span>Owner: {project.owner.name}</span>
        <span>Tasks: {project.taskCount}</span>
        <span>Members: {project.memberCount}</span>
      </div>
    </div>
  );
}
