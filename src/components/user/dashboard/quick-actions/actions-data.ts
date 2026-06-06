// frontend/src/components/user/dashboard/actions-data.ts
import { FolderKanban, PlusCircle, UserPlus } from "lucide-react";

export const QUICK_ACTIONS = [
  {
    href: "/projects/new",
    label: "New Project",
    icon: FolderKanban,
    color: "from-amber-500 to-orange-500",
    action: "link",
  },
  {
    href: "/tasks/new",
    label: "Create Task",
    icon: PlusCircle,
    color: "from-blue-500 to-indigo-500",
    action: "link",
  },
  {
    href: "/teams?invite=true",
    label: "Invite Member",
    icon: UserPlus,
    color: "from-violet-500 to-purple-500",
    action: "link",
  },
];
