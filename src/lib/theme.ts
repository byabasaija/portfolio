export const THEMES = ["light", "oxblood"] as const;
export type Theme = (typeof THEMES)[number];

export const THEME_STORAGE_KEY = "theme";
export const DEFAULT_THEME: Theme = "oxblood";

/**
 * Runs before first paint:
 * - applies the saved theme, else the default (oxblood), so nothing flashes;
 * - marks the page as having JS (motion CSS is scoped to `.js`).
 */
export const themeInitScript = `
(function (d) {
  try {
    var t = localStorage.getItem("${THEME_STORAGE_KEY}");
    if (${JSON.stringify(THEMES)}.indexOf(t) < 0) t = "${DEFAULT_THEME}";
    d.setAttribute("data-theme", t);
  } catch (e) {}
  d.classList.add("js");
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) d.classList.add("ready");
})(document.documentElement);
`;
