import Feather from "@expo/vector-icons/Feather";
import { Image } from "expo-image";
import { Pressable, View, useWindowDimensions } from "react-native";
import { Text } from "@/components/ui";
import type { Media } from "@/lib/types";
import { colors } from "@/theme/tokens";

type Props = {
  photos: Media[];
  onAdd?: () => void;
  adding?: boolean;
  onLongPress?: (m: Media) => void;
};

/** 3-column contact-sheet grid with frame numbers, like a photographer's proof sheet. */
export function ContactSheet({ photos, onAdd, adding, onLongPress }: Props) {
  const { width } = useWindowDimensions();
  const size = Math.floor((Math.min(width, 600) - 40 - 4) / 3);
  return (
    <View className="flex-row flex-wrap" style={{ gap: 2 }}>
      {photos.map((m, i) => (
        <Pressable
          key={m.id}
          onLongPress={onLongPress ? () => onLongPress(m) : undefined}
          accessibilityLabel={m.caption ?? `Portfolio photo ${i + 1}`}
          style={{ width: size }}
        >
          <Image
            source={{ uri: m.url }}
            style={{ width: size, height: size * 1.25, backgroundColor: colors.rule }}
            contentFit="cover"
            transition={180}
          />
          <Text variant="label" className="mt-1 text-[10px]">
            {String(i + 1).padStart(2, "0")}A
          </Text>
        </Pressable>
      ))}
      {onAdd ? (
        <Pressable
          onPress={onAdd}
          disabled={adding}
          accessibilityRole="button"
          accessibilityLabel="Add a portfolio photo"
          className="items-center justify-center gap-2 border border-dashed border-muted"
          style={{ width: size, height: size * 1.25 }}
        >
          <Feather name={adding ? "loader" : "plus"} size={20} color={colors.ink} />
          <Text variant="label" className="text-ink">
            {adding ? "Uploading" : "Add photo"}
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
}
