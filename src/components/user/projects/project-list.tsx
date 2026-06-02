// frontend/src/components/user/projects/project-list.tsx
import Link from "next/link";
import type { Project } from "@/types";
import { Badge } from "@/components/shared/ui/badge";
import { formatDate } from "@/lib/utils";

export default function ProjectList({ projects }: { projects: Project[] }) {
  return (
    <div className="rounded-xl border">
      <div className="grid grid-cols-12 gap-4 px-6 py-3 text-xs font-medium text-muted-foreground border-b">
        <div className="col-span-5">Name</div>
        <div className="col-span-2">Status</div>
        <div className="col-span-2">Members</div>
        <div className="col-span-3">Last updated</div>
      </div>
      {projects.map((project) => (
        <Link
          key={project._id}
          href={`/projects/${project._id}`}
          className="grid grid-cols-12 gap-4 px-6 py-4 text-sm hover:bg-muted/50 transition-colors border-b last:border-0"
        >
          <div className="col-span-5 font-medium">{project.name}</div>
          <div className="col-span-2">
            <Badge
              variant={project.status === "active" ? "success" : "secondary"}
            >
              {project.status}
            </Badge>
          </div>
          <div className="col-span-2">{project.members.length}</div>
          <div className="col-span-3 text-muted-foreground">
            {formatDate(project.updatedAt)}
          </div>
        </Link>
      ))}
    </div>
  );
}
