"use client";

import { motion } from "framer-motion";
import SettingsHeader from "./settings-header";
import ProjectInfoSection from "./project-info-section";
import TeamMembersSection from "./team-members-section";
import DangerZone from "./danger-zone";
import type { Project } from "@/types";

interface ProjectSettingsProps {
  project: Project;
  currentUserRole: string;
}

export default function ProjectSettings({
  project,
  currentUserRole,
}: ProjectSettingsProps) {
  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <SettingsHeader />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="rounded-2xl border-2 border-border bg-card overflow-hidden"
        style={{ boxShadow: "var(--shadow-hard)" }}
      >
        <ProjectInfoSection project={project} />
        <TeamMembersSection
          projectId={project._id}
          members={project.members}
          currentUserRole={currentUserRole}
        />
        <DangerZone projectId={project._id} projectName={project.name} />
      </motion.div>
    </div>
  );
}
