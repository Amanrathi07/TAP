import { ScrollView } from "react-native";
import { Chip } from "./Chip";

type Props<T extends string> = {
  options: readonly T[];
  labels: Record<T, string>;
  value: T | undefined;
  onChange: (v: T | undefined) => void;
  allLabel?: string;
};

export function FilterRow<T extends string>({ options, labels, value, onChange, allLabel = "All" }: Props<T>) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, gap: 8 }}>
      <Chip label={allLabel} selected={!value} onPress={() => onChange(undefined)} />
      {options.map((o) => (
        <Chip key={o} label={labels[o]} selected={value === o} onPress={() => onChange(value === o ? undefined : o)} />
      ))}
    </ScrollView>
  );
}
