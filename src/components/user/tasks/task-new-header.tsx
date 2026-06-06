// frontend/src/components/user/tasks/task-new-header.tsx
"use client";

import { motion } from "framer-motion";
import { ArrowLeft, ListTodo } from "lucide-react";
import { useRouter } from "next/navigation";

export default function TaskNewHeader() {
  const router = useRouter();

  return (
    <>
      <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        onClick={() => router.back()}
        className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group"
      >
        <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
        Back
      </motion.button>
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3"
      >
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/20 to-indigo-500/10 flex items-center justify-center">
          <ListTodo className="h-5 w-5 text-blue-500" />
        </div>
        <div>
          <h1 className="text-2xl font-black tracking-tighter">
            Create New Task
          </h1>
          <p className="text-xs text-muted-foreground">
            Add a task to a project
          </p>
        </div>
      </motion.div>
    </>
  );
}
