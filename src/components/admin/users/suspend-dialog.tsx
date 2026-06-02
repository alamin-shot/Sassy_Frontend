// frontend/src/components/admin/users/suspend-dialog.tsx
"use client";

import ConfirmDialog from "@/components/shared/modal/confirm-dialog";
import type { AdminUser } from "@/types";
import { useUpdateUserStatus } from "@/features/admin/hooks/use-admin-users";

interface SuspendDialogProps {
  open: boolean;
  user: AdminUser;
  onClose: () => void;
}

export default function SuspendDialog({
  open,
  user,
  onClose,
}: SuspendDialogProps) {
  const { mutate: updateUser } = useUpdateUserStatus();

  return (
    <ConfirmDialog
      open={open}
      onClose={onClose}
      onConfirm={() => {
        updateUser({
          userId: user._id,
          updates: { isActive: !user.isActive || user.status !== "active" },
        });
        onClose();
      }}
      title={user.status === "active" ? "Suspend User" : "Activate User"}
      message={`Are you sure you want to ${user.status === "active" ? "suspend" : "activate"} ${user.name}?`}
      confirmLabel={user.status === "active" ? "Suspend" : "Activate"}
      destructive={user.status === "active"}
    />
  );
}
