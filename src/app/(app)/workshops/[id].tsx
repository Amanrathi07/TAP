import { useLocalSearchParams } from "expo-router";
import { Alert, View } from "react-native";
import { BackHeader } from "@/components/navigation/BackHeader";
import { Button, ErrorState, Loading, Screen, Section, SpecRow, Stamp, Text } from "@/components/ui";
import { PILLAR_LABEL, PILLAR_ROLE, WORKSHOP_KIND_LABEL } from "@/constants/options";
import { useEnrollment, useWorkshop } from "@/features/workshops/api";
import { formatDate, formatInr } from "@/lib/format";

export default function WorkshopScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const query = useWorkshop(id);
  const enrollment = useEnrollment(id);

  if (query.isPending || query.isError)
    return (
      <Screen>
        <BackHeader />
        {query.isPending ? <Loading /> : <ErrorState error={query.error} onRetry={query.refetch} />}
      </Screen>
    );

  const w = query.data;
  const full = w.seatsLeft === 0 && !w.enrolled;

  const footer = w.enrolled ? (
    <View className="gap-2">
      <Text variant="small">Your seat is reserved. The {PILLAR_LABEL[w.pillar]} team will contact you before the start date.</Text>
      <Button
        label="Cancel reservation"
        variant="outline"
        loading={enrollment.isPending}
        onPress={() =>
          Alert.alert("Give up your seat?", "Someone on the waitlist may take it.", [
            { text: "Keep seat", style: "cancel" },
            { text: "Cancel seat", style: "destructive", onPress: () => enrollment.mutate(false) },
          ])
        }
      />
    </View>
  ) : (
    <Button
      label={full ? "Batch full" : "Reserve a seat"}
      disabled={full}
      loading={enrollment.isPending}
      onPress={() => enrollment.mutate(true, { onError: (e) => Alert.alert("Couldn't reserve", e.message) })}
    />
  );

  return (
    <Screen scroll edges={["top", "bottom"]} footer={footer}>
      <BackHeader label="Academy" />
      <View className="gap-3 px-5 pb-6 pt-2">
        <Text variant="label" className="text-brass">
          {PILLAR_LABEL[w.pillar]} · {WORKSHOP_KIND_LABEL[w.kind]}
        </Text>
        <Text variant="title">{w.title}</Text>
        <Text variant="small">Led by {w.instructor}</Text>
        <View className="flex-row gap-2">
          {w.enrolled ? <Stamp label="Seat reserved" tone="green" tilt /> : null}
          {!w.enrolled && w.seatsLeft > 0 && w.seatsLeft <= 5 ? <Stamp label={`${w.seatsLeft} seats left`} tone="tally" /> : null}
        </View>
      </View>

      <Section label="Schedule">
        <SpecRow k="Starts" v={formatDate(w.startsOn)} />
        <SpecRow k="Duration" v={w.duration} />
        <SpecRow k="Where" v={w.mode === "online" ? "Online" : w.city ?? "On campus"} />
        <SpecRow k="Fee" v={formatInr(w.feeInr)} />
        <SpecRow k="Seats" v={`${w.seatsLeft} of ${w.seats} open`} />
      </Section>

      <Section label="What you'll do">
        <Text variant="body">{w.description}</Text>
      </Section>

      <Section label="About the house">
        <Text variant="strong">{PILLAR_LABEL[w.pillar]}</Text>
        <Text variant="small">{PILLAR_ROLE[w.pillar]}</Text>
      </Section>
    </Screen>
  );
}
