"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Selectors that get `.in` once they scroll into view. */
const REVEAL = ".reveal, .lines";
const ONCE = ".statement-page, .row-wrap, .foot-name, .svc";

const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Delay before the hero sequence starts. */
export function introDelay() {
  return 150;
}

/**
 * Site-wide motion: the portrait reveal and gentle scroll reveals.
 * Page-specific sequences live in their own components (hero-name, how-steps).
 */
export default function SiteMotion() {
  const pathname = usePathname();

  // "ready" lifts the portrait shutters; toggled per page so they replay.
  useEffect(() => {
    const root = document.documentElement;
    if (reducedMotion()) {
      root.classList.add("ready");
      return;
    }
    root.classList.remove("ready");
    void root.offsetWidth;
    const t = window.setTimeout(() => root.classList.add("ready"), introDelay());
    return () => {
      clearTimeout(t);
      root.classList.add("ready");
    };
  }, [pathname]);

  // Scroll reveals. A MutationObserver picks up content that streams in later.
  useEffect(() => {
    if (reducedMotion() || !("IntersectionObserver" in window)) {
      const all = () =>
        document
          .querySelectorAll(`${REVEAL}, ${ONCE}`)
          .forEach((e) => e.classList.add("in"));
      all();
      const mo = new MutationObserver(all);
      mo.observe(document.body, { childList: true, subtree: true });
      return () => mo.disconnect();
    }

    const seen = new WeakSet<Element>();
    const observer = (options: IntersectionObserverInit) => {
      const io = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("in");
              io.unobserve(e.target);
            }
          }),
        options,
      );
      return io;
    };
    const soft = observer({ rootMargin: "0px 0px -8% 0px", threshold: 0.01 });
    const firm = observer({ threshold: 0.35 });

    const scan = () => {
      const watch = (sel: string, io: IntersectionObserver) =>
        document.querySelectorAll(sel).forEach((e) => {
          if (seen.has(e) || e.classList.contains("in")) return;
          seen.add(e);
          io.observe(e);
        });
      watch(REVEAL, soft);
      watch(ONCE, firm);
    };
    scan();
    let pending = 0;
    const mo = new MutationObserver(() => {
      cancelAnimationFrame(pending);
      pending = requestAnimationFrame(scan);
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(pending);
      mo.disconnect();
      soft.disconnect();
      firm.disconnect();
    };
  }, []);

  return null;
}
