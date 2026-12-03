import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { Applicant, CallDetail, CallInput, CallSummary, Paged } from "@/lib/types";
import type { ApplicationStatus, Category } from "@/constants/options";

export type CallFilters = { q?: string; category?: Category; city?: string; mine?: boolean };

export function useCalls(filters: CallFilters = {}) {
  return useQuery({
    queryKey: ["calls", "list", filters],
    queryFn: () =>
      api<Paged<CallSummary>>("/calls", {
        query: { q: filters.q, category: filters.category, city: filters.city, mine: filters.mine ? 1 : undefined },
      }),
  });
}

export function useCall(id: string) {
  return useQuery({ queryKey: ["calls", "detail", id], queryFn: () => api<CallDetail>(`/calls/${id}`) });
}

export function useCreateCall() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: CallInput) => api<CallDetail>("/calls", { method: "POST", body: input }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["calls"] }),
  });
}

export function useUpdateCall(id: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (patch: Partial<CallInput> & { status?: "open" | "closed" }) =>
      api<CallDetail>(`/calls/${id}`, { method: "PATCH", body: patch }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["calls"] }),
  });
}

export function useApply(callId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (note: string) => api(`/calls/${callId}/apply`, { method: "POST", body: { note: note || undefined } }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["calls"] });
      qc.invalidateQueries({ queryKey: ["applications"] });
    },
  });
}

export function useApplicants(callId: string) {
  return useQuery({
    queryKey: ["calls", "applicants", callId],
    queryFn: () => api<{ items: Applicant[] }>(`/calls/${callId}/applications`),
  });
}

export function useSetApplicationStatus(callId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: Exclude<ApplicationStatus, "applied"> }) =>
      api(`/applications/${id}`, { method: "PATCH", body: { status } }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["calls", "applicants", callId] }),
  });
}
