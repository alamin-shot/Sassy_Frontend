// frontend/src/components/user/layout/topbar.tsx
"use client";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { toggleSidebar } from "@/store/slices/ui.slice";
import { useLogout } from "@/features/auth/hooks/use-logout";
import { Button } from "@/components/shared/ui/button";
import { Menu, LogOut, User } from "lucide-react";
import Link from "next/link";

export default function Topbar() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const { mutate: logout } = useLogout();

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b bg-background px-4 md:px-6">
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => dispatch(toggleSidebar())}
          className="hidden md:inline-flex"
        >
          <Menu className="h-5 w-5" />
        </Button>
        <h2 className="text-sm font-medium md:hidden">SaaSify</h2>
      </div>
      <div className="flex items-center gap-3">
        <Link href="/settings/profile">
          <Button variant="ghost" size="sm">
            <User className="h-4 w-4 mr-2" />
            <span className="hidden sm:inline">{user?.name}</span>
          </Button>
        </Link>
        <Button variant="outline" size="sm" onClick={() => logout()}>
          <LogOut className="h-4 w-4" />
        </Button>
      </div>
    </header>
  );
}
