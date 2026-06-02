// frontend/src/app/(admin)/admin/projects/page.tsx
"use client";

import { useAdminProjects } from "@/features/admin/hooks/use-admin-projects";
import { Badge } from "@/components/shared/ui/badge";
import { formatDate } from "@/lib/utils";

export default function AdminProjectsPage() {
  const { data: projects, isLoading } = useAdminProjects();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Projects</h1>
      <div className="rounded-xl border overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b bg-muted/50 text-left text-xs font-medium text-muted-foreground">
              <th className="p-3">Name</th>
              <th className="p-3">Owner</th>
              <th className="p-3">Status</th>
              <th className="p-3">Tasks</th>
              <th className="p-3">Members</th>
              <th className="p-3">Created</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr>
                <td colSpan={6} className="p-4 text-center">
                  Loading...
                </td>
              </tr>
            ) : (
              projects?.map((p) => (
                <tr key={p._id} className="border-b text-sm">
                  <td className="p-3 font-medium">{p.name}</td>
                  <td className="p-3">{p.owner.name}</td>
                  <td className="p-3">
                    <Badge
                      variant={p.status === "active" ? "success" : "secondary"}
                    >
                      {p.status}
                    </Badge>
                  </td>
                  <td className="p-3">{p.taskCount}</td>
                  <td className="p-3">{p.memberCount}</td>
                  <td className="p-3 text-muted-foreground">
                    {formatDate(p.createdAt)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
