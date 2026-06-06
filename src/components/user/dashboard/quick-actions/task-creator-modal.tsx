// frontend/src/components/user/dashboard/task-creator-modal.tsx
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles, Loader2, Zap } from "lucide-react";
import { createTaskSchema, CreateTaskForm } from "@/validations/task.schemas";
import { Button } from "@/components/shared/ui/button";
import { Input } from "@/components/shared/ui/input";
import { useProjects } from "@/features/user/hooks/use-projects";
import { useCreateTask } from "@/features/user/hooks/use-tasks";
import toast from "react-hot-toast";

interface TaskCreatorModalProps {
  open: boolean;
  onClose: () => void;
}

export default function TaskCreatorModal({
  open,
  onClose,
}: TaskCreatorModalProps) {
  const { data: projects } = useProjects();
  const [selectedProjectId, setSelectedProjectId] = useState("");
  const { mutate: createTask, isPending } = useCreateTask(selectedProjectId);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<CreateTaskForm>({
    resolver: zodResolver(createTaskSchema),
    defaultValues: { priority: "medium" },
  });

  const onSubmit = (data: CreateTaskForm) => {
    if (!selectedProjectId) {
      toast.error("Please select a project");
      return;
    }
    const payload = {
      ...data,
      dueDate: data.dueDate ? new Date(data.dueDate).toISOString() : undefined,
    };
    createTask(payload, {
      onSuccess: () => {
        reset();
        toast.success("Task created!");
        onClose();
      },
    });
  };

  const handleClose = () => {
    reset();
    setSelectedProjectId("");
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4"
          onClick={handleClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: "spring", bounce: 0.3, duration: 0.5 }}
            className="w-full max-w-lg rounded-2xl border-2 border-border bg-card p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/20 to-indigo-500/10 flex items-center justify-center">
                  <Zap className="h-5 w-5 text-blue-500" />
                </div>
                <div>
                  <h2 className="font-black tracking-tighter">Create Task</h2>
                  <p className="text-xs text-muted-foreground">
                    Add a new task to your project
                  </p>
                </div>
              </div>
              <button
                onClick={handleClose}
                className="p-2 rounded-lg hover:bg-muted transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              {/* Project Select */}
              <div>
                <label className="text-sm font-medium block mb-1.5">
                  Project
                </label>
                <select
                  value={selectedProjectId}
                  onChange={(e) => setSelectedProjectId(e.target.value)}
                  className="w-full rounded-xl border-2 border-border bg-background px-4 py-2.5 text-sm h-11 focus:border-primary/50 focus:outline-none transition-colors"
                >
                  <option value="">Select a project...</option>
                  {projects?.map((p) => (
                    <option key={p._id} value={p._id}>
                      {p.name}
                    </option>
                  ))}
                </select>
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
                <div>
                  <label className="text-sm font-medium block mb-1.5">
                    Priority
                  </label>
                  <select
                    {...register("priority")}
                    className="w-full rounded-xl border-2 border-border bg-background px-4 py-2.5 text-sm h-11 focus:border-primary/50 focus:outline-none transition-colors"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="urgent">Urgent</option>
                  </select>
                </div>
                <Input label="Due date" type="date" {...register("dueDate")} />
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
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Creating...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    Create Task
                  </>
                )}
              </Button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
