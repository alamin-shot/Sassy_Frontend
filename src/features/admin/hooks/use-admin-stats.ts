// frontend/src/features/admin/hooks/use-admin-stats.ts
import { useQuery } from "@tanstack/react-query";
import { fetchAdminStats } from "../services/admin-stats.service";
import { adminKeys } from "@/lib/query-keys";

export const useAdminStats = () => {
  return useQuery({
    queryKey: adminKeys.stats(),
    queryFn: fetchAdminStats,
    staleTime: 30_000,
  });
};
