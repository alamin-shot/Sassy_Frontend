// frontend/src/app/(user)/projects/[id]/tasks/page.tsx
import { Suspense } from "react";
import { Skeleton } from "@/components/shared/ui/skeleton";
import ProjectTasksContent from "@/components/user/tasks/project-tasks-content";

export default async function ProjectTasksPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <Suspense
      fallback={
        <div className="space-y-6">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-64 w-full rounded-xl" />
        </div>
      }
    >
      <ProjectTasksContent projectId={id} />
    </Suspense>
  );
}
