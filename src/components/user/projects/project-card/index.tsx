"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Calendar, Users, MoreVertical, FolderKanban } from "lucide-react";
import ProgressRing from "./progress-ring";
import TeamStack from "./team-stack";
import type { Project } from "@/types";
import Image from "next/image";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const progress =
    project.progress ??
    (project.taskCount?.total
      ? Math.round(
          (project.taskCount.completed / project.taskCount.total) * 100,
        )
      : 0);

  const getStatusStyle = (status: string) => {
    const styleMap: Record<string, React.CSSProperties> = {
      active: {
        backgroundColor: "rgba(16, 185, 129, 0.3)",
        color: "#059669",
        border: "1px solid rgba(16, 185, 129, 0.5)",
        fontWeight: "600",
        letterSpacing: "0.5px",
      },
      archived: {
        backgroundColor: "rgba(100, 116, 139, 0.3)",
        color: "#475569",
        border: "1px solid rgba(100, 116, 139, 0.5)",
        fontWeight: "600",
        letterSpacing: "0.5px",
      },
      deleted: {
        backgroundColor: "rgba(239, 68, 68, 0.3)",
        color: "#dc2626",
        border: "1px solid rgba(239, 68, 68, 0.5)",
        fontWeight: "600",
        letterSpacing: "0.5px",
      },
      suspended: {
        backgroundColor: "rgba(168, 85, 247, 0.3)",
        color: "#9333ea",
        border: "1px solid rgba(168, 85, 247, 0.5)",
        fontWeight: "600",
        letterSpacing: "0.5px",
      },
    };
    return styleMap[status] || styleMap.active;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.4 }}
      whileHover={{ y: -6 }}
      className="group"
    >
      <Link href={`/projects/${project._id}`}>
        <div className="relative rounded-2xl border-2 border-border bg-card p-5 transition-all duration-300 hover:border-primary/30 hover:shadow-xl overflow-hidden">
          {/* Animated gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-transparent to-primary/0 group-hover:from-primary/5 group-hover:to-primary/5 transition-all duration-500" />

          {/* Decorative corner */}
          <div className="absolute top-0 right-0 w-16 h-16 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-primary/30 rounded-tr-2xl" />
          </div>

          <div className="relative z-10">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                {project.coverImage ? (
                  <Image
                    src={project.coverImage || ""}
                    alt={project.name}
                    className="w-10 h-10 rounded-xl object-cover"
                    width={40}
                    height={40}
                  />
                ) : (
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                    <FolderKanban className="h-5 w-5 text-primary" />
                  </div>
                )}
                <div>
                  <h3 className="font-black tracking-tighter line-clamp-1">
                    {project.name}
                  </h3>
                  <span
                    className="inline-block text-xs px-2 py-0.5 rounded-full font-medium"
                    style={{
                      ...getStatusStyle(project.status),
                      display: "inline-block",
                      textDecoration: "none",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {project.status}
                  </span>
                </div>
              </div>
              <button className="opacity-0 group-hover:opacity-100 transition-opacity">
                <MoreVertical className="h-4 w-4 text-muted-foreground" />
              </button>
            </div>

            <p className="text-sm text-muted-foreground line-clamp-2 mb-4 min-h-[40px]">
              {project.description || "No description provided"}
            </p>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <TeamStack members={project.members} limit={3} />
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Users className="h-3 w-3" />
                  <span>{project.members.length}</span>
                </div>
              </div>
              <ProgressRing progress={progress} size={40} />
            </div>

            <div className="mt-4 pt-3 border-t border-border/50 flex items-center justify-between text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                <span>
                  Updated {new Date(project.updatedAt).toLocaleDateString()}
                </span>
              </div>
              <motion.div
                initial={{ x: -10, opacity: 0 }}
                whileHover={{ x: 0, opacity: 1 }}
                className="text-primary text-xs font-medium"
              >
                View details →
              </motion.div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
