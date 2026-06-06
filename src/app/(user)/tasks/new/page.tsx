// frontend/src/app/(user)/tasks/new/page.tsx
import { Suspense } from "react";
import NewTaskForm from "@/components/user/tasks/new-task-form";
import { Skeleton } from "@/components/shared/ui/skeleton";
import BackButton from "@/components/shared/back-button";

export default function NewTaskPage() {
  return (
    <div className="max-w-2xl mx-auto space-y-4">
      <BackButton />
      <Suspense fallback={<NewTaskSkeleton />}>
        <NewTaskForm />
      </Suspense>
    </div>
  );
}

function NewTaskSkeleton() {
  return (
    <div className="rounded-2xl border-2 border-border bg-card p-6 shadow-lg space-y-5">
      <Skeleton className="h-8 w-48" />
      <Skeleton className="h-11 w-full rounded-xl" />
      <Skeleton className="h-11 w-full rounded-xl" />
      <Skeleton className="h-11 w-full rounded-xl" />
      <Skeleton className="h-12 w-full rounded-xl" />
    </div>
  );
}
