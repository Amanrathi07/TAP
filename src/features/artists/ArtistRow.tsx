import { Link } from "expo-router";
import { Pressable, View } from "react-native";
import { Avatar, Text } from "@/components/ui";
import { CATEGORY_LABEL, EXPERIENCE_LABEL } from "@/constants/options";
import { displayName } from "@/lib/format";
import type { ArtistCard } from "@/lib/types";

export function ArtistRow({
  artist,
  trailing,
  divider = true,
}: {
  artist: ArtistCard;
  trailing?: React.ReactNode;
  divider?: boolean;
}) {
  const meta = [artist.age ? `${artist.age} yrs` : null, artist.city, artist.experience ? EXPERIENCE_LABEL[artist.experience] : null]
    .filter(Boolean)
    .join(" · ");
  return (
    <Link href={`/artists/${artist.id}`} asChild>
      <Pressable
        className={`flex-row gap-4 px-5 py-4 ${divider ? "border-b border-rule" : ""}`}
        style={({ pressed }) => ({ backgroundColor: pressed ? "#ECE7DC" : "transparent" })}
        accessibilityRole="link"
      >
        <Avatar name={displayName(artist)} url={artist.avatarUrl} size={60} shape="portrait" />
        <View className="flex-1 gap-1">
          <Text variant="heading" numberOfLines={1}>
            {displayName(artist)}
          </Text>
          {meta ? <Text variant="label">{meta}</Text> : null}
          <Text variant="small" numberOfLines={1}>
            {[...new Set([...artist.categories.map((c) => CATEGORY_LABEL[c]), ...artist.skills])].slice(0, 4).join(" · ") ||
              "Profile in progress"}
          </Text>
        </View>
        {trailing}
      </Pressable>
    </Link>
  );
}
