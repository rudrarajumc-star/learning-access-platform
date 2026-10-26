import type { Config } from "tailwindcss";

const c = (v: string) => `rgb(var(${v}) / <alpha-value>)`;

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: c("--bg"),
        surface: c("--surface"),
        "surface-2": c("--surface-2"),
        border: c("--border"),
        ink: c("--ink"),
        "ink-soft": c("--ink-soft"),
        "ink-faint": c("--ink-faint"),
        brand: c("--brand"),
        "brand-soft": c("--brand-soft"),
        good: c("--good"),
        warn: c("--warn"),
        bad: c("--bad"),
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      borderRadius: {
        xl: "14px",
        "2xl": "18px",
      },
      letterSpacing: {
        tightish: "-0.011em",
        tight2: "-0.02em",
      },
    },
  },
  plugins: [],
};

export default config;
