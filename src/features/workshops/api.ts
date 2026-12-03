import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { Workshop } from "@/lib/types";
import type { Pillar } from "@/constants/options";

export function useWorkshops(pillar?: Pillar) {
  return useQuery({
    queryKey: ["workshops", "list", pillar ?? "all"],
    queryFn: () => api<{ items: Workshop[] }>("/workshops", { query: { pillar } }),
  });
}

export function useWorkshop(id: string) {
  return useQuery({ queryKey: ["workshops", "detail", id], queryFn: () => api<Workshop>(`/workshops/${id}`) });
}

export function useEnrollment(id: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (enroll: boolean) => api(`/workshops/${id}/enroll`, { method: enroll ? "POST" : "DELETE" }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["workshops"] }),
  });
}
