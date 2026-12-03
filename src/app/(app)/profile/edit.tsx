import { router } from "expo-router";
import { useState } from "react";
import { Alert, KeyboardAvoidingView, Platform, Pressable, Switch, View } from "react-native";
import { BackHeader } from "@/components/navigation/BackHeader";
import { Avatar, Button, ChipGroup, Field, Screen, Section, Text } from "@/components/ui";
import {
  CATEGORIES,
  CATEGORY_LABEL,
  EXPERIENCE,
  EXPERIENCE_LABEL,
  GENDER_LABEL,
  LANGUAGES,
  SKILLS,
  type Category,
  type Experience,
  type Gender,
} from "@/constants/options";
import { useSaveArtistProfile, useSaveRecruiterProfile } from "@/features/profile/api";
import { pickAndUploadImage } from "@/features/profile/pickImage";
import { useUser } from "@/lib/auth";
import type { User } from "@/lib/types";
import { colors } from "@/theme/tokens";

const ARTIST_GENDERS = ["female", "male", "non_binary"] as const satisfies readonly Gender[];

export default function EditProfile() {
  const user = useUser();
  return (
    <KeyboardAvoidingView className="flex-1 bg-paper" behavior={Platform.OS === "ios" ? "padding" : undefined}>
      {user.role === "artist" ? <ArtistForm user={user} /> : <RecruiterForm user={user} />}
    </KeyboardAvoidingView>
  );
}

