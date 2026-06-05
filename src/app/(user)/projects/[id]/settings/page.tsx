"use client";

import { useParams, useRouter } from "next/navigation";
import { useProject } from "@/features/user/hooks/use-projects";
import { useAppSelector } from "@/store/hooks";
import ProjectSettings from "@/components/user/projects/settings";
import { Skeleton } from "@/components/shared/ui/skeleton";
import { motion } from "framer-motion";

export default function ProjectSettingsPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data: project, isLoading } = useProject(id);
  const currentUser = useAppSelector((state) => state.auth.user);

  if (isLoading) {
    return (
      <div className="space-y-6 max-w-4xl mx-auto">
        <div className="flex items-center gap-4">
          <Skeleton className="h-8 w-8 rounded-full" />
          <Skeleton className="h-8 w-48" />
        </div>
        <Skeleton className="h-64 w-full rounded-2xl" />
        <Skeleton className="h-96 w-full rounded-2xl" />
      </div>
    );
  }

  if (!project) {
    return (
      <div className="flex flex-col items-center justify-center py-16">
        <p className="text-muted-foreground">Project not found.</p>
        <button
          onClick={() => router.back()}
          className="mt-4 text-primary hover:underline"
        >
          Go back
        </button>
      </div>
    );
  }

  // Get current user role from project members
  const currentMember = project.members.find(
    (m) => m.user._id === currentUser?._id,
  );
  const currentUserRole = currentMember?.role || "member";

  return (
    <ProjectSettings project={project} currentUserRole={currentUserRole} />
  );
}
