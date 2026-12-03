import { Text as RNText, type TextProps } from "react-native";
import { fonts } from "@/theme/tokens";

// Base classes per variant, kept separate from colour so a className colour always wins.
const VARIANTS = {
  display: { base: "font-display text-[44px] leading-[46px]", color: "text-ink" },
  title: { base: "font-display text-[34px] leading-[37px]", color: "text-ink" },
  heading: { base: "font-display text-[24px] leading-[28px]", color: "text-ink" },
  body: { base: "font-sans text-[15px] leading-[22px]", color: "text-ink" },
  strong: { base: "font-sans-semibold text-[15px] leading-[22px]", color: "text-ink" },
  small: { base: "font-sans text-[13px] leading-[18px]", color: "text-ink-soft" },
  label: { base: "font-mono text-[11px] leading-[14px] tracking-[1.2px] uppercase", color: "text-muted" },
  quote: { base: "text-[22px] leading-[27px]", color: "text-ink" },
} as const;

const COLOR_CLASS = /(^|\s)text-(ink|ink-soft|paper|muted|tally|green|brass|rule|sheet)(\s|$)/;

export type TextVariant = keyof typeof VARIANTS;

type Props = TextProps & { variant?: TextVariant; className?: string };

export function Text({ variant = "body", className = "", style, ...rest }: Props) {
  const v = VARIANTS[variant];
  const color = COLOR_CLASS.test(className) ? "" : v.color;
  // Italic serif is applied via style: NativeWind doesn't resolve hyphenated custom font keys reliably.
  const italic = variant === "quote" ? { fontFamily: fonts.displayItalic } : undefined;
  return <RNText className={`${v.base} ${color} ${className}`} style={[italic, style]} {...rest} />;
}
