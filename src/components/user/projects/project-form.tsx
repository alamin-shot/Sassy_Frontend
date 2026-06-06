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
import { motion } from "framer-motion";
import { FolderKanban, ArrowRight, Loader2, Upload, X } from "lucide-react";
import { useState, useRef } from "react";
import Image from "next/image";

export default function ProjectForm({ onSuccess }: { onSuccess?: () => void }) {
  const router = useRouter();
  const [coverImage, setCoverImage] = useState<string | null>(null);
  const [coverImageFile, setCoverImageFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { mutate: create, isPending } = useCreateProject();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateProjectForm>({
    resolver: zodResolver(createProjectSchema),
  });

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      alert("Image must be less than 5MB");
      return;
    }
    if (!file.type.startsWith("image/")) {
      alert("Only image files are allowed");
      return;
    }

    setCoverImageFile(file);
    const reader = new FileReader();
    reader.onloadend = () => setCoverImage(reader.result as string);
    reader.readAsDataURL(file);
  };

  const removeImage = () => {
    setCoverImage(null);
    setCoverImageFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const uploadImage = async (file: File): Promise<string | null> => {
    const formData = new FormData();
    formData.append("image", file);

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/uploads/project-image`,
        {
          method: "POST",
          credentials: "include",
          body: formData,
        },
      );

      if (!response.ok) {
        const errorData = await response.json();
        console.error("Upload failed:", errorData.message);
        return null;
      }

      const result = await response.json();
      if (result.success && result.data?.url) {
        return result.data.url;
      }
      return null;
    } catch (error) {
      console.error("Upload failed:", error);
      return null;
    }
  };

  const onSubmit = async (data: CreateProjectForm) => {
    setIsUploading(true);
    let coverImageUrl: string | null = null;

    if (coverImageFile) {
      coverImageUrl = await uploadImage(coverImageFile);
    }

    create(
      { ...data, coverImage: coverImageUrl || undefined },
      {
        onSuccess: () => {
          setIsUploading(false);
          if (onSuccess) onSuccess();
          else router.push("/projects");
        },
        onError: () => setIsUploading(false),
      },
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl mx-auto"
    >
      <div className="rounded-2xl border-2 border-border bg-card p-6 shadow-lg">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-linear-to-br from-primary/20 to-primary/5 flex items-center justify-center">
            <FolderKanban className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="font-black tracking-tighter">Create New Project</h2>
            <p className="text-xs text-muted-foreground">
              Fill in the details below
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Cover Image Upload */}
          <div className="space-y-2">
            <label className="text-sm font-medium">
              Project Cover Image (Optional)
            </label>
            <div className="relative">
              {coverImage ? (
                <div className="relative group rounded-xl overflow-hidden border-2 border-border">
                  <Image
                    src={coverImage}
                    alt="Project cover preview"
                    className="w-full h-32 object-cover"
                    width={400}
                    height={160}
                  />
                  <button
                    type="button"
                    onClick={removeImage}
                    className="absolute top-2 right-2 p-1.5 bg-black/60 rounded-full hover:bg-black/80 transition-colors"
                  >
                    <X className="h-4 w-4 text-white" />
                  </button>
                </div>
              ) : (
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="flex flex-col items-center justify-center w-full h-24 rounded-xl border-2 border-dashed border-border bg-muted/30 hover:border-primary/50 hover:bg-muted/50 transition-all cursor-pointer group"
                >
                  <Upload className="h-8 w-8 text-muted-foreground group-hover:text-primary transition-colors mb-2" />
                  <p className="text-sm text-muted-foreground group-hover:text-primary transition-colors">
                    Click to upload cover image
                  </p>
                  <p className="text-xs text-muted-foreground">
                    PNG, JPG, WEBP up to 5MB
                  </p>
                </div>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </div>
          </div>

          <Input
            label="Project name"
            {...register("name")}
            error={errors.name?.message}
            placeholder="e.g., Mobile App Redesign"
          />

          <div className="space-y-1.5">
            <label className="text-sm font-medium">Description</label>
            <textarea
              {...register("description")}
              rows={4}
              className="w-full rounded-xl border-2 border-border bg-background px-4 py-2.5 text-sm focus:border-primary/50 focus:outline-none transition-colors resize-none"
              placeholder="What's this project about?"
            />
          </div>

          <Button
            type="submit"
            className="w-full gap-2"
            disabled={isPending || isUploading}
            size="lg"
          >
            {isPending || isUploading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                {isUploading ? "Uploading..." : "Creating..."}
              </>
            ) : (
              <>
                Create Project
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </Button>
        </form>
      </div>
    </motion.div>
  );
}
