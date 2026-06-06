// frontend/src/components/user/tasks/project-tasks-content.tsx
"use client";

import { useProject } from "@/features/user/hooks/use-projects";
import { useProjectTasks } from "@/features/user/hooks/use-tasks";
import TaskForm from "@/components/user/tasks/task-form";
import KanbanBoard from "@/components/user/tasks/kanban-board";
import { motion } from "framer-motion";
import { ListTodo } from "lucide-react";

export default function ProjectTasksContent({
  projectId,
}: {
  projectId: string;
}) {
  const { data: project } = useProject(projectId);
  const { data: tasks } = useProjectTasks(projectId);

  if (!project) return <p>Project not found.</p>;

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3"
      >
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
          <ListTodo className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h1 className="text-2xl font-black tracking-tighter">
            {project.name}
          </h1>
          <p className="text-xs text-muted-foreground">Tasks · Kanban Board</p>
        </div>
      </motion.div>
      <TaskForm projectId={projectId} />
      <KanbanBoard tasks={tasks || []} projectId={projectId} />
    </div>
  );
}
