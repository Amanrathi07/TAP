import Feather from "@expo/vector-icons/Feather";
import { router } from "expo-router";
import type { ReactNode } from "react";
import { Pressable, View } from "react-native";
import { Text } from "@/components/ui";
import { colors } from "@/theme/tokens";

/** Minimal top bar for pushed screens: back arrow + mono label. */
export function BackHeader({ label, right }: { label?: string; right?: ReactNode }) {
  return (
    <View className="h-12 flex-row items-center justify-between px-3">
      <Pressable
        onPress={() => (router.canGoBack() ? router.back() : router.replace("/"))}
        accessibilityRole="button"
        accessibilityLabel="Back"
        hitSlop={10}
        className="h-11 flex-row items-center gap-2 px-2"
      >
        <Feather name="arrow-left" size={20} color={colors.ink} />
        {label ? <Text variant="label" className="text-ink">{label}</Text> : null}
      </Pressable>
      {right}
    </View>
  );
}