function ArtistForm({ user }: { user: User }) {
  const p = user.profile;
  const save = useSaveArtistProfile();
  const [name, setName] = useState(user.name);
  const [stageName, setStageName] = useState(p?.stageName ?? "");
  const [avatarUrl, setAvatarUrl] = useState(p?.avatarUrl ?? null);
  const [uploading, setUploading] = useState(false);
  const [bio, setBio] = useState(p?.bio ?? "");
  const [city, setCity] = useState(p?.city ?? "");
  const [state, setState] = useState(p?.state ?? "");
  const [gender, setGender] = useState<Gender[]>(p?.gender ? [p.gender] : []);
  const [dob, setDob] = useState(p?.dob ?? "");
  const [height, setHeight] = useState(p?.heightCm ? String(p.heightCm) : "");
  const [experience, setExperience] = useState<Experience[]>(p?.experience ? [p.experience] : []);
  const [categories, setCategories] = useState<Category[]>(p?.categories ?? []);
  const [skills, setSkills] = useState<string[]>(p?.skills ?? []);
  const [languages, setLanguages] = useState<string[]>(p?.languages ?? []);
  const [showreelUrl, setShowreelUrl] = useState(p?.showreelUrl ?? "");
  const [instagram, setInstagram] = useState(p?.instagram ?? "");
  const [available, setAvailable] = useState(p?.available ?? true);
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function changePhoto() {
    try {
      setUploading(true);
      const url = await pickAndUploadImage();
      if (url) setAvatarUrl(url);
    } catch (e) {
      Alert.alert("Upload failed", e instanceof Error ? e.message : "Try a smaller image.");
    } finally {
      setUploading(false);
    }
  }

  function submit() {
    const e: Record<string, string> = {};
    if (name.trim().length < 2) e.name = "Enter your name.";
    if (dob && !/^\d{4}-\d{2}-\d{2}$/.test(dob)) e.dob = "Use YYYY-MM-DD.";
    if (height && !/^\d{2,3}$/.test(height)) e.height = "Height in centimetres, e.g. 172.";
    if (showreelUrl && !/^https?:\/\//.test(showreelUrl)) e.showreel = "Paste a full link starting with https://";
    setErrors(e);
    if (Object.keys(e).length) return;
    save.mutate(
      {
        name: name.trim(),
        stageName: stageName.trim() || null,
        avatarUrl,
        bio: bio.trim() || null,
        city: city.trim() || null,
        state: state.trim() || null,
        gender: gender[0] ?? null,
        dob: dob || null,
        heightCm: height ? Number(height) : null,
        experience: experience[0] ?? null,
        categories,
        skills,
        languages,
        showreelUrl: showreelUrl.trim() || null,
        instagram: instagram.trim().replace(/^@/, "") || null,
        available,
      },
      {
        onSuccess: () => router.back(),
        onError: (err) => setErrors({ form: err.message }),
      },
    );
  }

  return (
    <Screen scroll edges={["top", "bottom"]} footer={<Button label="Save profile" loading={save.isPending} onPress={submit} />}>
      <BackHeader label="Cancel" />
      <View className="gap-2 px-5 pb-6 pt-2">
        <Text variant="label">Artist profile</Text>
        <Text variant="title">How casting sees you.</Text>
      </View>

      <Section label="Headshot">
        <View className="flex-row items-end gap-5">
          <Avatar name={name || "?"} url={avatarUrl} size={96} shape="portrait" />
          <View className="flex-1 gap-2">
            <Text variant="small">A recent, unfiltered headshot in natural light. Face clearly visible.</Text>
            <Pressable onPress={changePhoto} disabled={uploading} hitSlop={8}>
              <Text variant="label" className="text-ink underline">
                {uploading ? "Uploading…" : avatarUrl ? "Replace photo" : "Upload photo"}
              </Text>
            </Pressable>
          </View>
        </View>
      </Section>

      <Section label="Basics">
        <View className="gap-5">
          <Field label="Full name" value={name} onChangeText={setName} error={errors.name} />
          <Field label="Stage name (optional)" value={stageName} onChangeText={setStageName} />
          <Field
            label="Bio"
            value={bio}
            onChangeText={setBio}
            multiline
            maxLength={600}
            placeholder="Training, notable credits, the kind of roles you're after."
          />
          <View className="flex-row gap-3">
            <View className="flex-1">
              <Field label="City" value={city} onChangeText={setCity} placeholder="Chandigarh" />
            </View>
            <View className="flex-1">
              <Field label="State" value={state} onChangeText={setState} placeholder="Punjab" />
            </View>
          </View>
        </View>
      </Section>

      <Section label="Casting specs">
        <View className="gap-5">
          <View className="gap-2">
            <Text variant="label">Gender</Text>
            <ChipGroup options={ARTIST_GENDERS} labels={GENDER_LABEL} value={gender} onChange={setGender} single />
          </View>
          <View className="flex-row gap-3">
            <View className="flex-1">
              <Field label="Date of birth" value={dob} onChangeText={setDob} placeholder="YYYY-MM-DD" error={errors.dob} />
            </View>
            <View className="flex-1">
              <Field label="Height (cm)" value={height} onChangeText={setHeight} keyboardType="number-pad" error={errors.height} />
            </View>
          </View>
          <View className="gap-2">
            <Text variant="label">Experience</Text>
            <ChipGroup options={EXPERIENCE} labels={EXPERIENCE_LABEL} value={experience} onChange={setExperience} single />
          </View>
        </View>
      </Section>

      <Section label="Work you're looking for">
        <ChipGroup options={CATEGORIES} labels={CATEGORY_LABEL} value={categories} onChange={setCategories} />
      </Section>

      <Section label="Skills">
        <ChipGroup options={SKILLS} value={skills} onChange={setSkills} />
      </Section>

      <Section label="Languages">
        <ChipGroup options={LANGUAGES} value={languages} onChange={setLanguages} />
      </Section>

      <Section label="Links">
        <View className="gap-5">
          <Field
            label="Showreel"
            value={showreelUrl}
            onChangeText={setShowreelUrl}
            autoCapitalize="none"
            keyboardType="url"
            placeholder="https://youtube.com/…"
            error={errors.showreel}
          />
          <Field label="Instagram" value={instagram} onChangeText={setInstagram} autoCapitalize="none" placeholder="@handle" />
        </View>
      </Section>

      <Section label="Availability">
        <View className="flex-row items-center justify-between">
          <Text variant="body" className="flex-1">
            Show me as available for work
          </Text>
          <Switch
            value={available}
            onValueChange={setAvailable}
            trackColor={{ true: colors.ink, false: colors.rule }}
            thumbColor={colors.sheet}
          />
        </View>
        {errors.form ? (
          <Text variant="small" className="text-tally">
            {errors.form}
          </Text>
        ) : null}
      </Section>
    </Screen>
  );
}

function RecruiterForm({ user }: { user: User }) {
  const c = user.company;
  const save = useSaveRecruiterProfile();
  const [company, setCompany] = useState(c?.company ?? "");
  const [designation, setDesignation] = useState(c?.designation ?? "");
  const [city, setCity] = useState(c?.city ?? "");
  const [error, setError] = useState<string | null>(null);

  return (
    <Screen
      scroll
      edges={["top", "bottom"]}
      footer={
        <Button
          label="Save details"
          loading={save.isPending}
          onPress={() =>
            save.mutate(
              { company: company.trim() || null, designation: designation.trim() || null, city: city.trim() || null },
              { onSuccess: () => router.back(), onError: (e) => setError(e.message) },
            )
          }
        />
      }
    >
      <BackHeader label="Cancel" />
      <View className="gap-2 px-5 pb-6 pt-2">
        <Text variant="label">Casting account</Text>
        <Text variant="title">Who’s casting?</Text>
        <Text variant="small">Artists see this on every call you post.</Text>
      </View>
      <Section label="Company">
        <View className="gap-5">
          <Field label="Production house / agency" value={company} onChangeText={setCompany} />
          <Field label="Your designation" value={designation} onChangeText={setDesignation} placeholder="Casting director" />
          <Field label="City" value={city} onChangeText={setCity} error={error} />
        </View>
      </Section>
    </Screen>
  );
}
