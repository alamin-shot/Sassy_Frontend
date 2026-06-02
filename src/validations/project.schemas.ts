import { z } from "zod";

export const createProjectSchema = z.object({
  name: z.string().min(1, "Project name is required").max(100),
  description: z.string().max(500).optional(),
});

export const updateProjectSchema = createProjectSchema.partial().extend({
  status: z.enum(["active", "archived", "deleted"]).optional(),
});

export const addMemberSchema = z.object({
  email: z.email(),
  role: z.enum(["editor", "viewer"]).default("editor"),
});

export type CreateProjectForm = z.infer<typeof createProjectSchema>;
export type UpdateProjectForm = z.infer<typeof updateProjectSchema>;
export type AddMemberForm = z.infer<typeof addMemberSchema>;
