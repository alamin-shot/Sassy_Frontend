// frontend/src/components/user/teams/team-member-list.tsx
"use client";

import {
  useTeamMembers,
  useRemoveMember,
} from "@/features/user/hooks/use-teams";
import MemberCard from "./member-card";
import { useAppSelector } from "@/store/hooks";

export default function TeamMemberList() {
  const { data: members, isLoading } = useTeamMembers();
  const user = useAppSelector((state) => state.auth.user);
  const { mutate: removeMember } = useRemoveMember();

  if (isLoading) {
    return <div className="space-y-3">Loading members...</div>;
  }

  return (
    <div className="space-y-3">
      {members?.map((member) => (
        <MemberCard
          key={member.user._id}
          member={member}
          isOwner={member.role === "owner" || user?.role === "admin"}
          onRemove={removeMember}
        />
      ))}
    </div>
  );
}
