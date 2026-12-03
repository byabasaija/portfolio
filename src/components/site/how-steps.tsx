"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { prefersReducedMotion, useSeenOnce } from "@/components/site/hooks";

export interface Step {
  title: string;
  text: string;
}

/**
 * Dark step cards joined by arrows. They play in one after another, then a
 * spotlight travels from card to card on a loop.
 */
export default function HowSteps({ heading, steps }: { heading: string; steps: Step[] }) {
  const ref = useRef<HTMLElement>(null);
  const seen = useSeenOnce(ref);
  const [done, setDone] = useState(false);
  const [active, setActive] = useState(-1);

  useEffect(() => {
    if (!seen) return;
    const t = window.setTimeout(() => setDone(true), 2700);
    return () => clearTimeout(t);
  }, [seen]);

  useEffect(() => {
    if (!done || prefersReducedMotion()) return;
    const id = window.setInterval(
      () => setActive((a) => (a + 1) % steps.length),
      1700,
    );
    return () => clearInterval(id);
  }, [done, steps.length]);

  return (
    <section
      ref={ref}
      className={`shell section how${seen ? " in" : ""}${done ? " done" : ""}`}
    >
      <h2 className="h2 reveal" style={{ marginBottom: "clamp(28px,3vw,48px)" }}>
        {heading}
      </h2>
      <div className="step-flow">
        {steps.map((step, i) => (
          <Fragment key={step.title}>
            {i > 0 && (
              <div
                className={`step-arrow${active === i - 1 ? " active" : ""}`}
                aria-hidden="true"
              >
                <span className="line" />
                <span className="head">
                  <svg viewBox="0 0 10 14" width="10" height="14">
                    <path
                      d="M1.5 1.5 8.5 7l-7 5.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </div>
            )}
            <div className={`step-card${active === i ? " active" : ""}`}>
              <span className="mono">{String(i + 1).padStart(2, "0")}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          </Fragment>
        ))}
      </div>
    </section>
  );
}
