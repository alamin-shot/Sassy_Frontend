"use client";

import ActivityItem from "./activity-item";
import type { ActivityFeedItem } from "@/types";
import { useEffect, useState } from "react";

interface ActivityFeedProps {
  items: ActivityFeedItem[];
}

export default function ActivityFeed({ items }: ActivityFeedProps) {
  const [visibleCount, setVisibleCount] = useState(5);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisibleCount((prev) => Math.min(prev + 1, items.length));
    }, 100);
    return () => clearInterval(interval);
  }, [items.length]);

  return (
    <div className="relative">
      <div
        className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none opacity-[0.03]"
        style={{ backgroundImage: "var(--grain)" }}
      />

      <div
        className="rounded-2xl border-2 border-border bg-card p-6"
        style={{ boxShadow: "var(--shadow-hard)" }}
      >
        <div className="flex items-center gap-2 mb-6 pb-2 border-b-2 border-border/50">
          <div className="w-1 h-6 bg-primary rounded-full" />
          <h3 className="font-black tracking-tighter">Activity Stream</h3>
          <span className="text-xs text-muted-foreground ml-auto">
            {items.length} updates
          </span>
        </div>

        <div className="space-y-4 max-h-[320px] overflow-y-auto pr-2 custom-scrollbar">
          {items.slice(0, visibleCount).map((item, i) => (
            <ActivityItem
              key={item.id}
              item={item}
              index={i}
              showConnector={i < items.slice(0, visibleCount).length - 1}
            />
          ))}
        </div>

        {visibleCount < items.length && (
          <button
            onClick={() => setVisibleCount(items.length)}
            className="mt-4 w-full text-center text-xs text-muted-foreground hover:text-primary transition-colors py-2 border-t border-border/50 pt-4"
          >
            Load more activity →
          </button>
        )}
      </div>
    </div>
  );
}
