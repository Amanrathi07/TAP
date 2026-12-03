import { View } from "react-native";
import { colors } from "@/theme/tokens";
import { Text } from "./Text";

/** Clapper-board stripe band. Diagonal bars drawn with rotated Views. */
export function ClapperBand({ height = 18 }: { height?: number }) {
  return (
    <View style={{ height, backgroundColor: colors.ink, overflow: "hidden", flexDirection: "row" }}>
      {Array.from({ length: 14 }).map((_, i) => (
        <View
          key={i}
          style={{
            width: 18,
            height: height * 3,
            marginLeft: 18,
            marginTop: -height,
            backgroundColor: colors.paper,
            transform: [{ rotate: "35deg" }],
          }}
        />
      ))}
    </View>
  );
}

type Cell = { k: string; v: string; tone?: "tally" };

/** The signature element: a slate with mono metadata cells. Use once per screen at most. */
export function Slate({ cells }: { cells: Cell[] }) {
  return (
    <View className="overflow-hidden rounded-control border border-ink">
      <ClapperBand />
      <View className="flex-row">
        {cells.map((c, i) => (
          <View key={c.k} className={`flex-1 gap-1 px-3 py-3 ${i > 0 ? "border-l border-ink" : ""}`}>
            <Text variant="label">{c.k}</Text>
            <Text variant="label" className={`text-[13px] ${c.tone === "tally" ? "text-tally" : "text-ink"}`}>
              {c.v}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}
