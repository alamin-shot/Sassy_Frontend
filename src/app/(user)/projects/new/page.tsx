// frontend/src/app/(user)/projects/new/page.tsx
import ProjectForm from "@/components/user/projects/project-form";
import BackButton from "@/components/shared/back-button";

export default function NewProjectPage() {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <BackButton fallback="/projects" />
      <ProjectForm />
    </div>
  );
}
