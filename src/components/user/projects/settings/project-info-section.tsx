"use client";

import { useState } from "react";
import { Edit2, Save, X, Calendar } from "lucide-react";
import { Button } from "@/components/shared/ui/button";
import { Input } from "@/components/shared/ui/input";
import { useUpdateProject } from "@/features/user/hooks/use-update-project";

interface ProjectInfoSectionProps {
  project: {
    _id: string;
    name: string;
    description?: string;
    createdAt: string;
    updatedAt: string;
  };
}

export default function ProjectInfoSection({
  project,
}: ProjectInfoSectionProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(project.name);
  const [editedDescription, setEditedDescription] = useState(
    project.description || "",
  );
  const { mutate: updateProject, isPending } = useUpdateProject();

  const handleSave = () => {
    updateProject({
      id: project._id,
      data: { name: editedName, description: editedDescription },
    });
    setIsEditing(false);
  };

  return (
    <div className="p-6 border-b border-border">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
            <Edit2 className="h-4 w-4 text-primary" />
          </div>
          <h2 className="text-lg font-black tracking-tighter">
            Project Information
          </h2>
        </div>
        {!isEditing ? (
          <Button variant="ghost" size="sm" onClick={() => setIsEditing(true)}>
            <Edit2 className="h-3 w-3 mr-1" />
            Edit
          </Button>
        ) : (
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsEditing(false)}
              disabled={isPending}
            >
              <X className="h-3 w-3 mr-1" />
              Cancel
            </Button>
            <Button size="sm" onClick={handleSave} disabled={isPending}>
              <Save className="h-3 w-3 mr-1" />
              {isPending ? "Saving..." : "Save"}
            </Button>
          </div>
        )}
      </div>

      {!isEditing ? (
        <div className="space-y-3">
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wider">
              Project Name
            </p>
            <p className="text-lg font-semibold mt-1">{project.name}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wider">
              Description
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              {project.description || "No description provided"}
            </p>
          </div>
          <div className="flex gap-4 pt-2">
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">
                Created
              </p>
              <p className="text-sm mt-1 flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                {new Date(project.createdAt).toLocaleDateString()}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">
                Last Updated
              </p>
              <p className="text-sm mt-1">
                {new Date(project.updatedAt).toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <Input
            label="Project Name"
            value={editedName}
            onChange={(e) => setEditedName(e.target.value)}
            placeholder="Project name"
          />
          <div className="space-y-1.5">
            <label className="text-sm font-medium">Description</label>
            <textarea
              value={editedDescription}
              onChange={(e) => setEditedDescription(e.target.value)}
              rows={3}
              className="w-full rounded-xl border-2 border-border bg-background px-4 py-2.5 text-sm focus:border-primary/50 focus:outline-none transition-colors resize-none"
              placeholder="Project description"
            />
          </div>
        </div>
      )}
    </div>
  );
}
