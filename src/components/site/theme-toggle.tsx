"use client";

import { Fragment, useEffect, useState } from "react";
import { THEMES, THEME_STORAGE_KEY, type Theme } from "@/lib/theme";

const LABELS: Record<Theme, string> = {
  light: "Light",
  dark: "Dark",
  oxblood: "Oxblood",
};

/** Light / Dark / Oxblood. On phones only the current one shows; tapping it moves to the next. */
export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const current = document.documentElement.dataset.theme as Theme;
    if (THEMES.includes(current)) setTheme(current);
  }, []);

  const apply = (picked: Theme) => {
    const next =
      picked === theme
        ? THEMES[(THEMES.indexOf(theme) + 1) % THEMES.length]
        : picked;
    const root = document.documentElement;
    root.classList.add("theme-anim");
    root.dataset.theme = next;
    setTheme(next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Storage can be unavailable (private mode); the theme still applies.
    }
    window.setTimeout(() => root.classList.remove("theme-anim"), 500);
  };

  return (
    <div className="theme-toggle" role="group" aria-label="Colour theme">
      {THEMES.map((t, i) => (
        <Fragment key={t}>
          {i > 0 && <span className="tt-sep">/</span>}
          <button
            type="button"
            aria-pressed={t === theme}
            onClick={() => apply(t)}
          >
            {LABELS[t]}
          </button>
        </Fragment>
      ))}
    </div>
  );
}
