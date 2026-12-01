"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { ProgressBarLink } from "@/components/progress-bar";
import { useHoverImage } from "@/components/site/hover-stage";
import { prefersReducedMotion, useTyped } from "@/components/site/hooks";

export interface WorkItem {
  href: string;
  title: string;
  meta: string;
  img: string;
}

/** Each letter in a mask; on hover it rolls up to a copy of itself. */
function RollingName({ text }: { text: string }) {
  let k = 0;
  const words = text.split(" ");
  return (
    <span className="wl-name" aria-hidden="true">
      {words.map((word, wi) => (
        <Fragment key={wi}>
          {wi > 0 && " "}
          <span className="w">
            {Array.from(word).map((c) => {
              const i = k++;
              return (
                <span key={i} className="ch" style={{ "--k": i } as React.CSSProperties}>
                  <span data-c={c}>{c}</span>
                </span>
              );
            })}
          </span>
        </Fragment>
      ))}
    </span>
  );
}

/** Work page: title typed live, project names roll in, an image trails the cursor. */
export default function WorkList({ title, items }: { title: string; items: WorkItem[] }) {
  const stage = useRef<HTMLDivElement>(null);
  useHoverImage(stage, 70);
  const { shown, armed, typing } = useTyped(title, 0, [75, 60]);
  const [phase, setPhase] = useState("");

  useEffect(() => {
    if (prefersReducedMotion()) {
      setPhase(" in ready");
      return;
    }
    const typedFor = title.length * 105 * 0.6;
    const a = window.setTimeout(() => setPhase(" in"), 120 + typedFor);
    const b = window.setTimeout(() => setPhase(" in ready"), 1400 + typedFor);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, [title]);

  return (
    <section className={`wl${phase}`}>
      <div className="wl-stage" ref={stage}>
        <h1 className={`wl-title${armed ? " armed" : ""}`} aria-label={title}>
          <span className="wt" aria-hidden="true">
            {shown}
          </span>
          <span className={`caret${typing ? " typing" : ""}`} aria-hidden="true" />
        </h1>
        <ul className="wl-list">
          {items.map((item, i) => (
            <li
              key={item.href}
              className="wl-item"
              style={{ "--d": `${i * 90}ms` } as React.CSSProperties}
            >
              <ProgressBarLink href={item.href} data-img={item.img} aria-label={item.title}>
                <RollingName text={item.title} />
                <span className="wl-meta">{item.meta}</span>
              </ProgressBarLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
