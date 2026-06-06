// frontend/src/components/user/tasks/new-task-form.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useProjects } from "@/features/user/hooks/use-projects";
import { useCreateTask } from "@/features/user/hooks/use-tasks";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createTaskSchema, CreateTaskForm } from "@/validations/task.schemas";
import { Button } from "@/components/shared/ui/button";
import { Input } from "@/components/shared/ui/input";
import { motion } from "framer-motion";
import { ArrowRight, Loader2, ChevronDown, Calendar, Flag } from "lucide-react";
import toast from "react-hot-toast";

const priorityOptions = [
  { value: "low", label: "Low", color: "text-slate-500" },
  { value: "medium", label: "Medium", color: "text-blue-500" },
  { value: "high", label: "High", color: "text-orange-500" },
  { value: "urgent", label: "Urgent", color: "text-red-500" },
];

export default function NewTaskForm() {
  const router = useRouter();
  const { data: projects } = useProjects();
  const [projectId, setProjectId] = useState("");
  const { mutate: create, isPending } = useCreateTask(projectId);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<CreateTaskForm>({
    resolver: zodResolver(createTaskSchema),
    defaultValues: { priority: "medium" },
  });

  const selectedPriority = watch("priority");

  const onSubmit = (data: CreateTaskForm) => {
    if (!projectId) {
      toast.error("Please select a project");
      return;
    }
    create(
      {
        ...data,
        dueDate: data.dueDate
          ? new Date(data.dueDate).toISOString()
          : undefined,
      },
      {
        onSuccess: () => router.push(`/projects/${projectId}/tasks`),
      },
    );
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <div className="rounded-2xl border-2 border-border bg-card p-6 shadow-lg">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Project Select */}
          <div>
            <label className="text-sm font-medium block mb-1.5">Project</label>
            <div className="relative">
              <select
                value={projectId}
                onChange={(e) => setProjectId(e.target.value)}
                className="w-full rounded-xl border-2 border-border bg-background px-4 py-2.5 text-sm h-11 focus:border-primary/50 focus:outline-none transition-colors appearance-none cursor-pointer"
              >
                <option value="">Select a project...</option>
                {projects?.map((p) => (
                  <option key={p._id} value={p._id}>
                    {p.name}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
            </div>
          </div>

          {/* Title */}
          <Input
            label="Task title"
            {...register("title")}
            error={errors.title?.message}
            placeholder="What needs to be done?"
          />

          {/* Priority + Due Date */}
          <div className="grid grid-cols-2 gap-4">
            {/* Priority */}
            <div>
              <label className="text-sm font-medium flex items-center gap-1.5 mb-1.5">
                <Flag className="h-3.5 w-3.5 text-muted-foreground" />
                Priority
              </label>
              <div className="relative">
                <select
                  {...register("priority")}
                  className="w-full rounded-xl border-2 border-border bg-background px-4 py-2.5 text-sm h-11 focus:border-primary/50 focus:outline-none transition-colors appearance-none cursor-pointer"
                >
                  {priorityOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
              </div>
            </div>

            {/* Due Date */}
            <div>
              <label className="text-sm font-medium flex items-center gap-1.5 mb-1.5">
                <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
                Due date
              </label>
              <input
                type="date"
                {...register("dueDate")}
                className="w-full rounded-xl border-2 border-border bg-background px-4 py-2.5 text-sm h-11 focus:border-primary/50 focus:outline-none transition-colors cursor-pointer"
              />
            </div>
          </div>

          {/* Submit */}
          <Button
            type="submit"
            className="w-full gap-2"
            disabled={isPending}
            size="lg"
          >
            {isPending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Creating...
              </>
            ) : (
              <>
                <ArrowRight className="h-4 w-4" /> Create Task
              </>
            )}
          </Button>
        </form>
      </div>
    </motion.div>
  );
}
