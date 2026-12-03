import { Link, router } from "expo-router";
import { useState } from "react";
import { Alert, Pressable, RefreshControl, View } from "react-native";
import {
  ApplicationStamp,
  Avatar,
  Button,
  Empty,
  Section,
  Screen,
  SpecRow,
  Stamp,
  Text,
} from "@/components/ui";
import { CATEGORY_LABEL, EXPERIENCE_LABEL, GENDER_LABEL } from "@/constants/options";
import { useMyApplications } from "@/features/applications/api";
import { useArtist } from "@/features/artists/api";
import { useCalls } from "@/features/calls/api";
import { CallRow } from "@/features/calls/CallRow";
import { useAddMedia, useDeleteMedia } from "@/features/profile/api";
import { profileChecklist } from "@/features/profile/completeness";
import { ContactSheet } from "@/features/profile/ContactSheet";
import { pickAndUploadImage } from "@/features/profile/pickImage";
import { useAuth, useUser } from "@/lib/auth";
import { displayName, formatRef, formatShortDate } from "@/lib/format";
import type { User } from "@/lib/types";
import { colors } from "@/theme/tokens";

export default function Me() {
  const user = useUser();
  return user.role === "artist" ? <ArtistMe user={user} /> : <RecruiterMe user={user} />;
}

function SignOutRow() {
  const { signOut } = useAuth();
  return (
    <View className="border-t border-rule px-5 py-6">
      <Button
        label="Sign out"
        variant="ghost"
        className="self-start px-0"
        onPress={() =>
          Alert.alert("Sign out of TAP?", undefined, [
            { text: "Cancel", style: "cancel" },
            { text: "Sign out", style: "destructive", onPress: () => void signOut() },
          ])
        }
      />
    </View>
  );
}

