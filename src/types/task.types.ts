// frontend/src/types/task.types.ts
export type TaskStatus = "todo" | "in_progress" | "review" | "done";
export type TaskPriority = "low" | "medium" | "high" | "urgent";

export interface Task {
  _id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  project: string; 
  assignee?: {
    _id: string;
    name: string;
    email: string;
    avatar?: string;
  } | null;
  dueDate?: string;
  position: number;
  createdAt: string;
  updatedAt: string;
}
