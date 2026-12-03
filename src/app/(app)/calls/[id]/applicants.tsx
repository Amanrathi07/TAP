import { useLocalSearchParams } from "expo-router";
import { FlatList, Pressable, RefreshControl, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { BackHeader } from "@/components/navigation/BackHeader";
import { ApplicationStamp, Empty, ErrorState, Loading, ScreenTitle, Text } from "@/components/ui";
import { type ApplicationStatus } from "@/constants/options";
import { ArtistRow } from "@/features/artists/ArtistRow";
import { useApplicants, useCall, useSetApplicationStatus } from "@/features/calls/api";
import { formatRef } from "@/lib/format";
import type { Applicant } from "@/lib/types";
import { colors } from "@/theme/tokens";

const ACTIONS: { status: Exclude<ApplicationStatus, "applied">; label: string }[] = [
  { status: "shortlisted", label: "Shortlist" },
  { status: "selected", label: "Select" },
  { status: "rejected", label: "Pass" },
];

export default function Applicants() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const call = useCall(id);
  const query = useApplicants(id);
  const setStatus = useSetApplicationStatus(id);
  const items = query.data?.items ?? [];
  const shortlisted = items.filter((a) => a.status === "shortlisted" || a.status === "selected").length;

  function renderItem({ item }: { item: Applicant }) {
    return (
      <View className="border-b border-rule pb-4">
        <ArtistRow artist={item.artist} divider={false} trailing={<ApplicationStamp status={item.status} />} />
        {item.note ? (
          <Text variant="small" className="pb-3 pl-[100px] pr-5 italic">
            “{item.note}”
          </Text>
        ) : null}
        <View className="flex-row gap-6 pl-[100px] pr-5 pt-1">
          {ACTIONS.map((a) => {
            const active = item.status === a.status;
            return (
              <Pressable
                key={a.status}
                disabled={active || setStatus.isPending}
                onPress={() => setStatus.mutate({ id: item.id, status: a.status })}
                hitSlop={8}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
              >
                <Text variant="label" className={active ? "text-muted" : a.status === "rejected" ? "text-ink-soft" : "text-ink underline"}>
                  {a.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>
    );
  }

  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-paper">
      <BackHeader label={call.data ? formatRef(call.data.ref) : "Call"} />
      <FlatList
        data={items}
        keyExtractor={(a) => a.id}
        renderItem={renderItem}
        refreshControl={<RefreshControl refreshing={query.isRefetching} onRefresh={() => void query.refetch()} tintColor={colors.ink} />}
        ListHeaderComponent={
          <View className="border-b border-rule">
            <ScreenTitle
              label={`${items.length} applied · ${shortlisted} shortlisted`}
              title={call.data?.roleName ?? "Applicants"}
            />
          </View>
        }
        ListEmptyComponent={
          query.isPending ? (
            <Loading />
          ) : query.isError ? (
            <ErrorState error={query.error} onRetry={query.refetch} />
          ) : (
            <Empty label="No applicants yet" message="Applications show up here as artists apply. Most arrive in the first 48 hours." />
          )
        }
      />
    </SafeAreaView>
  );
}
