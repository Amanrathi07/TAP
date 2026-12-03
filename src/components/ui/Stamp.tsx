import { View } from "react-native";
import { Text } from "./Text";

export type StampTone = "ink" | "green" | "tally" | "muted" | "brass";

const TONE: Record<StampTone, { box: string; text: string }> = {
  ink: { box: "border-ink", text: "text-ink" },
  green: { box: "border-green", text: "text-green" },
  tally: { box: "border-tally", text: "text-tally" },
  muted: { box: "border-muted", text: "text-muted" },
  brass: { box: "border-brass", text: "text-brass" },
};

export function Stamp({ label, tone = "ink", tilt }: { label: string; tone?: StampTone; tilt?: boolean }) {
  return (
    <View
      className={`self-start rounded-chip border px-2 py-[3px] ${TONE[tone].box}`}
      style={tilt ? { transform: [{ rotate: "-2deg" }] } : undefined}
    >
      <Text variant="label" className={TONE[tone].text}>
        {label}
      </Text>
    </View>
  );
}

export function ApplicationStamp({ status }: { status: string }) {
  switch (status) {
    case "shortlisted":
      return <Stamp label="Shortlisted" tone="green" tilt />;
    case "selected":
      return <Stamp label="Selected" tone="green" tilt />;
    case "rejected":
      return <Stamp label="Not selected" tone="muted" />;
    default:
      return <Stamp label="Applied" tone="ink" />;
  }
}
