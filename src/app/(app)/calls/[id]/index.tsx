import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Alert, KeyboardAvoidingView, Platform, View } from "react-native";
import { BackHeader } from "@/components/navigation/BackHeader";
import { ApplicationStamp, Button, ErrorState, Field, Loading, Screen, Section, Slate, SpecRow, Text } from "@/components/ui";
import { CATEGORY_LABEL, GENDER_LABEL } from "@/constants/options";
import { useApply, useCall, useUpdateCall } from "@/features/calls/api";
import { useUser } from "@/lib/auth";
import { ageRange, daysUntil, formatDate, formatRef, formatShortDate } from "@/lib/format";
import type { CallDetail } from "@/lib/types";

export default function CallScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const query = useCall(id);

  if (query.isPending)
    return (
      <Screen>
        <BackHeader />
        <Loading />
      </Screen>
    );
  if (query.isError)
    return (
      <Screen>
        <BackHeader />
        <ErrorState error={query.error} onRetry={query.refetch} />
      </Screen>
    );
  return <CallView call={query.data} />;
}

function CallView({ call }: { call: CallDetail }) {
  const user = useUser();
  const days = daysUntil(call.deadline);
  const deadlineTone = call.status === "open" && days !== null && days >= 0 && days <= 5 ? "tally" : undefined;

  return (
    <KeyboardAvoidingView className="flex-1 bg-paper" behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <Screen scroll edges={["top", "bottom"]} footer={<CallFooter call={call} isArtist={user.role === "artist"} />}>
        <BackHeader label="Casting Board" />
        <View className="gap-3 px-5 pb-6 pt-2">
          <Text variant="label">
            {call.production ?? CATEGORY_LABEL[call.category]}
            {call.status === "closed" ? " · Closed" : ""}
          </Text>
          <Text variant="title">{call.title}</Text>
          <Text variant="small">
            Posted by {call.recruiter.company ?? call.recruiter.name} · {call.applicantCount} applied
          </Text>
        </View>

        <View className="px-5 pb-6">
          <Slate
            cells={[
              { k: "Ref", v: formatRef(call.ref).replace("CALL ", "#") },
              { k: "Type", v: CATEGORY_LABEL[call.category] },
              {
                k: "Closes",
                v: call.status === "closed" ? "Closed" : call.deadline ? formatShortDate(call.deadline) : "Rolling",
                tone: deadlineTone,
              },
            ]}
          />
        </View>

        <Section label="The role">
          <Text variant="heading">{call.roleName}</Text>
          <View className="mt-1">
            <SpecRow k="Playing age" v={ageRange(call.ageMin, call.ageMax)} />
            <SpecRow k="Gender" v={GENDER_LABEL[call.gender]} />
            <SpecRow k="Languages" v={call.languages.join(", ") || "Any"} />
            <SpecRow k="Location" v={call.city} />
            <SpecRow k="Pay" v={call.compensation ?? "Discussed at audition"} />
          </View>
        </Section>

        <Section label="Brief">
          <Text variant="body">{call.description}</Text>
        </Section>

        <Section label="Audition">
          <SpecRow k="Date" v={formatDate(call.auditionDate)} />
          <SpecRow k="Venue" v={call.auditionVenue ?? "Shared with shortlisted artists"} />
          <SpecRow k="Deadline" v={formatDate(call.deadline)} />
        </Section>
      </Screen>
    </KeyboardAvoidingView>
  );
}

function CallFooter({ call, isArtist }: { call: CallDetail; isArtist: boolean }) {
  const apply = useApply(call.id);
  const update = useUpdateCall(call.id);
  const [composing, setComposing] = useState(false);
  const [note, setNote] = useState("");

  if (call.isOwner) {
    return (
      <View className="flex-row gap-3">
        <Button
          label={`Applicants (${call.applicantCount})`}
          className="flex-1"
          onPress={() => router.push(`/calls/${call.id}/applicants`)}
        />
        <Button
          label={call.status === "open" ? "Close call" : "Reopen"}
          variant="outline"
          loading={update.isPending}
          onPress={() =>
            call.status === "open"
              ? Alert.alert("Close this call?", "Artists won't be able to apply any more.", [
                  { text: "Cancel", style: "cancel" },
                  { text: "Close call", style: "destructive", onPress: () => update.mutate({ status: "closed" }) },
                ])
              : update.mutate({ status: "open" })
          }
        />
      </View>
    );
  }

  if (!isArtist) {
    return <Text variant="small">Only artists can apply. You’re viewing this as a casting account.</Text>;
  }

  if (call.hasApplied) {
    return (
      <View className="flex-row items-center justify-between py-2">
        <Text variant="small" className="flex-1">
          {call.applicationStatus === "shortlisted"
            ? "You're shortlisted. Watch your phone for audition details."
            : call.applicationStatus === "selected"
              ? "You've been selected for this role."
              : call.applicationStatus === "rejected"
                ? "The team went another way on this one."
                : "Application sent. The casting team will review it."}
        </Text>
        <ApplicationStamp status={call.applicationStatus ?? "applied"} />
      </View>
    );
  }

  if (call.status === "closed") return <Text variant="small">This call is closed to new applications.</Text>;

  if (!composing) return <Button label="Apply for this role" variant="accent" arrow onPress={() => setComposing(true)} />;

  return (
    <View className="gap-3">
      <Field
        label="Note to the casting team (optional)"
        value={note}
        onChangeText={setNote}
        multiline
        maxLength={500}
        placeholder="Relevant credits, availability on the audition date, languages…"
        autoFocus
      />
      <View className="flex-row gap-3">
        <Button label="Cancel" variant="outline" onPress={() => setComposing(false)} />
        <Button
          label="Send application"
          variant="accent"
          className="flex-1"
          loading={apply.isPending}
          onPress={() =>
            apply.mutate(note.trim(), {
              onError: (e) => Alert.alert("Couldn't apply", e.message),
            })
          }
        />
      </View>
      <Text variant="small" className="text-muted">
        Your profile, photos and contact details are shared with this casting team.
      </Text>
    </View>
  );
}
