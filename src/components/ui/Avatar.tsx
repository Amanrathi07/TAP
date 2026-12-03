import { Image } from "expo-image";
import { View } from "react-native";
import { initials } from "@/lib/format";
import { Text } from "./Text";

type Props = { name: string; url: string | null; size?: number; shape?: "circle" | "portrait" };

export function Avatar({ name, url, size = 48, shape = "circle" }: Props) {
  const width = size;
  const height = shape === "portrait" ? Math.round(size * 1.25) : size;
  const radius = shape === "circle" ? size / 2 : 10;
  if (url) {
    return (
      <Image
        source={{ uri: url }}
        style={{ width, height, borderRadius: radius, backgroundColor: "#DCD5C6" }}
        contentFit="cover"
        transition={180}
        accessibilityLabel={`Photo of ${name}`}
      />
    );
  }
  return (
    <View className="items-center justify-center bg-rule" style={{ width, height, borderRadius: radius }}>
      <Text className="font-display text-ink" style={{ fontSize: size * 0.42, lineHeight: size * 0.5 }}>
        {initials(name)}
      </Text>
    </View>
  );
}
