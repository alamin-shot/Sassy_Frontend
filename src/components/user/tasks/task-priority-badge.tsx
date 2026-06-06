import { Badge } from "@/components/shared/ui/badge";
import type { TaskPriority } from "@/types";
import { AlertTriangle, ArrowDown, ArrowUp, Flame } from "lucide-react";

const priorityConfig: Record<
  TaskPriority,
  {
    variant: "default" | "secondary" | "success" | "destructive" | "outline";
    icon: React.ElementType;
    label: string;
  }
> = {
  low: { variant: "secondary", icon: ArrowDown, label: "Low" },
  medium: { variant: "default", icon: ArrowUp, label: "Medium" },
  high: { variant: "destructive", icon: AlertTriangle, label: "High" },
  urgent: { variant: "destructive", icon: Flame, label: "Urgent" },
};

export default function TaskPriorityBadge({
  priority,
}: {
  priority: TaskPriority;
}) {
  const config = priorityConfig[priority];
  const Icon = config.icon;
  return (
    <Badge variant={config.variant} className="gap-1">
      <Icon className="h-3 w-3" />
      {config.label}
    </Badge>
  );
}
