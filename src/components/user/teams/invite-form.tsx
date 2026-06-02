// frontend/src/components/user/teams/invite-form.tsx
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useInviteMember } from "@/features/user/hooks/use-teams";
import { Button } from "@/components/shared/ui/button";
import { Input } from "@/components/shared/ui/input";

const inviteSchema = z.object({
  email: z.string().email(),
  role: z.enum(["editor", "viewer"]),
});

type InviteFormData = z.infer<typeof inviteSchema>;

export default function InviteForm() {
  const { mutate: invite, isPending } = useInviteMember();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<InviteFormData>({
    resolver: zodResolver(inviteSchema),
    defaultValues: { role: "editor" },
  });

  const onSubmit = (data: InviteFormData) => {
    invite(data, { onSuccess: () => reset() });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex gap-3 items-end">
      <div className="flex-1">
        <Input
          label="Email"
          {...register("email")}
          error={errors.email?.message}
          placeholder="colleague@example.com"
        />
      </div>
      <div>
        <label className="text-sm font-medium">Role</label>
        <select
          {...register("role")}
          className="mt-1 w-full rounded-md border bg-background px-3 py-2 text-sm"
        >
          <option value="editor">Editor</option>
          <option value="viewer">Viewer</option>
        </select>
      </div>
      <Button type="submit" disabled={isPending}>
        {isPending ? "Inviting..." : "Invite"}
      </Button>
    </form>
  );
}
