// frontend/src/components/user/settings/profile-form.tsx
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useUpdateProfile } from "@/features/user/hooks/use-user-settings";
import { useAppSelector } from "@/store/hooks";
import { Button } from "@/components/shared/ui/button";
import { Input } from "@/components/shared/ui/input";

const profileSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
});

type ProfileFormData = z.infer<typeof profileSchema>;

export default function ProfileForm() {
  const user = useAppSelector((state) => state.auth.user);
  const { mutate: update, isPending } = useUpdateProfile();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: { name: user?.name || "" },
  });

  const onSubmit = (data: ProfileFormData) => update(data);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input label="Name" {...register("name")} error={errors.name?.message} />
      <div className="text-sm text-muted-foreground">Email: {user?.email}</div>
      <Button type="submit" disabled={isPending}>
        {isPending ? "Saving..." : "Save changes"}
      </Button>
    </form>
  );
}
