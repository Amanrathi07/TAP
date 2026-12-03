import { useLocalSearchParams } from "expo-router";
import * as WebBrowser from "expo-web-browser";
import { Linking, Pressable, View } from "react-native";
import { BackHeader } from "@/components/navigation/BackHeader";
import { Avatar, Chip, ErrorState, Loading, Screen, Section, SpecRow, Stamp, Text } from "@/components/ui";
import { CATEGORY_LABEL, EXPERIENCE_LABEL, GENDER_LABEL } from "@/constants/options";
import { useArtist } from "@/features/artists/api";
import { ContactSheet } from "@/features/profile/ContactSheet";
import { displayName } from "@/lib/format";

function LinkRow({ label, value, onPress }: { label: string; value: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} className="flex-row items-baseline gap-4 py-2" accessibilityRole="link">
      <Text variant="label" className="w-28">
        {label}
      </Text>
      <Text variant="body" className="flex-1 underline" numberOfLines={1}>
        {value}
      </Text>
    </Pressable>
  );
}

export default function ArtistScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const query = useArtist(id);

  if (query.isPending || query.isError)
    return (
      <Screen>
        <BackHeader />
        {query.isPending ? <Loading /> : <ErrorState error={query.error} onRetry={query.refetch} />}
      </Screen>
    );

  const a = query.data;
  const name = displayName(a);
  const photos = a.media.filter((m) => m.kind === "photo");
  const videos = a.media.filter((m) => m.kind === "video");

  return (
    <Screen scroll>
      <BackHeader />
      <View className="flex-row gap-5 px-5 pb-6 pt-2">
        <Avatar name={name} url={a.avatarUrl} size={120} shape="portrait" />
        <View className="flex-1 justify-end gap-1">
          <Text variant="label">{[a.age ? `${a.age} yrs` : null, a.city].filter(Boolean).join(" · ") || "Artist"}</Text>
          <Text variant="title" numberOfLines={3}>
            {name}
          </Text>
          {a.stageName && a.stageName !== a.name ? <Text variant="small">{a.name}</Text> : null}
          <View className="mt-1">
            {a.available ? <Stamp label="Available" tone="green" /> : <Stamp label="Unavailable" tone="muted" />}
          </View>
        </View>
      </View>

      {a.bio ? (
        <Section label="About">
          <Text variant="body">{a.bio}</Text>
        </Section>
      ) : null}

      <Section label="Specs">
        <SpecRow k="Gender" v={a.gender ? GENDER_LABEL[a.gender] : "—"} />
        <SpecRow k="Height" v={a.heightCm ? `${a.heightCm} cm` : "—"} />
        <SpecRow k="Experience" v={a.experience ? EXPERIENCE_LABEL[a.experience] : "—"} />
        <SpecRow k="Based in" v={[a.city, a.state].filter(Boolean).join(", ") || "—"} />
        <SpecRow k="Languages" v={a.languages.join(", ") || "—"} />
      </Section>

      {a.categories.length || a.skills.length ? (
        <Section label="Work & skills">
          <View className="flex-row flex-wrap gap-2">
            {a.categories.map((c) => (
              <Chip key={c} label={CATEGORY_LABEL[c]} selected />
            ))}
            {a.skills.map((s) => (
              <Chip key={s} label={s} />
            ))}
          </View>
        </Section>
      ) : null}

      <Section label={`Portfolio · ${photos.length} frames`}>
        {photos.length ? <ContactSheet photos={photos} /> : <Text variant="small">No photos uploaded yet.</Text>}
      </Section>

      {a.showreelUrl || videos.length || a.instagram ? (
        <Section label="Reels & links">
          {a.showreelUrl ? (
            <LinkRow label="Showreel" value={a.showreelUrl} onPress={() => WebBrowser.openBrowserAsync(a.showreelUrl!)} />
          ) : null}
          {videos.map((v) => (
            <LinkRow key={v.id} label="Video" value={v.caption ?? v.url} onPress={() => WebBrowser.openBrowserAsync(v.url)} />
          ))}
          {a.instagram ? (
            <LinkRow
              label="Instagram"
              value={`@${a.instagram.replace(/^@/, "")}`}
              onPress={() => WebBrowser.openBrowserAsync(`https://instagram.com/${a.instagram!.replace(/^@/, "")}`)}
            />
          ) : null}
        </Section>
      ) : null}

      {a.contact ? (
        <Section label="Contact">
          <LinkRow label="Email" value={a.contact.email} onPress={() => Linking.openURL(`mailto:${a.contact!.email}`)} />
          {a.contact.phone ? (
            <LinkRow label="Phone" value={a.contact.phone} onPress={() => Linking.openURL(`tel:${a.contact!.phone}`)} />
          ) : null}
        </Section>
      ) : null}
    </Screen>
  );
}
