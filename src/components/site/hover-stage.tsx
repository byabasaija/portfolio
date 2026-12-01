"use client";

import { type ReactNode, type RefObject, useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/components/site/hooks";

/**
 * Inside `stageRef`, hovering any element with `data-img` shows that image in
 * a card that trails the cursor. Built imperatively so React never re-renders
 * the stage (other code adds classes such as `.in` to it).
 */
export function useHoverImage(stageRef: RefObject<HTMLElement | null>, offset = 60) {
  useEffect(() => {
    const stage = stageRef.current;
    if (
      !stage ||
      prefersReducedMotion() ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    )
      return;

    const card = document.createElement("div");
    card.className = "hover-img";
    card.setAttribute("aria-hidden", "true");
    const img = document.createElement("img");
    img.alt = "";
    card.appendChild(img);
    stage.appendChild(card);

    const triggers = Array.from(stage.querySelectorAll<HTMLElement>("[data-img]"));
    const cleanups = triggers.map((el) => {
      const pre = new Image();
      pre.src = el.dataset.img!;
      const enter = () => {
        img.src = el.dataset.img!;
        card.classList.add("on");
      };
      const leave = () => card.classList.remove("on");
      el.addEventListener("mouseenter", enter);
      el.addEventListener("mouseleave", leave);
      return () => {
        el.removeEventListener("mouseenter", enter);
        el.removeEventListener("mouseleave", leave);
      };
    });

    let hx = 0, hy = 0, tx = 0, ty = 0, raf = 0;
    const move = (e: MouseEvent) => {
      const b = stage.getBoundingClientRect();
      tx = e.clientX - b.left + offset;
      ty = e.clientY - b.top;
    };
    const follow = () => {
      hx += (tx - hx) * 0.12;
      hy += (ty - hy) * 0.12;
      card.style.left = `${hx}px`;
      card.style.top = `${hy}px`;
      raf = requestAnimationFrame(follow);
    };
    window.addEventListener("mousemove", move, { passive: true });
    follow();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", move);
      cleanups.forEach((c) => c());
      card.remove();
    };
  }, [stageRef, offset]);
}

/** A <section> whose `data-img` descendants show a trailing image on hover. */
export default function HoverStage({
  className,
  children,
}: {
  className: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  useHoverImage(ref);
  return (
    <section ref={ref} className={className}>
      {children}
    </section>
  );
}
