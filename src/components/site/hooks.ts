"use client";

import { type RefObject, useEffect, useState } from "react";

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** True once the element has been on screen (never resets). */
export function useSeenOnce(ref: RefObject<Element | null>, threshold = 0.35) {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, threshold]);
  return seen;
}

/**
 * Types `text` out character by character. Starts with the full text (so the
 * server render and no-JS visitors see it), then clears and types on mount.
 */
export function useTyped(text: string, startDelay = 0, speed = [60, 50]) {
  const [shown, setShown] = useState(text);
  const [armed, setArmed] = useState(false);
  const [typing, setTyping] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setArmed(true);
      setDone(true);
      return;
    }
    let n = 0;
    let timer = 0;
    setShown("");
    setArmed(true);
    setTyping(true);
    const add = () => {
      n += 1;
      setShown(text.slice(0, n));
      if (n < text.length) {
        timer = window.setTimeout(add, speed[0] + Math.random() * speed[1]);
      } else {
        setTyping(false);
        setDone(true);
      }
    };
    timer = window.setTimeout(add, startDelay);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, startDelay]);

  return { shown, armed, typing, done };
}
