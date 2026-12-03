import { router } from "expo-router";
import { useState } from "react";
import { KeyboardAvoidingView, Platform, View } from "react-native";
import { BackHeader } from "@/components/navigation/BackHeader";
import { Button, Field, Screen, Text } from "@/components/ui";
import { useAuth } from "@/lib/auth";

export default function SignIn() {
  const { signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit() {
    if (!email.trim() || !password) return setError("Enter your email and password.");
    setBusy(true);
    setError(null);
    try {
      await signIn(email.trim().toLowerCase(), password);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Couldn't sign in.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <KeyboardAvoidingView className="flex-1 bg-paper" behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <Screen scroll edges={["top", "bottom"]}>
        <BackHeader />
        <View className="gap-2 px-5 pb-8 pt-4">
          <Text variant="label">Sign in</Text>
          <Text variant="title">Welcome back to the board.</Text>
        </View>
        <View className="gap-5 px-5">
          <Field
            label="Email"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            autoComplete="email"
            keyboardType="email-address"
            placeholder="you@example.com"
          />
          <Field
            label="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            autoComplete="password"
            onSubmitEditing={submit}
            error={error}
          />
          <Button label="Sign in" loading={busy} onPress={submit} className="mt-2" />
          <Button label="New here? Create a profile" variant="ghost" onPress={() => router.replace("/sign-up")} />
        </View>
      </Screen>
    </KeyboardAvoidingView>
  );
}
