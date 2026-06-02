// frontend/src/components/user/dashboard/quick-actions.tsx
import { motion } from "framer-motion";
import Link from "next/link";
import { PlusCircle, FolderKanban, UserPlus } from "lucide-react";

const actions = [
  { href: "/projects/new", label: "New Project", icon: FolderKanban },
  { href: "/tasks?new=true", label: "Create Task", icon: PlusCircle },
  { href: "/teams?invite=true", label: "Invite Member", icon: UserPlus },
];

export default function QuickActions() {
  return (
    <div className="rounded-xl border bg-card p-5">
      <h3 className="font-semibold mb-4">Quick Actions</h3>
      <div className="grid gap-3 sm:grid-cols-3">
        {actions.map((action) => (
          <Link key={action.label} href={action.href}>
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex flex-col items-center gap-2 rounded-lg border border-dashed p-4 text-center transition-colors hover:bg-accent"
            >
              <action.icon className="h-6 w-6 text-primary" />
              <span className="text-sm font-medium">{action.label}</span>
            </motion.div>
          </Link>
        ))}
      </div>
    </div>
  );
}
