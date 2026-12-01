"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Selectors that get `.in` once they scroll into view. */
const REVEAL = ".reveal, .lines";
const ONCE = ".statement-page, .row-wrap, .foot-name, .svc";
/** Elements that turn the cursor into a big "View" disc. */
const VIEWABLE = ".row-wrap, .pin, .wl-item a, .post-row";

const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Delay before the hero sequence starts. Hero components read this too. */
export function introDelay() {
  return document.documentElement.classList.contains("first") && !reducedMotion()
    ? 2400
    : 150;
}

/**
 * Site-wide motion: the first-visit loader, the portrait reveal,
 * scroll reveals and the custom cursor. Page-specific sequences live in
 * their own components (hero-name, work-list, how-steps, tools-drop).
 */
export default function SiteMotion() {
  const pathname = usePathname();

  // Loader + "ready": first hard load waits for the bar; later visits to a
  // page replay the shutters by toggling `ready` off and on.
  useEffect(() => {
    const root = document.documentElement;
    const reduce = reducedMotion();
    if (reduce) {
      root.classList.remove("intro", "first");
      root.classList.add("ready", "loaded", "loader-done");
      return;
    }

    const first = root.classList.contains("first");
    const delay = introDelay();
    const started = performance.now();
    const timers: number[] = [];
    let raf = 0;

    if (!first) {
      root.classList.remove("ready");
      void root.offsetWidth;
    }

    // counter 0 -> 100 in step with the bar (drawn by CSS from data-n)
    const count = document.querySelector<HTMLElement>(".loader .count");
    if (first && count) {
      const tick = () => {
        const t = Math.min(1, (performance.now() - started) / 2100);
        const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        count.dataset.n = String(Math.round(e * 100));
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      tick();
    }

    const go = () => {
      timers.push(
        window.setTimeout(
          () => {
            root.classList.add("loaded");
            timers.push(
              window.setTimeout(
                () => {
                  root.classList.remove("intro", "first");
                  root.classList.add("ready");
                },
                first ? 180 : 0,
              ),
            );
            timers.push(
              window.setTimeout(() => root.classList.add("loader-done"), 800),
            );
          },
          Math.max(0, delay - (performance.now() - started)),
        ),
      );
    };

    const portrait = document.querySelector<HTMLImageElement>(
      ".hero-split .portrait img",
    );
    if (portrait && !portrait.complete) {
      portrait.addEventListener("load", go, { once: true });
      portrait.addEventListener("error", go, { once: true });
    } else go();

    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      portrait?.removeEventListener("load", go);
      portrait?.removeEventListener("error", go);
      // Leaving mid-intro must not strand the page behind the loader.
      root.classList.remove("intro", "first");
      root.classList.add("ready", "loaded", "loader-done");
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
    const soft = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            soft.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.01 },
    );
    const firm = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            firm.unobserve(e.target);
          }
        }),
      { threshold: 0.35 },
    );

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

  // Custom cursor (fine pointers only). Delegated, so it survives navigation.
  useEffect(() => {
    if (
      reducedMotion() ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    )
      return;

    const root = document.documentElement;
    const cur = document.createElement("div");
    cur.className = "cursor hide";
    cur.setAttribute("aria-hidden", "true");
    cur.innerHTML = "<span>View</span>";
    document.body.appendChild(cur);
    root.classList.add("has-cursor");

    let x = 0, y = 0, cx = 0, cy = 0, raf = 0;
    const move = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      cur.classList.remove("hide");
    };
    const over = (e: MouseEvent) => {
      const t = e.target as Element | null;
      cur.classList.toggle("big", !!t?.closest?.(VIEWABLE));
      if (t?.closest?.("input, textarea, select")) cur.classList.add("hide");
    };
    const leave = () => cur.classList.add("hide");
    const loop = () => {
      cx += (x - cx) * 0.22;
      cy += (y - cy) * 0.22;
      cur.style.transform = `translate(${cx}px, ${cy}px)`;
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", move, { passive: true });
    document.addEventListener("mouseover", over);
    document.documentElement.addEventListener("mouseleave", leave);
    loop();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", over);
      document.documentElement.removeEventListener("mouseleave", leave);
      cur.remove();
      root.classList.remove("has-cursor");
    };
  }, []);

  return null;
}
