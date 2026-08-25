import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0F172A",
          2: "#1E293B",
          soft: "#334155",
        },
        brand: {
          blue: "#2563EB",
          "blue-light": "#3B82F6",
          violet: "#7C3AED",
          "violet-light": "#A78BFA",
          purple: "#6D28D9",
          gold: "#F59E0B",
          mint: "#10B981",
        },
        paper: "#FFFFFF",
        surface: "#F8FAFC",
        muted: "#64748B",
        border: "#E2E8F0",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Manrope", "Inter", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "grad-brand": "linear-gradient(135deg, #2563EB 0%, #7C3AED 100%)",
        "grad-soft": "linear-gradient(135deg, #EFF6FF 0%, #F5F3FF 100%)",
        "grad-gold": "linear-gradient(135deg, #FBBF24, #F59E0B)",
        "grad-hero": "linear-gradient(135deg, #0F172A 0%, #1E3A8A 50%, #4C1D95 100%)",
      },
      boxShadow: {
        card: "0 4px 24px -4px rgba(15, 23, 42, 0.08)",
        "card-hover": "0 12px 40px -8px rgba(37, 99, 235, 0.18)",
        soft: "0 2px 12px rgba(15, 23, 42, 0.06)",
        glow: "0 8px 30px -6px rgba(124, 58, 237, 0.35)",
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.25rem",
        "4xl": "1.5rem",
      },
    },
  },
  plugins: [],
};
export default config;
