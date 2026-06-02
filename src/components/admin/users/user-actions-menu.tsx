// frontend/src/components/admin/users/user-actions-menu.tsx
"use client";

import { useState } from "react";
import { Button } from "@/components/shared/ui/button";
import { MoreHorizontal } from "lucide-react";
import type { AdminUser } from "@/types";
import { useUpdateUserStatus } from "@/features/admin/hooks/use-admin-users";
import SuspendDialog from "./suspend-dialog";

export default function UserActionsMenu({ user }: { user: AdminUser }) {
  const [open, setOpen] = useState(false);
  const { mutate: updateUser } = useUpdateUserStatus();

  return (
    <div className="relative">
      <Button variant="ghost" size="sm" onClick={() => setOpen(!open)}>
        <MoreHorizontal className="h-4 w-4" />
      </Button>
      {open && (
        <div className="absolute right-0 z-10 mt-2 w-40 rounded-md border bg-background shadow-lg">
          <button
            className="block w-full px-4 py-2 text-left text-sm hover:bg-muted"
            onClick={() => {
              updateUser({
                userId: user._id,
                updates: { isActive: user.status !== "active" },
              });
              setOpen(false);
            }}
          >
            {user.status === "active" ? "Suspend" : "Activate"}
          </button>
          <button
            className="block w-full px-4 py-2 text-left text-sm hover:bg-muted"
            onClick={() => {
              updateUser({
                userId: user._id,
                updates: { role: user.role === "admin" ? "user" : "admin" },
              });
              setOpen(false);
            }}
          >
            {user.role === "admin" ? "Remove admin" : "Make admin"}
          </button>
        </div>
      )}
      <SuspendDialog
        open={false} // We'll control suspend dialog via specific state
        user={user}
        onClose={() => {}}
      />
    </div>
  );
}
