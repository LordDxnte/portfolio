import defaultTheme from "tailwindcss/defaultTheme"

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", ...defaultTheme.fontFamily.sans],
        display: ["Cinzel", ...defaultTheme.fontFamily.serif],
        pixel: ["Silkscreen", ...defaultTheme.fontFamily.mono],
      },
      colors: {
        obsidian: "#0b0a0f",
        surface: "#14121b",
        badge: "#1e1928",
        bone: "#e8e2d5",
        parchment: "#9c94a8",
        crimson: {
          DEFAULT: "#dc2626",
          deep: "#991b1b",
          ink: "#881337",
        },
        gold: {
          DEFAULT: "#c8a24a",
          dark: "#8c6a1f",
        },
        aged: "#f4efe6",
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: "full",
          },
        },
      },
      animation: {
        eclipsePulse: "eclipsePulse 6s ease-in-out infinite",
      },
      keyframes: {
        eclipsePulse: {
          "0%, 100%": {
            opacity: "0.88",
            transform: "scale(1)",
          },
          "50%": {
            opacity: "1",
            transform: "scale(1.035)",
          },
        },
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
}
