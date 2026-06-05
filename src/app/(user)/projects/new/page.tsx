"use client";

import ProjectForm from "@/components/user/projects/project-form";
import { motion } from "framer-motion";
import { ArrowLeft, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";

export default function NewProjectPage() {
  const router = useRouter();

  return (
    <div className="space-y-6">
      {/* Back button */}
      <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        onClick={() => router.back()}
        className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group"
      >
        <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
        Back to projects
      </motion.button>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-2xl mx-auto"
      >
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 mb-4">
          <Sparkles className="h-7 w-7 text-primary" />
        </div>
        <h1 className="text-3xl font-black tracking-tighter">
          Create New Project
        </h1>
        <div className="flex items-center justify-center gap-2 mt-2">
          <div className="w-8 h-px bg-primary/50" />
          <p className="text-sm text-muted-foreground">
            Start something amazing
          </p>
          <div className="w-8 h-px bg-primary/50" />
        </div>
      </motion.div>

      {/* Form */}
      <ProjectForm />
    </div>
  );
}
