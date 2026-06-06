// frontend/src/components/user/tasks/kanban-board.tsx
"use client";

import { DragDropContext, DropResult } from "@hello-pangea/dnd";
import KanbanColumn from "./kanban-column";
import type { Task, TaskStatus } from "@/types";
import { useUpdateTask } from "@/features/user/hooks/use-tasks";
import { useQueryClient } from "@tanstack/react-query";
import { projectKeys } from "@/lib/query-keys";
import { GripHorizontal } from "lucide-react";

export default function KanbanBoard({
  tasks,
  projectId,
}: {
  tasks: Task[];
  projectId: string;
}) {
  const queryClient = useQueryClient();
  const { mutate: updateTask } = useUpdateTask(projectId);

  const columns: TaskStatus[] = ["todo", "in_progress", "review", "done"];

  const grouped = columns.reduce(
    (acc, status) => {
      acc[status] = tasks
        .filter((t) => t.status === status)
        .sort((a, b) => a.position - b.position);
      return acc;
    },
    {} as Record<TaskStatus, Task[]>,
  );

  const onDragEnd = (result: DropResult) => {
    if (!result.destination) return;
    const { draggableId, source, destination } = result;
    const newStatus = destination.droppableId as TaskStatus;
    const newPosition = destination.index * 1000;

    // Optimistic update — move task in cache immediately
    queryClient.setQueryData<Task[]>(projectKeys.tasks(projectId), (old) => {
      if (!old) return old;
      return old.map((t) =>
        t._id === draggableId
          ? { ...t, status: newStatus, position: newPosition }
          : t,
      );
    });

    // Sync with backend
    updateTask({
      taskId: draggableId,
      status: newStatus,
      position: newPosition,
    });
  };

  return (
    <div>
      <DragDropContext onDragEnd={onDragEnd}>
        <div className="flex gap-4 overflow-x-auto pb-4">
          {columns.map((col) => (
            <KanbanColumn key={col} status={col} tasks={grouped[col]} />
          ))}
        </div>
      </DragDropContext>

      {/* Drag hint */}
      <div className="flex items-center justify-center gap-2 mt-3 text-xs text-muted-foreground">
        <GripHorizontal className="h-3.5 w-3.5" />
        <span>Drag and drop tasks between columns</span>
      </div>
    </div>
  );
}
