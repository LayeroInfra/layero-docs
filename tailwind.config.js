// Tailwind в документации — ТОЛЬКО для примитивов design-system
// (src/components/ui, scripts/sync-design-system.mjs) и страниц, собранных из
// них. Глобального сброса (preflight) нет: остальной сайт стилизует Infima,
// и сброс сломал бы её. Тёмная тема Docusaurus — атрибут data-theme.
// Цвета — те же токены, что в design-system/tailwind.config.js (color-mix,
// чтобы модификатор /NN работал); значения — в src/css/custom.css.
const token = (name) =>
  `color-mix(in srgb, var(${name}) calc(<alpha-value> * 100%), transparent)`;

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/components/ui/**/*.{ts,tsx}", "./src/pages/feedback.tsx"],
  darkMode: ["selector", "[data-theme='dark']"],
  corePlugins: { preflight: false },
  theme: {
    extend: {
      colors: {
        neutral: {
          500: "rgb(var(--neutral-500) / <alpha-value>)",
          900: "rgb(var(--neutral-900) / <alpha-value>)",
        },
        border: token("--border"),
        input: token("--input"),
        ring: token("--ring"),
        background: token("--background"),
        foreground: token("--foreground"),
        primary: { DEFAULT: token("--primary"), foreground: token("--primary-foreground") },
        secondary: { DEFAULT: token("--secondary"), foreground: token("--secondary-foreground") },
        destructive: { DEFAULT: token("--destructive"), foreground: token("--destructive-foreground") },
        muted: { DEFAULT: token("--muted"), foreground: token("--muted-foreground") },
        accent: { DEFAULT: token("--accent"), foreground: token("--accent-foreground") },
        popover: { DEFAULT: token("--popover"), foreground: token("--popover-foreground") },
        card: { DEFAULT: token("--card"), foreground: token("--card-foreground") },
        overlay: token("--hover-overlay"),
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
