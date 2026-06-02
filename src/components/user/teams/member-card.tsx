// frontend/src/components/user/teams/member-card.tsx
import type { TeamMember } from "@/types";
import { Badge } from "@/components/shared/ui/badge";
import { Button } from "@/components/shared/ui/button";
import { X } from "lucide-react";
import Image from "next/image";

interface MemberCardProps {
  member: TeamMember;
  isOwner: boolean;
  onRemove: (id: string) => void;
}

export default function MemberCard({
  member,
  isOwner,
  onRemove,
}: MemberCardProps) {
  return (
    <div className="flex items-center justify-between rounded-lg border p-3">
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
          <p className="text-xs text-muted-foreground">{member.user.email}</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Badge variant="outline">{member.role}</Badge>
        {isOwner && member.role !== "owner" && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onRemove(member.user._id)}
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
}
