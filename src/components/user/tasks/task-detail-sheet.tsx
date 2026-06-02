// frontend/src/components/user/tasks/task-detail-sheet.tsx
"use client";

import ModalWrapper from "@/components/shared/modal/modal-wrapper";
import type { Task } from "@/types";
import { Badge } from "@/components/shared/ui/badge";
import { formatDate } from "@/lib/utils";
import Image from "next/image";

interface TaskDetailSheetProps {
  task: Task | null;
  open: boolean;
  onClose: () => void;
}

export default function TaskDetailSheet({
  task,
  open,
  onClose,
}: TaskDetailSheetProps) {
  if (!task) return null;

  return (
    <ModalWrapper open={open} onClose={onClose} title={task.title}>
      <div className="space-y-4">
        <div>
          <p className="text-sm text-muted-foreground">Description</p>
          <p className="text-sm">{task.description || "No description"}</p>
        </div>
        <div className="flex gap-4">
          <div>
            <p className="text-xs text-muted-foreground">Priority</p>
            <Badge
              variant={
                task.priority === "high" || task.priority === "urgent"
                  ? "destructive"
                  : "outline"
              }
            >
              {task.priority}
            </Badge>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Status</p>
            <Badge variant="secondary">{task.status.replace("_", " ")}</Badge>
          </div>
        </div>
        {task.assignee && (
          <div className="flex items-center gap-2">
            <Image
              src={
                task.assignee.avatar ||
                `https://i.pravatar.cc/24?u=${task.assignee._id}`
              }
              className="h-6 w-6 rounded-full"
              alt=""
              width={24}
              height={24}
            />
            <span className="text-sm">{task.assignee.name}</span>
          </div>
        )}
        {task.dueDate && (
          <p className="text-xs text-muted-foreground">
            Due: {formatDate(task.dueDate)}
          </p>
        )}
      </div>
    </ModalWrapper>
  );
}