function ArtistMe({ user }: { user: User }) {
  const p = user.profile;
  const self = useArtist(user.id);
  const apps = useMyApplications();
  const addMedia = useAddMedia();
  const deleteMedia = useDeleteMedia();
  const [uploading, setUploading] = useState(false);

  const photos = (self.data?.media ?? []).filter((m) => m.kind === "photo");
  const checklist = profileChecklist(user, photos.length);
  const done = checklist.filter((c) => c.done).length;
  const pct = Math.round((done / checklist.length) * 100);
  const missing = checklist.filter((c) => !c.done);

  async function addPhoto() {
    try {
      setUploading(true);
      const url = await pickAndUploadImage();
      if (url) await addMedia.mutateAsync({ kind: "photo", url });
    } catch (e) {
      Alert.alert("Upload failed", e instanceof Error ? e.message : "Try a smaller image.");
    } finally {
      setUploading(false);
    }
  }

  function confirmDelete(id: string) {
    Alert.alert("Remove this photo?", "It will disappear from your public portfolio.", [
      { text: "Keep", style: "cancel" },
      { text: "Remove", style: "destructive", onPress: () => deleteMedia.mutate(id) },
    ]);
  }

  return (
    <Screen
      scroll
      refreshControl={
        <RefreshControl
          refreshing={self.isRefetching || apps.isRefetching}
          onRefresh={() => {
            self.refetch();
            apps.refetch();
          }}
          tintColor={colors.ink}
        />
      }
    >
      <View className="flex-row gap-5 px-5 pb-6 pt-4">
        <Avatar name={displayName({ name: user.name, stageName: p?.stageName })} url={p?.avatarUrl ?? null} size={104} shape="portrait" />
        <View className="flex-1 justify-end gap-1">
          <Text variant="label">Artist{p?.city ? ` · ${p.city}` : ""}</Text>
          <Text variant="title" numberOfLines={2}>
            {displayName({ name: user.name, stageName: p?.stageName })}
          </Text>
          {p?.available ? <Stamp label="Available for work" tone="green" /> : <Stamp label="Not taking work" tone="muted" />}
        </View>
      </View>

      <View className="gap-3 px-5 pb-6">
        <View className="flex-row justify-between">
          <Text variant="label" className="text-ink">
            Profile {pct}% complete
          </Text>
          <Link href="/profile/edit" asChild>
            <Pressable hitSlop={8}>
              <Text variant="label" className="text-ink underline">
                Edit profile
              </Text>
            </Pressable>
          </Link>
        </View>
        <View className="h-[3px] bg-rule">
          <View className="h-[3px] bg-ink" style={{ width: `${pct}%` }} />
        </View>
        {missing.length ? (
          <Text variant="small">Casting teams filter on these — still missing: {missing.map((m) => m.label.toLowerCase()).join(", ")}.</Text>
        ) : null}
      </View>

      <Section label={`My applications${apps.data ? ` · ${apps.data.items.length}` : ""}`}>
        {apps.data?.items.length ? (
          <View className="-mx-5 border-t border-rule">
            {apps.data.items.map((a) => (
              <Link key={a.id} href={`/calls/${a.call.id}`} asChild>
                <Pressable className="flex-row items-center gap-4 border-b border-rule px-5 py-4">
                  <View className="flex-1 gap-1">
                    <Text variant="label">
                      {formatRef(a.call.ref)} · applied {formatShortDate(a.createdAt.slice(0, 10))}
                    </Text>
                    <Text variant="strong" numberOfLines={1}>
                      {a.call.title}
                    </Text>
                    <Text variant="small" numberOfLines={1}>
                      {a.call.roleName}
                    </Text>
                  </View>
                  <ApplicationStamp status={a.status} />
                </Pressable>
              </Link>
            ))}
          </View>
        ) : (
          <Text variant="small">
            {apps.isPending ? "Loading…" : "You haven't applied to anything yet. Open a call on the Casting Board and tap Apply."}
          </Text>
        )}
      </Section>

      <Section label={`Portfolio · ${photos.length} frames`}>
        <ContactSheet photos={photos} onAdd={addPhoto} adding={uploading} onLongPress={(m) => confirmDelete(m.id)} />
        {photos.length ? <Text variant="small" className="text-muted">Long-press a frame to remove it.</Text> : null}
      </Section>

      <Section label="Details">
        <SpecRow k="Gender" v={p?.gender ? GENDER_LABEL[p.gender] : "—"} />
        <SpecRow k="Experience" v={p?.experience ? EXPERIENCE_LABEL[p.experience] : "—"} />
        <SpecRow k="Height" v={p?.heightCm ? `${p.heightCm} cm` : "—"} />
        <SpecRow k="Work" v={p?.categories.map((c) => CATEGORY_LABEL[c]).join(", ") || "—"} />
        <SpecRow k="Languages" v={p?.languages.join(", ") || "—"} />
        <SpecRow k="Email" v={user.email} />
        <Button label="View public profile" variant="outline" className="mt-3" onPress={() => router.push(`/artists/${user.id}`)} />
      </Section>

      <SignOutRow />
    </Screen>
  );
}

function RecruiterMe({ user }: { user: User }) {
  const calls = useCalls({ mine: true });
  const c = user.company;
  return (
    <Screen
      scroll
      refreshControl={<RefreshControl refreshing={calls.isRefetching} onRefresh={() => void calls.refetch()} tintColor={colors.ink} />}
    >
      <View className="gap-2 px-5 pb-6 pt-4">
        <Text variant="label">
          Casting{c?.verified ? " · verified" : ""}
        </Text>
        <Text variant="title">{c?.company || user.name}</Text>
        <Text variant="small">
          {[user.name, c?.designation, c?.city].filter(Boolean).join(" · ")}
        </Text>
        <View className="mt-4 flex-row gap-3">
          <Button label="Post call" variant="accent" className="flex-1" onPress={() => router.push("/calls/new")} />
          <Button label="Edit details" variant="outline" className="flex-1" onPress={() => router.push("/profile/edit")} />
        </View>
      </View>

      <View className="border-t border-rule px-5 pb-2 pt-6">
        <Text variant="label">My calls{calls.data ? ` · ${calls.data.total}` : ""}</Text>
      </View>
      {calls.data?.items.length ? (
        calls.data.items.map((call) => <CallRow key={call.id} call={call} />)
      ) : calls.isPending ? (
        <Text variant="small" className="px-5 py-4">
          Loading…
        </Text>
      ) : (
        <Empty label="Nothing posted" message="Post your first casting call and applicants will start appearing here." />
      )}

      <SignOutRow />
    </Screen>
  );
}
