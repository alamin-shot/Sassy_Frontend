// frontend/src/types/project.types.ts
export interface ProjectMember {
  user: { _id: string; name: string; email: string; avatar?: string };
  role: "owner" | "editor" | "viewer";
}

export interface Project {
  _id: string;
  name: string;
  description?: string;
  owner: { _id: string; name: string; email: string; avatar?: string };
  members: ProjectMember[];
  status: "active" | "archived" | "deleted";
  progress?: number; // computed client‑side from task counts
  taskCount?: { total: number; completed: number };
  createdAt: string;
  updatedAt: string;
}
