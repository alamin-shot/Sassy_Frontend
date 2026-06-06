import { Suspense } from "react";
import { Skeleton } from "@/components/shared/ui/skeleton";
import ProjectDetailContent from "@/components/user/tasks/project-detail-content";

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <Suspense
      fallback={
        <div className="space-y-6">
          <Skeleton className="h-10 w-48" />
          <Skeleton className="h-8 w-full max-w-lg" />
          <div className="flex gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-64 w-72 rounded-xl" />
            ))}
          </div>
        </div>
      }
    >
      <ProjectDetailContent projectId={id} />
    </Suspense>
  );
}
