// frontend/src/components/user/tasks/task-form.tsx
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createTaskSchema, CreateTaskForm } from "@/validations/task.schemas";
import { useCreateTask } from "@/features/user/hooks/use-tasks";
import { Button } from "@/components/shared/ui/button";
import { Input } from "@/components/shared/ui/input";
import { motion } from "framer-motion";
import { Plus, Loader2 } from "lucide-react";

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
    create(data, {
      onSuccess: () => {
        reset();
        onSuccess?.();
      },
    });
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col sm:flex-row gap-3 items-start sm:items-end bg-muted/30 rounded-xl p-4 border-2 border-border"
    >
      <div className="flex-1 w-full sm:max-w-[300px]">
        <Input
          label="Task title"
          {...register("title")}
          error={errors.title?.message}
          placeholder="What needs to be done?"
        />
      </div>
      <div className="w-full sm:w-32">
        <label className="text-sm font-medium block mb-1.5">Priority</label>
        <select
          {...register("priority")}
          className="w-full rounded-md border-2 border-border bg-background px-3 py-2 text-sm h-10"
        >
          <option value="medium">Medium</option>
          <option value="low">Low</option>
          <option value="high">High</option>
          <option value="urgent">Urgent</option>
        </select>
      </div>
      <div className="w-full sm:w-40">
        <Input label="Due date" type="date" {...register("dueDate")} />
      </div>
      <Button type="submit" disabled={isPending} className="gap-2 shrink-0">
        {isPending ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Plus className="h-4 w-4" />
        )}
        {isPending ? "Adding..." : "Add Task"}
      </Button>
    </motion.form>
  );
}
