import { router } from "expo-router";
import { useState } from "react";
import { KeyboardAvoidingView, Platform, Pressable, View } from "react-native";
import { BackHeader } from "@/components/navigation/BackHeader";
import { Button, Field, Screen, Text } from "@/components/ui";
import { useAuth, type RegisterInput } from "@/lib/auth";

const ROLE_OPTIONS: { value: RegisterInput["role"]; title: string; detail: string }[] = [
  { value: "artist", title: "I'm an artist", detail: "Actor, model, singer, dancer, anchor or technician" },
  { value: "recruiter", title: "I'm casting", detail: "Casting director, production house or agency" },
];

export default function SignUp() {
  const { register } = useAuth();
  const [role, setRole] = useState<RegisterInput["role"]>("artist");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);

  async function submit() {
    const next: Record<string, string> = {};
    if (name.trim().length < 2) next.name = "Enter your full name.";
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) next.email = "Enter a valid email.";
    if (phone && !/^[+\d][\d\s-]{7,}$/.test(phone.trim())) next.phone = "Enter a valid phone number.";
    if (password.length < 8) next.password = "Use at least 8 characters.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setBusy(true);
    try {
      await register({
        role,
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password,
        phone: phone.trim() || undefined,
      });
    } catch (e) {
      setErrors({ form: e instanceof Error ? e.message : "Couldn't create your account." });
    } finally {
      setBusy(false);
    }
  }

  return (
    <KeyboardAvoidingView className="flex-1 bg-paper" behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <Screen scroll edges={["top", "bottom"]}>
        <BackHeader />
        <View className="gap-2 px-5 pb-6 pt-4">
          <Text variant="label">New profile</Text>
          <Text variant="title">Get on the call sheet.</Text>
        </View>

        <View className="mx-5 mb-8 border-t border-rule">
          {ROLE_OPTIONS.map((o) => {
            const on = role === o.value;
            return (
              <Pressable
                key={o.value}
                onPress={() => setRole(o.value)}
                accessibilityRole="radio"
                accessibilityState={{ checked: on }}
                className="flex-row items-center gap-4 border-b border-rule py-4"
              >
                <View className={`h-5 w-5 items-center justify-center rounded-full border ${on ? "border-ink" : "border-muted"}`}>
                  {on ? <View className="h-2.5 w-2.5 rounded-full bg-ink" /> : null}
                </View>
                <View className="flex-1">
                  <Text variant="strong">{o.title}</Text>
                  <Text variant="small">{o.detail}</Text>
                </View>
              </Pressable>
            );
          })}
        </View>

        <View className="gap-5 px-5">
          <Field
            label={role === "artist" ? "Full name" : "Your name"}
            value={name}
            onChangeText={setName}
            autoComplete="name"
            error={errors.name}
          />
          <Field
            label="Email"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
            autoComplete="email"
            error={errors.email}
          />
          <Field
            label="Phone (optional)"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            placeholder="+91"
            hint="Shared only with casting teams you apply to."
            error={errors.phone}
          />
          <Field
            label="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            autoComplete="new-password"
            error={errors.password}
          />
          {errors.form ? (
            <Text variant="small" className="text-tally">
              {errors.form}
            </Text>
          ) : null}
          <Button label="Create account" arrow loading={busy} onPress={submit} className="mt-2" />
          <Button label="Already registered? Sign in" variant="ghost" onPress={() => router.replace("/sign-in")} />
        </View>
      </Screen>
    </KeyboardAvoidingView>
  );
}
