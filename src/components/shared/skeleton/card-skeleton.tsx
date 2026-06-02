// frontend/src/components/shared/skeleton/card-skeleton.tsx
import { Skeleton } from "@/components/shared/ui/skeleton";

export default function CardSkeleton() {
  return (
    <div className="rounded-xl border p-5 space-y-4">
      <div className="flex justify-between items-center">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-4 w-16" />
      </div>
      <Skeleton className="h-3 w-full" />
      <Skeleton className="h-3 w-3/4" />
      <Skeleton className="h-1.5 w-full rounded-full" />
    </div>
  );
}
