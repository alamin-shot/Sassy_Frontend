// frontend/src/components/user/tasks/kanban-card.tsx
"use client";

import { motion } from "framer-motion";
import type { Task } from "@/types";
import TaskPriorityBadge from "./task-priority-badge";
import { Draggable } from "@hello-pangea/dnd";
import Image from "next/image";

export default function KanbanCard({
  task,
  index,
}: {
  task: Task;
  index: number;
}) {
  return (
    <Draggable draggableId={task._id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{
              y: -2,
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            }}
            className={`rounded-lg border bg-card p-3 text-sm ${
              snapshot.isDragging ? "shadow-xl ring-2 ring-primary" : ""
            }`}
          >
            <div className="flex items-start justify-between mb-2">
              <span className="font-medium">{task.title}</span>
              <TaskPriorityBadge priority={task.priority} />
            </div>
            {task.assignee && (
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Image
                  src={
                    task.assignee.avatar ||
                    `https://i.pravatar.cc/20?u=${task.assignee._id}`
                  }
                  className="h-5 w-5 rounded-full"
                  alt=""
                  width={20}
                  height={20}
                />
                <span>{task.assignee.name}</span>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </Draggable>
  );
}
