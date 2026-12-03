import type { ReactNode } from "react";
import { View } from "react-native";
import { Text } from "./Text";

/** Mono label + serif title, the standard opener for list screens. */
export function ScreenTitle({ label, title, right }: { label: string; title: string; right?: ReactNode }) {
  return (
    <View className="flex-row items-end justify-between gap-4 px-5 pb-5 pt-2">
      <View className="flex-1 gap-2">
        <Text variant="label">{label}</Text>
        <Text variant="title">{title}</Text>
      </View>
      {right}
    </View>
  );
}

/** A labelled block inside a detail screen, separated by a hairline. */
export function Section({ label, children, className = "" }: { label: string; children: ReactNode; className?: string }) {
  return (
    <View className={`gap-3 border-t border-rule px-5 py-6 ${className}`}>
      <Text variant="label">{label}</Text>
      {children}
    </View>
  );
}

/** Two-column key/value row in mono+sans, like a call-sheet line. */
export function SpecRow({ k, v }: { k: string; v: string }) {
  return (
    <View className="flex-row items-baseline gap-4 py-1">
      <Text variant="label" className="w-28">
        {k}
      </Text>
      <Text variant="body" className="flex-1">
        {v}
      </Text>
    </View>
  );
}
