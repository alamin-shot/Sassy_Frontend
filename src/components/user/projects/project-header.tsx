"use client";

import { motion } from "framer-motion";
import type { Project } from "@/types";
import { Button } from "@/components/shared/ui/button";
import { Users, Calendar, Settings, ArrowLeft, ImageIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

interface ProjectHeaderProps {
  project: Project;
}

const statusColors = {
  active: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
  archived: "bg-slate-500/10 text-slate-500 border-slate-500/20",
  pending: "bg-amber-500/10 text-amber-600 border-amber-500/20",
};

export default function ProjectHeader({ project }: ProjectHeaderProps) {
  const router = useRouter();
  const [imageError, setImageError] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative"
    >
      {/* Back button */}
      <button
        onClick={() => router.back()}
        className="mb-4 flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group"
      >
        <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
        Back to projects
      </button>

      <div
        className="rounded-2xl border-2 border-border bg-card overflow-hidden"
        style={{ boxShadow: "var(--shadow-hard)" }}
      >
        {/* Cover Image Banner */}
        {project.coverImage && !imageError ? (
          <div className="relative h-32 md:h-40 w-full bg-gradient-to-r from-primary/20 to-primary/5">
            <Image
              src={project.coverImage}
              alt={`${project.name} cover`}
              fill
              className="object-cover"
              onError={() => setImageError(true)}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          </div>
        ) : (
          <div className="h-32 md:h-40 w-full bg-gradient-to-r from-primary/20 via-primary/10 to-primary/5 flex items-center justify-center">
            <ImageIcon className="h-12 w-12 text-primary/30" />
          </div>
        )}

        <div className="p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                {/* Project Avatar/Icon */}
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/30 to-primary/10 flex items-center justify-center border-2 border-primary/20">
                  {project.coverImage && !imageError ? (
                    <Image
                      src={project.coverImage}
                      alt={project.name}
                      width={48}
                      height={48}
                      className="rounded-xl object-cover w-12 h-12"
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-lg bg-primary/30" />
                  )}
                </div>
                <div>
                  <h1 className="text-2xl font-black tracking-tighter">
                    {project.name}
                  </h1>
                  <div className="flex items-center gap-2 mt-1">
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full border ${statusColors[project.status as keyof typeof statusColors] || statusColors.active}`}
                    >
                      {project.status}
                    </span>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      Created {new Date(project.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>
              <p className="text-muted-foreground text-sm max-w-2xl">
                {project.description || "No description provided"}
              </p>
            </div>

            <div className="flex items-center gap-3">
              {/* Team avatars */}
              <div className="flex -space-x-2">
                {project.members.slice(0, 4).map((member) => (
                  <div key={member.user._id} className="relative group/avatar">
                    <Image
                      src={
                        member.user.avatar ||
                        `https://i.pravatar.cc/32?u=${member.user._id}`
                      }
                      alt={member.user.name}
                      className="h-8 w-8 rounded-full border-2 border-background object-cover"
                      width={32}
                      height={32}
                    />
                    <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 opacity-0 group-hover/avatar:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10">
                      <div className="bg-popover text-popover-foreground text-xs px-2 py-1 rounded shadow-lg">
                        {member.user.name}
                      </div>
                    </div>
                  </div>
                ))}
                {project.members.length > 4 && (
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-xs font-medium border-2 border-background">
                    +{project.members.length - 4}
                  </div>
                )}
              </div>

              <Link href={`/projects/${project._id}/settings`}>
                <Button variant="outline" size="sm" className="gap-2">
                  <Settings className="h-4 w-4" />
                  Settings
                </Button>
              </Link>
            </div>
          </div>

          {/* Stats row */}
          <div className="mt-6 pt-4 border-t border-border/50 flex flex-wrap gap-6">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">
                <span className="font-semibold">{project.members.length}</span>
                <span className="text-muted-foreground"> members</span>
              </span>
            </div>
            {project.taskCount && (
              <>
                <div className="flex items-center gap-2">
                  <div className="h-4 w-px bg-border" />
                  <span className="text-sm">
                    <span className="font-semibold">
                      {project.taskCount.total}
                    </span>
                    <span className="text-muted-foreground"> total tasks</span>
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-4 w-px bg-border" />
                  <span className="text-sm">
                    <span className="font-semibold text-emerald-600">
                      {project.taskCount.completed}
                    </span>
                    <span className="text-muted-foreground"> completed</span>
                  </span>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
