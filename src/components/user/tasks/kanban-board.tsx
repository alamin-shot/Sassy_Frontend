// frontend/src/components/user/tasks/kanban-board.tsx
"use client";

import { DragDropContext, DropResult } from "@hello-pangea/dnd";
import KanbanColumn from "./kanban-column";
import type { Task, TaskStatus } from "@/types";
import { useUpdateTask } from "@/features/user/hooks/use-tasks";

export default function KanbanBoard({ tasks }: { tasks: Task[] }) {
  const { mutate: updateTask } = useUpdateTask();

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
    const { draggableId, destination } = result;
    const newStatus = destination.droppableId as TaskStatus;
    const newPosition = destination.index * 1000;
    updateTask({
      taskId: draggableId,
      status: newStatus,
      position: newPosition,
    });
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="flex gap-4 overflow-x-auto pb-4">
        {columns.map((col) => (
          <KanbanColumn key={col} status={col} tasks={grouped[col]} />
        ))}
      </div>
    </DragDropContext>
  );
}
