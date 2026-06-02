// frontend/src/components/user/projects/project-card.tsx
"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import type { Project } from "@/types";
import { Badge } from "@/components/shared/ui/badge";
import { formatDate, truncate } from "@/lib/utils";

export default function ProjectCard({ project }: { project: Project }) {
  const progress =
    project.progress ??
    (project.taskCount
      ? Math.round(
          (project.taskCount.completed / project.taskCount.total) * 100,
        )
      : 0);

  return (
    <Link href={`/projects/${project._id}`}>
      <motion.div
        whileHover={{ y: -2, boxShadow: "0 12px 24px rgba(0,0,0,0.1)" }}
        className="rounded-xl border bg-card p-5 transition-colors hover:border-primary/50"
      >
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold">{project.name}</h3>
          <Badge
            variant={project.status === "active" ? "success" : "secondary"}
          >
            {project.status}
          </Badge>
        </div>
        <p className="text-sm text-muted-foreground mb-4">
          {truncate(project.description || "No description", 100)}
        </p>
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>
            {project.members.length} member
            {project.members.length !== 1 ? "s" : ""}
          </span>
          <span>{formatDate(project.updatedAt)}</span>
        </div>
        {/* Progress bar */}
        <div className="mt-3 w-full h-1.5 rounded-full bg-secondary">
          <motion.div
            className="h-full rounded-full bg-primary"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />
        </div>
      </motion.div>
    </Link>
  );
}
