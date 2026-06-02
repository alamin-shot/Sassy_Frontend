// frontend/src/components/admin/dashboard/recent-signups.tsx
import type { AdminUser } from "@/types";
import { formatDate } from "@/lib/utils";

export default function RecentSignups({ users }: { users: AdminUser[] }) {
  return (
    <div className="rounded-xl border bg-card p-5">
      <h3 className="font-semibold mb-4">Recent Signups</h3>
      <ul className="space-y-3">
        {users.slice(0, 5).map((u) => (
          <li key={u._id} className="flex items-center justify-between text-sm">
            <div>
              <p className="font-medium">{u.name}</p>
              <p className="text-muted-foreground">{u.email}</p>
            </div>
            <span className="text-xs text-muted-foreground">
              {formatDate(u.createdAt)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
