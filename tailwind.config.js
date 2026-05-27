/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#E85D04",
        secondary: "#1A1A2E",
        accent: "#F48C06",
        surface: "#16213E",
        muted: "#0F3460",
        text: "#EAEAEA",
        subtle: "#9CA3AF",
      },
      fontFamily: {
        heading: ["Rajdhani_700Bold"],
        body: ["Inter_400Regular"],
        bold: ["Inter_600SemiBold"],
      },
    },
  },
  plugins: [],
};
