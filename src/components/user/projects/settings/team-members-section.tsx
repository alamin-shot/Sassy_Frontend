"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Users, UserPlus, Crown, Trash2 } from "lucide-react";
import { Button } from "@/components/shared/ui/button";
import Image from "next/image";
import InviteMemberModal from "./invite-member-modal";
import { useRemoveMember } from "@/features/user/hooks/use-remove-member";
import { useInviteMember } from "@/features/user/hooks/use-invite-member";

interface TeamMembersSectionProps {
  projectId: string;
  members: Array<{
    user: { _id: string; name: string; email: string; avatar?: string };
    role: string;
  }>;
  currentUserRole: string;
}

export default function TeamMembersSection({
  projectId,
  members,
  currentUserRole,
}: TeamMembersSectionProps) {
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const { mutate: removeMember, isPending: isRemoving } = useRemoveMember();
  const { mutate: inviteMember, isPending: isInviting } = useInviteMember();

  const canManageMembers =
    currentUserRole === "owner" || currentUserRole === "admin";

  return (
    <div className="p-6 border-b border-border">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
          <Users className="h-4 w-4 text-primary" />
        </div>
        <h2 className="text-lg font-black tracking-tighter">Team Members</h2>
        <div className="flex-1" />
        {canManageMembers && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsInviteModalOpen(true)}
          >
            <UserPlus className="h-3 w-3 mr-1" />
            Invite Member
          </Button>
        )}
      </div>

      <div className="space-y-2">
        {members.map((member, idx) => (
          <motion.div
            key={member.user._id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="flex items-center justify-between p-3 rounded-xl bg-muted/20 hover:bg-muted/40 transition-colors"
          >
            <div className="flex items-center gap-3">
              <Image
                src={
                  member.user.avatar ||
                  `https://i.pravatar.cc/40?u=${member.user._id}`
                }
                alt={member.user.name}
                className="h-10 w-10 rounded-full object-cover"
                width={40}
                height={40}
              />
              <div>
                <p className="font-medium text-sm flex items-center gap-2">
                  {member.user.name}
                  {member.role === "owner" && (
                    <span className="inline-flex items-center gap-1 text-[10px] bg-amber-500/10 text-amber-600 px-1.5 py-0.5 rounded-full">
                      <Crown className="h-2 w-2" />
                      Owner
                    </span>
                  )}
                  {member.role === "admin" && (
                    <span className="inline-flex items-center gap-1 text-[10px] bg-blue-500/10 text-blue-600 px-1.5 py-0.5 rounded-full">
                      Admin
                    </span>
                  )}
                </p>
                <p className="text-xs text-muted-foreground">
                  {member.user.email}
                </p>
              </div>
            </div>
            {canManageMembers && member.role !== "owner" && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() =>
                  removeMember({ projectId, memberId: member.user._id })
                }
                disabled={isRemoving}
                className="text-red-500 hover:text-red-600 hover:bg-red-500/10"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            )}
          </motion.div>
        ))}
      </div>

      <InviteMemberModal
        isOpen={isInviteModalOpen}
        onClose={() => setIsInviteModalOpen(false)}
        onInvite={(email, role) => inviteMember({ projectId, email, role })}
        isPending={isInviting}
      />
    </div>
  );
}
