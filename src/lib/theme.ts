export const THEMES = ["light", "dark", "oxblood"] as const;
export type Theme = (typeof THEMES)[number];

export const THEME_STORAGE_KEY = "theme";

/**
 * Runs before first paint:
 * - applies the saved theme, else the device setting, so nothing flashes;
 * - marks the page as having JS (motion CSS is scoped to `.js`);
 * - on a hard load from outside the site (or a reload) adds `intro first`,
 *   which shows the loader and plays the opening sequence once.
 */
export const themeInitScript = `
(function (d) {
  try {
    var t = localStorage.getItem("${THEME_STORAGE_KEY}");
    if (${JSON.stringify(THEMES)}.indexOf(t) < 0) t = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    d.setAttribute("data-theme", t);
  } catch (e) {}
  d.classList.add("js");
  try {
    var rf = document.referrer, inside = rf && rf.indexOf(location.origin) === 0,
        nv = performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
    if (!inside || (nv && nv.type === "reload")) d.classList.add("intro", "first");
  } catch (e) { d.classList.add("intro", "first"); }
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    d.classList.remove("intro", "first");
    d.classList.add("ready", "loaded", "loader-done");
  }
})(document.documentElement);
`;
