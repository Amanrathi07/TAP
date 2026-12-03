import { Pressable, View } from "react-native";
import { Text } from "./Text";

type ChipProps = { label: string; selected?: boolean; onPress?: () => void };

export function Chip({ label, selected, onPress }: ChipProps) {
  const body = (
    <View className={`rounded-chip border px-3 py-2 ${selected ? "border-ink bg-ink" : "border-rule bg-transparent"}`}>
      <Text variant="small" className={selected ? "font-sans-medium text-paper" : "text-ink"}>
        {label}
      </Text>
    </View>
  );
  if (!onPress) return body;
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: !!selected }}
      hitSlop={4}
      style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}
    >
      {body}
    </Pressable>
  );
}

type ChipGroupProps<T extends string> = {
  options: readonly T[];
  value: T[];
  onChange: (next: T[]) => void;
  labels?: Partial<Record<T, string>>;
  single?: boolean;
};

export function ChipGroup<T extends string>({ options, value, onChange, labels, single }: ChipGroupProps<T>) {
  return (
    <View className="flex-row flex-wrap gap-2">
      {options.map((opt) => {
        const on = value.includes(opt);
        return (
          <Chip
            key={opt}
            label={labels?.[opt] ?? opt}
            selected={on}
            onPress={() => {
              if (single) onChange(on ? [] : [opt]);
              else onChange(on ? value.filter((v) => v !== opt) : [...value, opt]);
            }}
          />
        );
      })}
    </View>
  );
}

/** Read-only inline list: "Hindi · Punjabi · English" */
export function TagLine({ items }: { items: string[] }) {
  if (!items.length) return null;
  return <Text variant="small">{items.join("  ·  ")}</Text>;
}
