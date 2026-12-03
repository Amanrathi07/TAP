import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { ArtistCard, ArtistDetail, Paged } from "@/lib/types";
import type { Category, Gender } from "@/constants/options";

export type ArtistFilters = {
  q?: string;
  category?: Category;
  city?: string;
  gender?: Gender;
  language?: string;
  skill?: string;
};

export function useArtists(filters: ArtistFilters) {
  return useQuery({
    queryKey: ["artists", "list", filters],
    queryFn: () => api<Paged<ArtistCard>>("/artists", { query: filters }),
  });
}

export function useArtist(id: string) {
  return useQuery({ queryKey: ["artists", "detail", id], queryFn: () => api<ArtistDetail>(`/artists/${id}`) });
}
