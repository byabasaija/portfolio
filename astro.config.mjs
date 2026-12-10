import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://byabasaija.vercel.app",
  compressHTML: true,
  build: { inlineStylesheets: "always" },
  // Plain code blocks: no highlighter colours, they follow the light/dark theme.
  markdown: { syntaxHighlight: false },
});
