// frontend/src/components/user/projects/project-members.tsx
import type { Project } from "@/types";
import { Badge } from "@/components/shared/ui/badge";
import { Button } from "@/components/shared/ui/button";
import { X } from "lucide-react";
import { useState } from "react";

// Since we haven't created a specific remove member hook, we'll inline the mutation here with a simple wrapper.
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { removeMember } from "@/features/user/services/projects.service";
import { projectKeys } from "@/lib/query-keys";
import toast from "react-hot-toast";
import Image from "next/image";

interface ProjectMembersProps {
  project: Project;
  isOwner: boolean;
}

export default function ProjectMembers({
  project,
  isOwner,
}: ProjectMembersProps) {
  const queryClient = useQueryClient();
  const [removing, setRemoving] = useState<string | null>(null);

  const { mutate: remove } = useMutation({
    mutationFn: (memberId: string) => removeMember(project._id, memberId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: projectKeys.detail(project._id),
      });
      toast.success("Member removed");
    },
    onError: (error: Error) => toast.error(error.message),
    onSettled: () => setRemoving(null),
  });

  return (
    <div className="space-y-2">
      {project.members.map((member) => (
        <div
          key={member.user._id}
          className="flex items-center justify-between rounded-lg border p-3"
        >
          <div className="flex items-center gap-3">
            <Image
              src={
                member.user.avatar ||
                `https://i.pravatar.cc/32?u=${member.user._id}`
              }
              className="h-8 w-8 rounded-full"
              alt=""
              width={32}
              height={32}
            />
            <div>
              <p className="text-sm font-medium">{member.user.name}</p>
              <p className="text-xs text-muted-foreground">
                {member.user.email}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline">{member.role}</Badge>
            {isOwner && member.role !== "owner" && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setRemoving(member.user._id);
                  remove(member.user._id);
                }}
                disabled={removing === member.user._id}
              >
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
