"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface TeamStackProps {
  members: Array<{ user: { _id: string; name: string; avatar?: string } }>;
  limit?: number;
}

export default function TeamStack({ members, limit = 4 }: TeamStackProps) {
  const visible = members.slice(0, limit);
  const remaining = members.length - limit;

  // If no members, don't render anything
  if (members.length === 0) {
    return null;
  }

  return (
    <div className="flex -space-x-2">
      {visible.map((member) => (
        <motion.div
          key={member.user._id}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.05 }}
          whileHover={{ y: -4, scale: 1.1 }}
          className="relative"
        >
          <Image
            src={
              member.user.avatar ||
              `https://i.pravatar.cc/32?u=${member.user._id}`
            }
            alt={`${member.user.name}'s avatar`}
            className="h-7 w-7 rounded-full border-2 border-background object-cover"
            width={28}
            height={28}
            title={member.user.name}
          />
        </motion.div>
      ))}
      {remaining > 0 && (
        <div
          key={`remaining-${remaining}-${members.length}`}
          className="flex h-7 w-7 items-center justify-center rounded-full bg-muted text-xs font-medium border-2 border-background"
        >
          +{remaining}
        </div>
      )}
    </div>
  );
}
