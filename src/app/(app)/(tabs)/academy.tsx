import { useState } from "react";
import { FlatList, RefreshControl, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Empty, ErrorState, FilterRow, Loading, ScreenTitle, Text } from "@/components/ui";
import { PILLAR_LABEL, PILLAR_ROLE, PILLARS, type Pillar } from "@/constants/options";
import { useWorkshops } from "@/features/workshops/api";
import { WorkshopRow } from "@/features/workshops/WorkshopRow";
import { colors } from "@/theme/tokens";

export default function Academy() {
  const [pillar, setPillar] = useState<Pillar>();
  const query = useWorkshops(pillar);

  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-paper">
      <FlatList
        data={query.data?.items ?? []}
        keyExtractor={(w) => w.id}
        renderItem={({ item }) => <WorkshopRow workshop={item} />}
        refreshControl={<RefreshControl refreshing={query.isRefetching} onRefresh={() => void query.refetch()} tintColor={colors.ink} />}
        ListHeaderComponent={
          <View className="border-b border-rule pb-4">
            <ScreenTitle label="Courses · workshops · masterclasses" title="Academy" />
            <FilterRow options={PILLARS} labels={PILLAR_LABEL} value={pillar} onChange={setPillar} allLabel="All houses" />
            {pillar ? (
              <Text variant="label" className="mt-4 px-5 text-brass">
                {PILLAR_ROLE[pillar]}
              </Text>
            ) : null}
          </View>
        }
        ListEmptyComponent={
          query.isPending ? (
            <Loading label="Loading the schedule" />
          ) : query.isError ? (
            <ErrorState error={query.error} onRetry={query.refetch} />
          ) : (
            <Empty label="No sessions" message="Nothing scheduled here yet. New batches are announced at the start of each month." />
          )
        }
      />
    </SafeAreaView>
  );
}
