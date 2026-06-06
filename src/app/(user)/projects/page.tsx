"use client";

import { useProjects } from "@/features/user/hooks/use-projects";

import ProjectFilters from "@/components/user/projects/project-filters";
import EmptyState from "@/components/user/projects/empty-state";
import { Button } from "@/components/shared/ui/button";
import { Skeleton } from "@/components/shared/ui/skeleton";
import Link from "next/link";
import { useState, useMemo } from "react";
import { Plus } from "lucide-react";
import { motion } from "framer-motion";
import ProjectGrid from "@/components/user/projects/project-grid";
import ProjectList from "@/components/user/projects/project-list";

export default function ProjectsPage() {
  const { data: projects, isLoading } = useProjects();
  const [view, setView] = useState<"grid" | "list">("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredProjects = useMemo(() => {
    if (!projects) return [];
    return projects.filter((project) => {
      const matchesSearch =
        project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description
          ?.toLowerCase()
          .includes(searchQuery.toLowerCase()) ||
        false;
      const matchesStatus =
        statusFilter === "all" || project.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [projects, searchQuery, statusFilter]);

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <Skeleton className="h-9 w-32" />
          <Skeleton className="h-10 w-28 rounded-xl" />
        </div>
        <Skeleton className="h-12 w-full rounded-xl" />
        <div className="grid gap-5 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-52 rounded-2xl" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-black tracking-tighter">Projects</h1>
          <div className="flex items-center gap-2 mt-1">
            <div className="w-8 h-px bg-primary/50" />
            <p className="text-sm text-muted-foreground">
              {filteredProjects.length} project
              {filteredProjects.length !== 1 ? "s" : ""}
            </p>
          </div>
        </div>
        <Link href="/projects/new">
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            New Project
          </Button>
        </Link>
      </motion.div>

      {/* Filters */}
      <ProjectFilters
        view={view}
        onViewChange={setView}
        onSearch={setSearchQuery}
        onStatusFilter={(status: string) => setStatusFilter(status)}
        activeStatus={statusFilter}
        searchQuery={searchQuery}
      />

      {/* Content */}
      {filteredProjects.length === 0 ? (
        <EmptyState />
      ) : view === "grid" ? (
        <ProjectGrid projects={filteredProjects} />
      ) : (
        <ProjectList projects={filteredProjects} />
      )}
    </div>
  );
}
