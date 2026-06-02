// frontend/src/components/admin/users/users-table.tsx
"use client";

import { useAdminUsers } from "@/features/admin/hooks/use-admin-users";

import type { DataTableColumn } from "@/components/shared/data-table/columns.types";
import type { AdminUser } from "@/types";
import { Badge } from "@/components/shared/ui/badge";

import DataTable from "@/components/shared/data-table/data-table";
import UserActionsMenu from "./user-actions-menu";

const columns: DataTableColumn<AdminUser>[] = [
  { accessorKey: "name", header: "Name" },
  { accessorKey: "email", header: "Email" },
  {
    accessorKey: "role",
    header: "Role",
    cell: ({ getValue }) => (
      <Badge variant="outline">{getValue<string>()}</Badge>
    ),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ getValue }) => (
      <Badge
        variant={getValue<string>() === "active" ? "success" : "destructive"}
      >
        {getValue<string>()}
      </Badge>
    ),
  },
  {
    id: "actions",
    cell: ({ row }) => <UserActionsMenu user={row.original} />,
  },
];

export default function UsersTable() {
  const { data: users, isLoading } = useAdminUsers();
  return (
    <DataTable columns={columns} data={users || []} isLoading={isLoading} />
  );
}
