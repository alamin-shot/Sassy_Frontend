// frontend/src/components/user/tasks/task-form.tsx
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createTaskSchema, CreateTaskForm } from "@/validations/task.schemas";
import { useCreateTask } from "@/features/user/hooks/use-tasks";
import { Button } from "@/components/shared/ui/button";
import { Input } from "@/components/shared/ui/input";

export default function TaskForm({
  projectId,
  onSuccess,
}: {
  projectId: string;
  onSuccess?: () => void;
}) {
  const { mutate: create, isPending } = useCreateTask(projectId);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<CreateTaskForm>({
    resolver: zodResolver(createTaskSchema),
  });

  const onSubmit = (data: CreateTaskForm) => {
    create((({ assignee, ...rest }) => rest)(data), {
      onSuccess: () => {
        reset();
        onSuccess?.();
      },
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input
        label="Task title"
        {...register("title")}
        error={errors.title?.message}
        placeholder="What needs to be done?"
      />
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium">Priority</label>
          <select
            {...register("priority")}
            className="w-full mt-1 rounded-md border bg-background px-3 py-2 text-sm"
          >
            <option value="">Select</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="urgent">Urgent</option>
          </select>
        </div>
        <Input label="Due date" type="date" {...register("dueDate")} />
      </div>
      <Button type="submit" disabled={isPending}>
        {isPending ? "Adding..." : "Add task"}
      </Button>
    </form>
  );
}
