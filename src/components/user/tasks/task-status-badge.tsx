import { Badge } from "@/components/shared/ui/badge";
import type { TaskStatus } from "@/types";

const statusConfig: Record<
  TaskStatus,
  {
    label: string;
    variant: "default" | "secondary" | "success" | "destructive" | "outline";
  }
> = {
  todo: { label: "To Do", variant: "outline" },
  in_progress: { label: "In Progress", variant: "default" },
  review: { label: "Review", variant: "secondary" },
  done: { label: "Done", variant: "success" },
};

export default function TaskStatusBadge({ status }: { status: TaskStatus }) {
  const config = statusConfig[status];
  return <Badge variant={config.variant}>{config.label}</Badge>;
}
