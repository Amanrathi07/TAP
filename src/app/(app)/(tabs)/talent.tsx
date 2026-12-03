import { useState } from "react";
import { FlatList, RefreshControl, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Empty, ErrorState, FilterRow, Loading, ScreenTitle, SearchBar } from "@/components/ui";
import { CATEGORIES, CATEGORY_LABEL, GENDER_LABEL, type Category, type Gender } from "@/constants/options";
import { useArtists } from "@/features/artists/api";
import { ArtistRow } from "@/features/artists/ArtistRow";
import { useUser } from "@/lib/auth";
import { useDebounced } from "@/lib/useDebounced";
import { colors } from "@/theme/tokens";

const GENDER_FILTERS = ["female", "male", "non_binary"] as const satisfies readonly Gender[];

export default function Talent() {
  const user = useUser();
  const [q, setQ] = useState("");
  const [category, setCategory] = useState<Category>();
  const [gender, setGender] = useState<(typeof GENDER_FILTERS)[number]>();
  const query = useArtists({ q: useDebounced(q.trim()) || undefined, category, gender });
  const total = query.data?.total;

  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-paper">
      <FlatList
        data={query.data?.items ?? []}
        keyExtractor={(a) => a.id}
        renderItem={({ item }) => <ArtistRow artist={item} />}
        keyboardShouldPersistTaps="handled"
        refreshControl={<RefreshControl refreshing={query.isRefetching} onRefresh={() => void query.refetch()} tintColor={colors.ink} />}
        ListHeaderComponent={
          <View className="border-b border-rule pb-4">
            <ScreenTitle
              label={total !== undefined ? `Talent directory · ${total} artists` : "Talent directory"}
              title={user.role === "artist" ? "Fellow artists" : "Find talent"}
            />
            <SearchBar value={q} onChange={setQ} placeholder="Name, skill or city" />
            <View className="mt-3 gap-2">
              <FilterRow options={CATEGORIES} labels={CATEGORY_LABEL} value={category} onChange={setCategory} allLabel="All work" />
              <FilterRow
                options={GENDER_FILTERS}
                labels={GENDER_LABEL}
                value={gender}
                onChange={setGender}
                allLabel="Any gender"
              />
            </View>
          </View>
        }
        ListEmptyComponent={
          query.isPending ? (
            <Loading label="Opening the directory" />
          ) : query.isError ? (
            <ErrorState error={query.error} onRetry={query.refetch} />
          ) : (
            <Empty label="No artists" message="No one matches those filters yet. Widen the search or clear a filter." />
          )
        }
      />
    </SafeAreaView>
  );
}
