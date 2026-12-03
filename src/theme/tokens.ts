// eslint-disable-next-line @typescript-eslint/no-require-imports
const { colors: raw } = require("./colors.js") as { colors: Record<string, string> };

export const colors = {
  paper: raw.paper,
  sheet: raw.sheet,
  ink: raw.ink,
  inkSoft: raw["ink-soft"],
  muted: raw.muted,
  rule: raw.rule,
  tally: raw.tally,
  brass: raw.brass,
  green: raw.green,
} as const;

export const fonts = {
  display: "InstrumentSerif_400Regular",
  displayItalic: "InstrumentSerif_400Regular_Italic",
  sans: "Archivo_400Regular",
  sansMedium: "Archivo_500Medium",
  sansSemibold: "Archivo_600SemiBold",
  mono: "IBMPlexMono_500Medium",
} as const;

export const space = { gutter: 20, section: 32 } as const;
