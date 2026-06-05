// frontend/src/types/project.types.ts
export interface ProjectMember {
  user: { _id: string; name: string; email: string; avatar?: string };
  role: "owner" | "editor" | "viewer";
}

export interface Project {
  _id: string;
  name: string;
  description?: string;
  coverImage?: string | null; 
  owner: {
    _id: string;
    name: string;
    email: string;
    avatar?: string;
  };
  members: Array<{
    user: {
      _id: string;
      name: string;
      email: string;
      avatar?: string;
    };
    role: string;
  }>;
  status: "active" | "archived" | "deleted";
  progress?: number;
  taskCount?: {
    total: number;
    completed: number;
  };
  createdAt: string;
  updatedAt: string;
}
