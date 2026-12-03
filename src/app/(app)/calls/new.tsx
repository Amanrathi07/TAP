import { router } from "expo-router";
import { useState } from "react";
import { KeyboardAvoidingView, Platform, View } from "react-native";
import { BackHeader } from "@/components/navigation/BackHeader";
import { Button, ChipGroup, Field, Screen, Section, Text } from "@/components/ui";
import { CATEGORIES, CATEGORY_LABEL, GENDER_LABEL, GENDERS, LANGUAGES, type Category, type Gender } from "@/constants/options";
import { useCreateCall } from "@/features/calls/api";
import type { CallInput } from "@/lib/types";

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export default function NewCall() {
  const create = useCreateCall();
  const [title, setTitle] = useState("");
  const [production, setProduction] = useState("");
  const [category, setCategory] = useState<Category[]>(["film"]);
  const [roleName, setRoleName] = useState("");
  const [gender, setGender] = useState<Gender[]>(["any"]);
  const [ageMin, setAgeMin] = useState("");
  const [ageMax, setAgeMax] = useState("");
  const [languages, setLanguages] = useState<string[]>(["Hindi"]);
  const [city, setCity] = useState("");
  const [compensation, setCompensation] = useState("");
  const [description, setDescription] = useState("");
  const [auditionDate, setAuditionDate] = useState("");
  const [auditionVenue, setAuditionVenue] = useState("");
  const [deadline, setDeadline] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  function submit() {
    const e: Record<string, string> = {};
    if (title.trim().length < 3) e.title = "Give the project a title.";
    if (!roleName.trim()) e.roleName = "Which role are you casting?";
    if (!city.trim()) e.city = "Where is the shoot or audition?";
    if (description.trim().length < 20) e.description = "Add a short brief (at least a couple of lines).";
    if (ageMin && !/^\d+$/.test(ageMin)) e.age = "Ages must be numbers.";
    if (ageMax && !/^\d+$/.test(ageMax)) e.age = "Ages must be numbers.";
    if (ageMin && ageMax && Number(ageMin) > Number(ageMax)) e.age = "Minimum age is above the maximum.";
    if (auditionDate && !DATE_RE.test(auditionDate)) e.auditionDate = "Use YYYY-MM-DD.";
    if (deadline && !DATE_RE.test(deadline)) e.deadline = "Use YYYY-MM-DD.";
    setErrors(e);
    if (Object.keys(e).length) return;

    const input: CallInput = {
      title: title.trim(),
      category: category[0] ?? "film",
      production: production.trim() || undefined,
      roleName: roleName.trim(),
      description: description.trim(),
      gender: gender[0] ?? "any",
      ageMin: ageMin ? Number(ageMin) : undefined,
      ageMax: ageMax ? Number(ageMax) : undefined,
      languages,
      city: city.trim(),
      compensation: compensation.trim() || undefined,
      auditionDate: auditionDate || undefined,
      auditionVenue: auditionVenue.trim() || undefined,
      deadline: deadline || undefined,
    };
    create.mutate(input, {
      onSuccess: (call) => router.replace(`/calls/${call.id}`),
      onError: (err) => setErrors({ form: err.message }),
    });
  }

  return (
    <KeyboardAvoidingView className="flex-1 bg-paper" behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <Screen
        scroll
        edges={["top", "bottom"]}
        footer={<Button label="Post call" variant="accent" arrow loading={create.isPending} onPress={submit} />}
      >
        <BackHeader label="Cancel" />
        <View className="gap-2 px-5 pb-6 pt-2">
          <Text variant="label">New casting call</Text>
          <Text variant="title">What are you casting?</Text>
        </View>

        <Section label="Project">
          <View className="gap-5">
            <Field label="Project title" value={title} onChangeText={setTitle} placeholder="e.g. Untitled Punjabi feature" error={errors.title} />
            <Field label="Production house (optional)" value={production} onChangeText={setProduction} />
            <View className="gap-2">
              <Text variant="label">Type of work</Text>
              <ChipGroup options={CATEGORIES} labels={CATEGORY_LABEL} value={category} onChange={(v) => v.length && setCategory(v)} single />
            </View>
          </View>
        </Section>

        <Section label="The role">
          <View className="gap-5">
            <Field label="Character" value={roleName} onChangeText={setRoleName} placeholder="e.g. Lead — “Simran”, college student" error={errors.roleName} />
            <View className="gap-2">
              <Text variant="label">Gender</Text>
              <ChipGroup options={GENDERS} labels={GENDER_LABEL} value={gender} onChange={(v) => v.length && setGender(v)} single />
            </View>
            <View className="flex-row gap-3">
              <View className="flex-1">
                <Field label="Age from" value={ageMin} onChangeText={setAgeMin} keyboardType="number-pad" placeholder="18" />
              </View>
              <View className="flex-1">
                <Field label="Age to" value={ageMax} onChangeText={setAgeMax} keyboardType="number-pad" placeholder="28" />
              </View>
            </View>
            {errors.age ? (
              <Text variant="small" className="-mt-3 text-tally">
                {errors.age}
              </Text>
            ) : null}
            <View className="gap-2">
              <Text variant="label">Languages</Text>
              <ChipGroup options={LANGUAGES} value={languages} onChange={setLanguages} />
            </View>
            <Field
              label="Brief"
              value={description}
              onChangeText={setDescription}
              multiline
              placeholder="Story, character, what you want to see in the self-tape, shoot schedule…"
              error={errors.description}
            />
          </View>
        </Section>

        <Section label="Logistics">
          <View className="gap-5">
            <Field label="City" value={city} onChangeText={setCity} placeholder="Chandigarh" error={errors.city} />
            <Field label="Pay (optional)" value={compensation} onChangeText={setCompensation} placeholder="₹15,000 per shoot day" />
            <Field label="Audition date" value={auditionDate} onChangeText={setAuditionDate} placeholder="YYYY-MM-DD" error={errors.auditionDate} />
            <Field label="Audition venue (optional)" value={auditionVenue} onChangeText={setAuditionVenue} />
            <Field
              label="Applications close"
              value={deadline}
              onChangeText={setDeadline}
              placeholder="YYYY-MM-DD"
              hint="Leave empty to keep the call open until you close it."
              error={errors.deadline}
            />
            {errors.form ? (
              <Text variant="small" className="text-tally">
                {errors.form}
              </Text>
            ) : null}
          </View>
        </Section>
      </Screen>
    </KeyboardAvoidingView>
  );
}
