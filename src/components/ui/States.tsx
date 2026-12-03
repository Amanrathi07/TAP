import { ActivityIndicator, View } from "react-native";
import { colors } from "@/theme/tokens";
import { Button } from "./Button";
import { Text } from "./Text";

export function Loading({ label = "Loading" }: { label?: string }) {
  return (
    <View className="flex-1 items-start justify-center gap-3 px-5 py-16">
      <ActivityIndicator color={colors.ink} />
      <Text variant="label">{label}</Text>
    </View>
  );
}

export function Empty({ label, message, action }: { label: string; message: string; action?: { label: string; onPress: () => void } }) {
  return (
    <View className="gap-2 px-5 py-12">
      <Text variant="label">{label}</Text>
      <Text variant="body" className="text-ink-soft">
        {message}
      </Text>
      {action ? <Button variant="outline" label={action.label} onPress={action.onPress} className="mt-4 self-start" /> : null}
    </View>
  );
}

export function ErrorState({ error, onRetry }: { error: unknown; onRetry?: () => void }) {
  const message = error instanceof Error ? error.message : "Something went wrong.";
  return (
    <View className="gap-2 px-5 py-12">
      <Text variant="label" className="text-tally">
        Couldn’t load
      </Text>
      <Text variant="body" className="text-ink-soft">
        {message}
      </Text>
      {onRetry ? <Button variant="outline" label="Try again" onPress={onRetry} className="mt-4 self-start" /> : null}
    </View>
  );
}
