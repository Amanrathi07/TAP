import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { MyApplication } from "@/lib/types";

export function useMyApplications(enabled = true) {
  return useQuery({
    queryKey: ["applications", "mine"],
    queryFn: () => api<{ items: MyApplication[] }>("/applications/mine"),
    enabled,
  });
}
