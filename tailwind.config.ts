import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

// Colours resolve to CSS variables so that each theme in globals.css can swap them.
const token = (name: string) => `rgb(var(--c-${name}) / <alpha-value>)`;

const config: Partial<Config> = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        bg: token("bg"),
        panel: token("panel"),
        surface: token("surface"),
        "surface-2": token("surface-2"),
        ink: token("ink"),
        "ink-strong": token("ink-strong"),
        muted: token("muted"),
        faint: token("faint"),
        "on-ink": token("on-ink"),
        line: token("line"),
        accent: token("accent"),
        band: token("band"),
        "band-ink": token("band-ink"),
        "band-muted": token("band-muted"),
      },
      fontFamily: {
        sans: ["'Creato Display'", "Helvetica Neue", "Arial", "sans-serif"],
        mono: ["'Chivo Mono'", "ui-monospace", "Menlo", "monospace"],
      },
    },
  },
  plugins: [animate],
};

export default config;
