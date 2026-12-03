import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import type { ArtistProfile, Media, RecruiterProfile, User } from "@/lib/types";

export type ArtistProfileInput = Partial<ArtistProfile> & { name?: string };

export function useSaveArtistProfile() {
  const { setUser } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: ArtistProfileInput) => api<{ user: User }>("/artists/me", { method: "PUT", body: input }),
    onSuccess: ({ user }) => {
      setUser(user);
      qc.invalidateQueries({ queryKey: ["artists"] });
    },
  });
}

export function useSaveRecruiterProfile() {
  const { setUser } = useAuth();
  return useMutation({
    mutationFn: (input: Partial<RecruiterProfile>) => api<{ user: User }>("/recruiters/me", { method: "PUT", body: input }),
    onSuccess: ({ user }) => setUser(user),
  });
}

export function useAddMedia() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: { kind: "photo" | "video"; url: string; caption?: string }) =>
      api<Media>("/artists/me/media", { method: "POST", body: input }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["artists"] }),
  });
}

export function useDeleteMedia() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (mediaId: string) => api(`/artists/me/media/${mediaId}`, { method: "DELETE" }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["artists"] }),
  });
}
