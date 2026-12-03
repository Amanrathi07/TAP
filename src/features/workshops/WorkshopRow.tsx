import { Link } from "expo-router";
import { Pressable, View } from "react-native";
import { Stamp, Text } from "@/components/ui";
import { PILLAR_LABEL, WORKSHOP_KIND_LABEL } from "@/constants/options";
import { formatInr, formatShortDate } from "@/lib/format";
import type { Workshop } from "@/lib/types";

export function WorkshopRow({ workshop: w }: { workshop: Workshop }) {
  return (
    <Link href={`/workshops/${w.id}`} asChild>
      <Pressable
        className="flex-row gap-4 border-b border-rule px-5 py-5"
        style={({ pressed }) => ({ backgroundColor: pressed ? "#ECE7DC" : "transparent" })}
        accessibilityRole="link"
      >
        <View className="w-14 items-start gap-1 pt-1">
          <Text className="font-display text-[30px] leading-[30px] text-brass">{formatShortDate(w.startsOn).split(" ")[0]}</Text>
          <Text variant="label">{formatShortDate(w.startsOn).split(" ")[1]}</Text>
        </View>
        <View className="flex-1 gap-1">
          <Text variant="label">
            {PILLAR_LABEL[w.pillar]} · {WORKSHOP_KIND_LABEL[w.kind]}
          </Text>
          <Text variant="heading" numberOfLines={2}>
            {w.title}
          </Text>
          <Text variant="small">
            {w.duration} · {w.mode === "online" ? "Online" : w.city ?? "On campus"} · {formatInr(w.feeInr)}
          </Text>
          <View className="mt-2 flex-row gap-2">
            {w.enrolled ? <Stamp label="Seat reserved" tone="green" /> : null}
            {!w.enrolled && w.seatsLeft <= 5 && w.seatsLeft > 0 ? <Stamp label={`${w.seatsLeft} seats left`} tone="tally" /> : null}
            {w.seatsLeft === 0 && !w.enrolled ? <Stamp label="Full" tone="muted" /> : null}
          </View>
        </View>
      </Pressable>
    </Link>
  );
}
