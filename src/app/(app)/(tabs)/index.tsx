import { router } from "expo-router";
import { useState } from "react";
import { FlatList, RefreshControl, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button, Empty, ErrorState, FilterRow, Loading, ScreenTitle, SearchBar } from "@/components/ui";
import { CATEGORIES, CATEGORY_LABEL, type Category } from "@/constants/options";
import { useCalls } from "@/features/calls/api";
import { CallRow } from "@/features/calls/CallRow";
import { useUser } from "@/lib/auth";
import { useDebounced } from "@/lib/useDebounced";
import { colors } from "@/theme/tokens";

export default function CastingBoard() {
  const user = useUser();
  const [q, setQ] = useState("");
  const [category, setCategory] = useState<Category>();
  const query = useCalls({ q: useDebounced(q.trim()), category });
  const items = query.data?.items ?? [];
  const openCount = items.filter((c) => c.status === "open").length;

  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-paper">
      <FlatList
        data={items}
        keyExtractor={(c) => c.id}
        renderItem={({ item }) => <CallRow call={item} />}
        keyboardShouldPersistTaps="handled"
        refreshControl={<RefreshControl refreshing={query.isRefetching} onRefresh={() => void query.refetch()} tintColor={colors.ink} />}
        ListHeaderComponent={
          <View className="border-b border-rule pb-4">
            <ScreenTitle
              label={query.data ? `Now casting · ${openCount} open` : "Now casting"}
              title="Casting Board"
              right={
                user.role !== "artist" ? (
                  <Button label="Post call" variant="accent" className="h-10 px-4" onPress={() => router.push("/calls/new")} />
                ) : undefined
              }
            />
            <SearchBar value={q} onChange={setQ} placeholder="Search roles, productions, cities" />
            <View className="mt-3">
              <FilterRow options={CATEGORIES} labels={CATEGORY_LABEL} value={category} onChange={setCategory} />
            </View>
          </View>
        }
        ListEmptyComponent={
          query.isPending ? (
            <Loading label="Pulling today's calls" />
          ) : query.isError ? (
            <ErrorState error={query.error} onRetry={query.refetch} />
          ) : (
            <Empty
              label="No calls"
              message={q || category ? "Nothing matches that search. Try another category or clear the filters." : "No casting calls are live right now. New calls usually go up mid-week."}
            />
          )
        }
      />
    </SafeAreaView>
  );
}
