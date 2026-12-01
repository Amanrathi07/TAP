/** @type {import('tailwindcss').Config} */
module.exports = {
  // All files that use NativeWind classes
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {},
  },
  plugins: [],
}