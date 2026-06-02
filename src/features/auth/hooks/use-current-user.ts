// frontend/src/features/auth/hooks/use-current-user.ts
import { useQuery } from "@tanstack/react-query";
import { useAppDispatch } from "@/store/hooks";
import { setCredentials, clearCredentials } from "@/store/slices/auth.slice";
import { getCurrentUser } from "../services/auth.service";
import { userKeys } from "@/lib/query-keys";
import { useEffect } from "react";

export const useCurrentUser = () => {
  const dispatch = useAppDispatch();

  const query = useQuery({
    queryKey: userKeys.profile(),
    queryFn: getCurrentUser,
    retry: false,
    staleTime: Infinity,
  });

  useEffect(() => {
    if (query.data) {
      dispatch(setCredentials(query.data));
    } else if (query.isError) {
      dispatch(clearCredentials());
    }
  }, [query.data, query.isError, dispatch]);

  return query;
};
