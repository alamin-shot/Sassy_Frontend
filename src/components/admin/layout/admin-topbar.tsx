// frontend/src/components/admin/layout/admin-topbar.tsx
"use client";

import { useLogout } from "@/features/auth/hooks/use-logout";
import { Button } from "@/components/shared/ui/button";
import { LogOut } from "lucide-react";

export default function AdminTopbar() {
  const { mutate: logout } = useLogout();

  return (
    <header className="h-14 border-b bg-background flex items-center justify-end px-6">
      <Button variant="outline" size="sm" onClick={() => logout()}>
        <LogOut className="h-4 w-4 mr-2" /> Logout
      </Button>
    </header>
  );
}
