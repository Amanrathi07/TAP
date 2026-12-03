import { Link } from "expo-router";
import { Pressable, View } from "react-native";
import { Text } from "@/components/ui";
import { CATEGORY_LABEL, GENDER_LABEL } from "@/constants/options";
import { ageRange, daysUntil, formatRef, formatShortDate } from "@/lib/format";
import type { CallSummary } from "@/lib/types";

function DeadlineTag({ call }: { call: CallSummary }) {
  if (call.status === "closed") return <Text variant="label">Closed</Text>;
  const days = daysUntil(call.deadline);
  if (days === null) return <Text variant="label">Rolling</Text>;
  if (days < 0) return <Text variant="label">Deadline passed</Text>;
  if (days <= 5)
    return (
      <Text variant="label" className="text-tally">
        {days === 0 ? "Closes today" : `${days}d left`}
      </Text>
    );
  return <Text variant="label">Closes {formatShortDate(call.deadline)}</Text>;
}

export function CallRow({ call }: { call: CallSummary }) {
  const closed = call.status === "closed";
  return (
    <Link href={`/calls/${call.id}`} asChild>
      <Pressable
        className="border-b border-rule px-5 py-5"
        style={({ pressed }) => ({ backgroundColor: pressed ? "#ECE7DC" : "transparent" })}
        accessibilityRole="link"
        accessibilityLabel={`${call.title}, ${call.roleName}`}
      >
        <View className="mb-2 flex-row justify-between">
          <Text variant="label">
            {formatRef(call.ref)} · {CATEGORY_LABEL[call.category]}
          </Text>
          <DeadlineTag call={call} />
        </View>
        <Text variant="heading" className={closed ? "text-muted" : ""} numberOfLines={2}>
          {call.title}
        </Text>
        <Text variant="body" className="mt-1 text-ink-soft" numberOfLines={1}>
          {call.roleName} · {ageRange(call.ageMin, call.ageMax)} · {GENDER_LABEL[call.gender]}
        </Text>
        <View className="mt-3 flex-row items-center justify-between">
          <Text variant="small" numberOfLines={1} className="flex-1">
            {call.recruiter.company ?? call.recruiter.name} — {call.city}
          </Text>
          <Text variant="label">{call.applicantCount} applied</Text>
        </View>
      </Pressable>
    </Link>
  );
}
