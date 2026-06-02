// frontend/src/features/admin/hooks/use-admin-projects.ts
import { useQuery } from "@tanstack/react-query";
import { fetchAdminProjects } from "../services/admin-projects.service";
import { adminKeys } from "@/lib/query-keys";

export const useAdminProjects = () => {
  return useQuery({
    queryKey: adminKeys.projects(),
    queryFn: fetchAdminProjects,
  });
};
