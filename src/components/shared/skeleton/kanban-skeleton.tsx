// frontend/src/components/shared/skeleton/kanban-skeleton.tsx
import { Skeleton } from "@/components/shared/ui/skeleton";

export default function KanbanSkeleton() {
  return (
    <div className="flex gap-4 overflow-x-auto pb-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <div
          key={i}
          className="w-72 shrink-0 rounded-xl border p-3 space-y-3"
        >
          <Skeleton className="h-5 w-20" />
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-24 w-full" />
        </div>
      ))}
    </div>
  );
}
