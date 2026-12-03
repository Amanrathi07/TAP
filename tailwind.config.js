/** @type {import('tailwindcss').Config} */
const { colors } = require("./src/theme/colors.js");

module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  // App is light-only (userInterfaceStyle: "light"); "class" stops NativeWind fighting the forced scheme on web.
  darkMode: "class",
  theme: {
    extend: {
      colors,
      fontFamily: {
        display: ["InstrumentSerif_400Regular"],
        "display-italic": ["InstrumentSerif_400Regular_Italic"],
        sans: ["Archivo_400Regular"],
        "sans-medium": ["Archivo_500Medium"],
        "sans-semibold": ["Archivo_600SemiBold"],
        mono: ["IBMPlexMono_500Medium"],
      },
      borderRadius: { chip: "2px", control: "6px", media: "10px" },
    },
  },
  plugins: [],
};
