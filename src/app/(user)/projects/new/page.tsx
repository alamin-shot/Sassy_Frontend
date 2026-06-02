import ProjectForm from "@/components/user/projects/project-form";

export default function NewProjectPage() {
  return (
    <div className="max-w-lg mx-auto space-y-6">
      <h1 className="text-2xl font-bold">Create new project</h1>
      <ProjectForm />
    </div>
  );
}
