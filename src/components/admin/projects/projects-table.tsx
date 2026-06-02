// frontend/src/components/admin/projects/projects-table.tsx
"use client";

import { useAdminProjects } from "@/features/admin/hooks/use-admin-projects";

import type { DataTableColumn } from "@/components/shared/data-table/columns.types";
import type { AdminProject } from "@/types";
import { Badge } from "@/components/shared/ui/badge";
import { formatDate } from "@/lib/utils";
import DataTable from "@/components/shared/data-table/data-table";

const columns: DataTableColumn<AdminProject>[] = [
  { accessorKey: "name", header: "Name" },
  {
    accessorKey: "owner.name",
    header: "Owner",
    cell: ({ row }) => (
      <span className="font-medium">{row.original.owner.name}</span>
    ),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ getValue }) => (
      <Badge
        variant={getValue<string>() === "active" ? "success" : "secondary"}
      >
        {getValue<string>()}
      </Badge>
    ),
  },
  { accessorKey: "taskCount", header: "Tasks" },
  { accessorKey: "memberCount", header: "Members" },
  {
    accessorKey: "createdAt",
    header: "Created",
    cell: ({ getValue }) => (
      <span className="text-muted-foreground text-sm">
        {formatDate(getValue<string>())}
      </span>
    ),
  },
];

export default function ProjectsTable() {
  const { data: projects, isLoading } = useAdminProjects();
  return (
    <DataTable columns={columns} data={projects || []} isLoading={isLoading} />
  );
}
