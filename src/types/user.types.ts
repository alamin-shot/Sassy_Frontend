// frontend/src/types/user.types.ts
export interface UserProfile {
  _id: string;
  name: string;
  email: string;
  avatar?: string;
  role: "user" | "admin" | "superadmin";
  createdAt: string;
  updatedAt: string;
}
