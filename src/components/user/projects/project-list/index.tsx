"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Calendar, Users, ChevronRight, FolderKanban } from "lucide-react";
import type { Project } from "@/types";

interface ProjectListProps {
  projects: Project[];
}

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

export default function ProjectList({ projects }: ProjectListProps) {
  return (
    <div className="rounded-2xl border-2 border-border bg-card overflow-hidden">
      {/* Table Header */}
      <div className="grid grid-cols-12 gap-4 px-6 py-4 bg-muted/30 border-b-2 border-border">
        <div className="col-span-5">
          <span className="text-xs font-bold tracking-wider text-muted-foreground uppercase">
            Project
          </span>
        </div>
        <div className="col-span-2">
          <span className="text-xs font-bold tracking-wider text-muted-foreground uppercase">
            Status
          </span>
        </div>
        <div className="col-span-2">
          <span className="text-xs font-bold tracking-wider text-muted-foreground uppercase">
            Team
          </span>
        </div>
        <div className="col-span-2">
          <span className="text-xs font-bold tracking-wider text-muted-foreground uppercase">
            Updated
          </span>
        </div>
        <div className="col-span-1">
          <span className="text-xs font-bold tracking-wider text-muted-foreground uppercase"></span>
        </div>
      </div>

      {/* Table Rows */}
      <div className="divide-y divide-border">
        {projects.map((project, idx) => {
          const progress =
            project.progress ??
            (project.taskCount?.total
              ? Math.round(
                  (project.taskCount.completed / project.taskCount.total) * 100,
                )
              : 0);

          return (
            <motion.div
              key={project._id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05, duration: 0.3 }}
              whileHover={{ backgroundColor: "hsl(var(--muted)/0.3)" }}
              className="group"
            >
              <Link href={`/projects/${project._id}`}>
                <div className="grid grid-cols-12 gap-4 px-6 py-4 items-center">
                  {/* Project Name */}
                  <div className="col-span-5 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center flex-shrink-0">
                      <FolderKanban className="h-4 w-4 text-primary" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-sm truncate">
                        {project.name}
                      </p>
                      <p className="text-xs text-muted-foreground truncate">
                        {project.description || "No description"}
                      </p>
                    </div>
                  </div>

                  {/* Status */}
                  <div className="col-span-2">
                    <span
                      className="inline-block text-xs px-2 py-1 rounded-full font-medium"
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

                  {/* Team Members */}
                  <div className="col-span-2">
                    <div className="flex items-center gap-2">
                      <div className="flex -space-x-2">
                        {project.members.slice(0, 3).map((member) => (
                          <div
                            key={member.user._id}
                            className="h-6 w-6 rounded-full bg-gradient-to-br from-primary/30 to-primary/10 border-2 border-background flex items-center justify-center"
                            title={member.user.name}
                          >
                            <span className="text-[10px] font-medium text-primary">
                              {member.user.name.charAt(0)}
                            </span>
                          </div>
                        ))}
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {project.members.length}
                      </span>
                    </div>
                  </div>

                  {/* Updated Date */}
                  <div className="col-span-2">
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Calendar className="h-3 w-3" />
                      <span>
                        {new Date(project.updatedAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  {/* Progress & Action */}
                  <div className="col-span-1 flex items-center justify-end gap-3">
                    <div className="hidden sm:block">
                      <div className="w-12 h-12 relative">
                        <svg className="transform -rotate-90 w-12 h-12">
                          <circle
                            cx={22}
                            cy={22}
                            r={18}
                            fill="none"
                            stroke="hsl(var(--muted))"
                            strokeWidth="2.5"
                          />
                          <motion.circle
                            cx={22}
                            cy={22}
                            r={18}
                            fill="none"
                            stroke="hsl(var(--primary))"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            initial={{ strokeDashoffset: 113.09 }}
                            animate={{
                              strokeDashoffset:
                                113.09 - (progress / 100) * 113.09,
                            }}
                            transition={{ duration: 0.8 }}
                            style={{
                              strokeDasharray: 113.09,
                            }}
                          />
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-[10px] font-bold">
                            {progress}%
                          </span>
                        </div>
                      </div>
                    </div>
                    <ChevronRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
