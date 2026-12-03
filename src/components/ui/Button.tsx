import { ActivityIndicator, Pressable, type PressableProps } from "react-native";
import { colors } from "@/theme/tokens";
import { Text } from "./Text";

type Variant = "primary" | "accent" | "ghost" | "outline";

const BOX: Record<Variant, string> = {
  primary: "bg-ink",
  accent: "bg-tally",
  outline: "border border-ink bg-transparent",
  ghost: "bg-transparent",
};
const LABEL: Record<Variant, string> = {
  primary: "text-paper",
  accent: "text-paper",
  outline: "text-ink",
  ghost: "text-ink underline",
};

type Props = Omit<PressableProps, "children"> & {
  label: string;
  variant?: Variant;
  loading?: boolean;
  arrow?: boolean;
  className?: string;
};

export function Button({ label, variant = "primary", loading, arrow, disabled, className = "", ...rest }: Props) {
  const inactive = disabled || loading;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !!inactive, busy: !!loading }}
      disabled={inactive}
      className={`h-[52px] flex-row items-center justify-center rounded-control px-5 ${BOX[variant]} ${inactive ? "opacity-50" : ""} ${className}`}
      style={({ pressed }) => (pressed ? { opacity: 0.85, transform: [{ translateY: 1 }] } : undefined)}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator color={variant === "primary" || variant === "accent" ? colors.paper : colors.ink} />
      ) : (
        <Text variant="strong" className={LABEL[variant]}>
          {label}
          {arrow ? "  →" : ""}
        </Text>
      )}
    </Pressable>
  );
}
