// frontend/src/app/(admin)/admin/users/[id]/page.tsx
"use client";

import { useParams } from "next/navigation";
import { useAdminUsers } from "@/features/admin/hooks/use-admin-users";

export default function AdminUserDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data: users } = useAdminUsers();
  const user = users?.find((u) => u._id === id);

  if (!user) return <p className="text-muted-foreground">User not found.</p>;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">{user.name}</h1>
      <div className="rounded-xl border p-6 space-y-2">
        <p>
          <strong>Email:</strong> {user.email}
        </p>
        <p>
          <strong>Role:</strong> {user.role}
        </p>
        <p>
          <strong>Status:</strong> {user.status}
        </p>
        <p>
          <strong>Projects owned:</strong> {user.projectsOwned}
        </p>
        <p>
          <strong>Tasks completed:</strong> {user.tasksCompleted}
        </p>
      </div>
    </div>
  );
}
