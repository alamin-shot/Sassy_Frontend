"use client";

import { motion, useAnimation } from "framer-motion";
import Image from "next/image";
import { Sparkles, MessageSquare, CheckCircle, FolderPlus } from "lucide-react";
import { timeAgo } from "./helpers";
import type { ActivityFeedItem } from "@/types";
import { useEffect } from "react";

interface ActivityItemProps {
  item: ActivityFeedItem;
  index: number;
  showConnector: boolean;
}

const actionIconMap: Record<string, React.ElementType> = {
  created: Sparkles,
  commented: MessageSquare,
  completed: CheckCircle,
  added: FolderPlus,
};

export default function ActivityItem({
  item,
  index,
  showConnector,
}: ActivityItemProps) {
  const controls = useAnimation();
  const Icon = actionIconMap[item.action] || Sparkles;

  useEffect(() => {
    controls.start({ opacity: 1, x: 0 });
  }, [controls]);

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{
        delay: index * 0.08,
        duration: 0.4,
        type: "spring",
        bounce: 0.3,
      }}
      whileHover={{ x: 4 }}
      className="relative group"
    >
      <div className="flex items-start gap-3">
        <div className="relative flex-shrink-0">
          <motion.div
            whileHover={{ scale: 1.1 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <Image
              src={
                item.user.avatar ||
                `https://i.pravatar.cc/32?u=${item.user._id}`
              }
              alt=""
              className="h-8 w-8 rounded-full ring-2 ring-border group-hover:ring-primary/40 transition-all duration-300"
              width={32}
              height={32}
            />
          </motion.div>
          <motion.div
            className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-primary/20 flex items-center justify-center"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Icon className="h-2 w-2 text-primary" />
          </motion.div>
        </div>

        <div className="flex-1 min-w-0">
          <p className="text-sm">
            <span className="font-semibold">{item.user.name}</span>
            <span className="text-muted-foreground"> {item.action} </span>
            <motion.span
              className="font-medium inline-block"
              animate={{
                background: [
                  "linear-gradient(90deg, hsl(var(--foreground)), hsl(var(--primary)), hsl(var(--foreground)))",
                ],
                backgroundSize: ["200% auto"],
              }}
              transition={{ duration: 3, repeat: Infinity }}
              style={{
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                color: "transparent",
              }}
            >
              {item.target}
            </motion.span>
          </p>
          <motion.p
            className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: index * 0.08 + 0.2 }}
          >
            <span className="inline-block w-1 h-1 rounded-full bg-primary animate-pulse" />
            {timeAgo(item.timestamp)}
          </motion.p>
        </div>
      </div>

      {showConnector && (
        <motion.div
          className="absolute left-4 top-8 bottom-0 w-px bg-gradient-to-b from-primary/50 via-primary/20 to-transparent -translate-x-1/2"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ delay: index * 0.08 + 0.3, duration: 0.5 }}
        />
      )}
    </motion.div>
  );
}
