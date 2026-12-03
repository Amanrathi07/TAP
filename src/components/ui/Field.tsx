import { useState } from "react";
import { TextInput, View, type TextInputProps } from "react-native";
import { colors, fonts } from "@/theme/tokens";
import { Text } from "./Text";

type Props = TextInputProps & {
  label: string;
  error?: string | null;
  hint?: string;
};

export function Field({ label, error, hint, multiline, style, onFocus, onBlur, ...rest }: Props) {
  const [focused, setFocused] = useState(false);
  return (
    <View className="gap-2">
      <Text variant="label">{label}</Text>
      <TextInput
        placeholderTextColor={colors.muted}
        multiline={multiline}
        onFocus={(e) => {
          setFocused(true);
          onFocus?.(e);
        }}
        onBlur={(e) => {
          setFocused(false);
          onBlur?.(e);
        }}
        style={[
          {
            fontFamily: fonts.sans,
            fontSize: 16,
            color: colors.ink,
            backgroundColor: colors.sheet,
            borderWidth: 1,
            borderColor: error ? colors.tally : focused ? colors.ink : colors.rule,
            borderRadius: 6,
            paddingHorizontal: 14,
            paddingVertical: multiline ? 12 : 0,
            minHeight: multiline ? 110 : 50,
            textAlignVertical: multiline ? "top" : "center",
          },
          style,
        ]}
        {...rest}
      />
      {error ? (
        <Text variant="small" className="text-tally">
          {error}
        </Text>
      ) : hint ? (
        <Text variant="small" className="text-muted">
          {hint}
        </Text>
      ) : null}
    </View>
  );
}
