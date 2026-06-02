// frontend/src/components/user/projects/project-header.tsx
import type { Project } from "@/types";
import { Badge } from "@/components/shared/ui/badge";
import { Users } from "lucide-react";
import Image from "next/image";

export default function ProjectHeader({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold">{project.name}</h1>
        <p className="text-muted-foreground">
          {project.description || "No description"}
        </p>
      </div>
      <div className="flex items-center gap-3">
        <Badge variant={project.status === "active" ? "success" : "secondary"}>
          {project.status}
        </Badge>
        <div className="flex -space-x-2">
          {project.members.slice(0, 4).map((m) => (
            <Image
              key={m.user._id}
              src={m.user.avatar || `https://i.pravatar.cc/24?u=${m.user._id}`}
              alt={m.user.name}
              className="h-8 w-8 rounded-full border-2 border-background"
              title={m.user.name}
              width={32}
              height={32}
            />
          ))}
          {project.members.length > 4 && (
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-xs font-medium">
              +{project.members.length - 4}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
