import { Badge } from "@/components/shared/ui/badge";
import type { TaskPriority } from "@/types";

const variantMap: Record<
  TaskPriority,
  "default" | "secondary" | "success" | "destructive" | "outline"
> = {
  low: "secondary",
  medium: "default",
  high: "destructive",
  urgent: "destructive",
};

export default function TaskPriorityBadge({
  priority,
}: {
  priority: TaskPriority;
}) {
  return <Badge variant={variantMap[priority]}>{priority}</Badge>;
}
