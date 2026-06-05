"use client";

import ProjectCard from "../project-card";
import type { Project } from "@/types";

interface ProjectGridProps {
  projects: Project[];
}

export default function ProjectGrid({ projects }: ProjectGridProps) {
  return (
    <div className="grid gap-5 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((project, idx) => (
        <ProjectCard key={project._id} project={project} index={idx} />
      ))}
    </div>
  );
}
