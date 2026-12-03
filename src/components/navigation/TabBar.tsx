import Feather from "@expo/vector-icons/Feather";
import type { BottomTabBarProps } from "expo-router/js-tabs";
import { Pressable, View } from "react-native";
import { Text } from "@/components/ui";
import { colors } from "@/theme/tokens";

const ICONS: Record<string, keyof typeof Feather.glyphMap> = {
  index: "film",
  talent: "users",
  academy: "book-open",
  me: "user",
};

export function TabBar({ state, descriptors, emitter, navigateToTab, insets }: BottomTabBarProps) {
  return (
    <View className="flex-row border-t border-rule bg-paper" style={{ paddingBottom: Math.max(insets.bottom, 8) }}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key]!;
        const focused = state.index === index;
        const label = typeof options.title === "string" ? options.title : route.name;
        const onPress = () => {
          const event = emitter.emit({ type: "tabPress", target: route.key, canPreventDefault: true });
          if (!focused && !event.defaultPrevented) navigateToTab(route.key);
        };
        return (
          <Pressable
            key={route.key}
            onPress={onPress}
            accessibilityRole="tab"
            accessibilityState={{ selected: focused }}
            accessibilityLabel={label}
            className="flex-1 items-center gap-1 pt-3"
          >
            <Feather name={ICONS[route.name] ?? "circle"} size={18} color={focused ? colors.ink : colors.muted} />
            <Text variant="label" className={focused ? "text-ink" : "text-muted"}>
              {label}
            </Text>
            <View className={`mt-1 h-[2px] w-6 ${focused ? "bg-ink" : "bg-transparent"}`} />
          </Pressable>
        );
      })}
    </View>
  );
}
