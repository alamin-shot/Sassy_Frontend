// frontend/src/components/user/layout/sidebar.tsx
"use client";

import { motion } from "framer-motion";
import { useAppSelector } from "@/store/hooks";
import SidebarNav from "./sidebar-nav";

export default function Sidebar() {
  const open = useAppSelector((state) => state.ui.sidebarOpen);

  return (
    <motion.aside
      initial={false}
      animate={{ width: open ? 240 : 72, opacity: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="hidden h-screen flex-col border-r bg-card md:flex"
    >
      <div className="flex h-14 items-center justify-center border-b px-4">
        <span className="font-bold text-lg truncate">
          {open ? "SaaSify" : "S"}
        </span>
      </div>
      <div className="flex-1 overflow-y-auto py-4">
        <SidebarNav />
      </div>
    </motion.aside>
  );
}
