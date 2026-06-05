"use client";

import { useState } from "react";
import { AlertTriangle, Trash2 } from "lucide-react";
import { Button } from "@/components/shared/ui/button";
import DeleteConfirmModal from "./delete-confirm-modal";
import { useDeleteProject } from "../../../../features/user/hooks/use-delete-project";

interface DangerZoneProps {
  projectId: string;
  projectName: string;
}

export default function DangerZone({
  projectId,
  projectName,
}: DangerZoneProps) {
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const { mutate: deleteProject, isPending } = useDeleteProject();

  return (
    <div className="p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-8 h-8 rounded-lg bg-red-500/10 flex items-center justify-center">
          <AlertTriangle className="h-4 w-4 text-red-500" />
        </div>
        <h2 className="text-lg font-black tracking-tighter text-red-500">
          Danger Zone
        </h2>
      </div>

      <div className="rounded-xl bg-red-500/5 border border-red-500/20 p-4">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <p className="font-semibold text-sm">Delete this project</p>
            <p className="text-xs text-muted-foreground">
              Once deleted, this action cannot be undone. All data will be
              permanently lost.
            </p>
          </div>
          <Button
            variant="destructive"
            onClick={() => setShowDeleteModal(true)}
            className="gap-2"
          >
            <Trash2 className="h-4 w-4" />
            Delete Project
          </Button>
        </div>
      </div>

      <DeleteConfirmModal
        isOpen={showDeleteModal}
        projectName={projectName}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={() => deleteProject(projectId)}
        isPending={isPending}
      />
    </div>
  );
}
