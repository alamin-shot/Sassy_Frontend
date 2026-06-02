// frontend/src/components/admin/users/user-detail-panel.tsx
import type { AdminUser } from "@/types";
import { Badge } from "@/components/shared/ui/badge";
import { formatDate } from "@/lib/utils";
import Image from "next/image";

interface UserDetailPanelProps {
  user: AdminUser;
}

export default function UserDetailPanel({ user }: UserDetailPanelProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <Image
          src={`https://i.pravatar.cc/48?u=${user._id}`}
          className="h-12 w-12 rounded-full"
          alt=""
          width={48}
          height={48}
        />
        <div>
          <h2 className="text-lg font-bold">{user.name}</h2>
          <p className="text-sm text-muted-foreground">{user.email}</p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <span className="text-muted-foreground">Role:</span>{" "}
          <Badge variant="outline">{user.role}</Badge>
        </div>
        <div>
          <span className="text-muted-foreground">Status:</span>{" "}
          <Badge variant={user.status === "active" ? "success" : "destructive"}>
            {user.status}
          </Badge>
        </div>
        <div>
          <span className="text-muted-foreground">Projects Owned:</span>{" "}
          {user.projectsOwned}
        </div>
        <div>
          <span className="text-muted-foreground">Tasks Completed:</span>{" "}
          {user.tasksCompleted}
        </div>
        <div className="col-span-2">
          <span className="text-muted-foreground">Joined:</span>{" "}
          {formatDate(user.createdAt)}
        </div>
      </div>
    </div>
  );
}
