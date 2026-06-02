// frontend/src/lib/query-keys.ts
export const userKeys = {
  all: ["user"] as const,
  profile: () => [...userKeys.all, "profile"] as const,
};

export const projectKeys = {
  all: ["projects"] as const,
  lists: () => [...projectKeys.all, "list"] as const,
  list: (filters?: Record<string, unknown>) =>
    [...projectKeys.lists(), filters] as const,
  details: () => [...projectKeys.all, "detail"] as const,
  detail: (id: string) => [...projectKeys.details(), id] as const,
  tasks: (projectId: string) =>
    [...projectKeys.detail(projectId), "tasks"] as const,
};

export const taskKeys = {
  all: ["tasks"] as const,
  details: () => [...taskKeys.all, "detail"] as const,
  detail: (id: string) => [...taskKeys.details(), id] as const,
};

export const teamKeys = {
  all: ["teams"] as const,
  lists: () => [...teamKeys.all, "list"] as const,
};

export const adminKeys = {
  all: ["admin"] as const,
  stats: () => [...adminKeys.all, "stats"] as const,
  users: (filters?: Record<string, unknown>) =>
    [...adminKeys.all, "users", filters] as const,
  projects: (filters?: Record<string, unknown>) =>
    [...adminKeys.all, "projects", filters] as const,
};
