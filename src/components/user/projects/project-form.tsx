// frontend/src/components/user/projects/project-form.tsx
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  createProjectSchema,
  CreateProjectForm,
} from "@/validations/project.schemas";
import { useCreateProject } from "@/features/user/hooks/use-projects";
import { Button } from "@/components/shared/ui/button";
import { Input } from "@/components/shared/ui/input";
import { useRouter } from "next/navigation";

export default function ProjectForm({ onSuccess }: { onSuccess?: () => void }) {
  const router = useRouter();
  const { mutate: create, isPending } = useCreateProject();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateProjectForm>({
    resolver: zodResolver(createProjectSchema),
  });

  const onSubmit = (data: CreateProjectForm) => {
    create(data, {
      onSuccess: () => {
        if (onSuccess) onSuccess();
        else router.push("/projects");
      },
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input
        label="Project name"
        {...register("name")}
        error={errors.name?.message}
        placeholder="My awesome project"
      />
      <div className="space-y-1.5">
        <label className="text-sm font-medium">Description</label>
        <textarea
          {...register("description")}
          rows={3}
          className="w-full rounded-md border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          placeholder="What's this project about?"
        />
      </div>
      <Button type="submit" disabled={isPending}>
        {isPending ? "Creating..." : "Create project"}
      </Button>
    </form>
  );
}
