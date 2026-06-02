// frontend/src/app/(user)/projects/page.tsx
"use client";

import { useProjects } from "@/features/user/hooks/use-projects";
import ProjectGrid from "@/components/user/projects/project-grid";
import ProjectList from "@/components/user/projects/project-list";
import { Button } from "@/components/shared/ui/button";
import { Skeleton } from "@/components/shared/ui/skeleton";
import Link from "next/link";
import { useState } from "react";
import { LayoutGrid, List } from "lucide-react";

export default function ProjectsPage() {
  const { data: projects, isLoading } = useProjects();
  const [view, setView] = useState<"grid" | "list">("grid");

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Projects</h1>
        <div className="flex gap-2">
          <Button
            variant={view === "grid" ? "default" : "outline"}
            size="sm"
            onClick={() => setView("grid")}
          >
            <LayoutGrid className="h-4 w-4" />
          </Button>
          <Button
            variant={view === "list" ? "default" : "outline"}
            size="sm"
            onClick={() => setView("list")}
          >
            <List className="h-4 w-4" />
          </Button>
          <Link href="/projects/new">
            <Button>New Project</Button>
          </Link>
        </div>
      </div>
      {isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-40 rounded-xl" />
          ))}
        </div>
      ) : view === "grid" ? (
        <ProjectGrid projects={projects || []} />
      ) : (
        <ProjectList projects={projects || []} />
      )}
    </div>
  );
}
