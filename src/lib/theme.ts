export const THEMES = ["light", "dark"] as const;
export type Theme = (typeof THEMES)[number];

export const THEME_STORAGE_KEY = "theme";
export const DEFAULT_THEME: Theme = "light";

/**
 * Runs before first paint:
 * - applies the saved theme, else the device setting, so nothing flashes;
 * - marks the page as having JS (motion CSS is scoped to `.js`).
 */
export const themeInitScript = `
(function (d) {
  try {
    var t = localStorage.getItem("${THEME_STORAGE_KEY}");
    if (${JSON.stringify(THEMES)}.indexOf(t) < 0) t = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "${DEFAULT_THEME}";
    d.setAttribute("data-theme", t);
  } catch (e) {}
  d.classList.add("js");
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) d.classList.add("ready");
})(document.documentElement);
`;
