import { View } from "react-native";
import { Text } from "./Text";

/** The TAP brand tile: navy rounded square, white wordmark. */
export function LogoTile({ size = 56 }: { size?: number }) {
  return (
    <View className="items-center justify-center bg-ink" style={{ width: size, height: size, borderRadius: size * 0.2 }}>
      <Text className="font-sans-semibold text-paper" style={{ fontSize: size * 0.34, lineHeight: size * 0.42, letterSpacing: -0.5 }}>
        TAP
      </Text>
    </View>
  );
}
