import InviteForm from "@/components/user/teams/invite-form";
import TeamMemberList from "@/components/user/teams/team-member-list";

export default function TeamsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">Team</h1>
      <InviteForm />
      <TeamMemberList />
    </div>
  );
}
