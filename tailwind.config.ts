import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        void:  "#0D0D0B",
        smoke: "#1A1A17",
        ash:   "#2E2E2A",
        dust:  "#4A4A44",
        bone:  "#8A8A80",
        paper: "#F5F0E8",
        ivory: "#EDE8DC",
        sand:  "#C8B89A",
        white: "#FAFAF8",
      },
      fontFamily: {
        display: ["var(--font-cormorant)", "serif"],
        mono:    ["var(--font-space-mono)", "monospace"],
      },
      fontSize: {
        hero: ["clamp(72px, 12vw, 160px)", { lineHeight: "0.9" }],
        display: ["clamp(48px, 8vw, 80px)", { lineHeight: "0.95" }],
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease forwards",
        "slide-up": "slideUp 0.8s ease forwards",
        "tick": "tick 1.5s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        slideUp: {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        tick: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(6px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
