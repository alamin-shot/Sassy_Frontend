// frontend/src/components/user/dashboard/activity-feed.tsx
import { motion } from "framer-motion";
import type { ActivityFeedItem } from "@/types";
import Image from "next/image";

function timeAgo(timestamp: string): string {
  const diff = Date.now() - new Date(timestamp).getTime();
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

export default function ActivityFeed({ items }: { items: ActivityFeedItem[] }) {
  return (
    <div className="rounded-xl border bg-card p-5">
      <h3 className="font-semibold mb-4">Recent Activity</h3>
      <ul className="space-y-3">
        {items.map((item, i) => (
          <motion.li
            key={item.id}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            className="flex items-center gap-3 text-sm"
          >
            <Image
              src={
                item.user.avatar ||
                `https://i.pravatar.cc/24?u=${item.user._id}`
              }
              alt=""
              className="h-6 w-6 rounded-full"
              width={24}
              height={24}
            />
            <span>
              <strong>{item.user.name}</strong> {item.action}{" "}
              <span className="text-muted-foreground">{item.target}</span>
            </span>
            <span className="ml-auto text-xs text-muted-foreground">
              {timeAgo(item.timestamp)}
            </span>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
