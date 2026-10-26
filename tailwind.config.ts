import type { Config } from "tailwindcss";

/**
 * Design system for the invitation.
 *
 * Palette (neutral luxury aesthetic):
 *   cream     #F9F6F0  -> page background
 *   forest    #2C3E35  -> primary "deep sage" brand colour
 *   gold      #D4AF37  -> accent, dividers, buttons
 *   charcoal  #1A1A1A  -> body text
 *
 * Typography is wired to CSS variables populated by `next/font` in
 * `src/app/layout.tsx`, so the actual font files are self-hosted by Next.js.
 */
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: "#F9F6F0",
          dark: "#F1EADD",
        },
        forest: {
          DEFAULT: "#2C3E35",
          light: "#3B5247",
          dark: "#1F2D26",
        },
        gold: {
          DEFAULT: "#D4AF37",
          light: "#E5C76B",
          dark: "#A98A22",
        },
        charcoal: "#1A1A1A",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        widest: "0.25em",
        "ultra-wide": "0.4em",
      },
      maxWidth: {
        content: "64rem",
      },
      keyframes: {
        "spin-slow": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.9)", opacity: "0.7" },
          "80%, 100%": { transform: "scale(1.6)", opacity: "0" },
        },
      },
      animation: {
        "spin-slow": "spin-slow 8s linear infinite",
        float: "float 4s ease-in-out infinite",
        "pulse-ring": "pulse-ring 2.4s cubic-bezier(0.24, 0, 0.38, 1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
