"use client";

import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion, useSeenOnce } from "@/components/site/hooks";

const TONES = ["dark", "light", "grey"] as const;
const TILTS = [-6, 4, -3, 7, -8, 5, -4, 6];

/**
 * "I work in ___": each tool name is typed live while its box, which dropped
 * onto the floor when the section came into view, hops.
 */
export default function ToolsDrop({ tools }: { tools: string[] }) {
  const ref = useRef<HTMLElement>(null);
  const seen = useSeenOnce(ref);
  const [done, setDone] = useState(false);
  const [word, setWord] = useState(tools[0]);
  const [typing, setTyping] = useState(false);
  const [hop, setHop] = useState(-1);

  useEffect(() => {
    if (!seen) return;
    const t = window.setTimeout(() => setDone(true), 2200);
    return () => clearTimeout(t);
  }, [seen]);

  // type, hold, erase, next
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let timer = 0;
    let ni = 0;
    const type = () => {
      const name = tools[ni];
      let c = 0;
      setTyping(true);
      const add = () => {
        c += 1;
        setWord(name.slice(0, c));
        if (c < name.length) {
          timer = window.setTimeout(add, 55 + Math.random() * 45);
          return;
        }
        setTyping(false);
        setHop(ni);
        timer = window.setTimeout(() => {
          setHop(-1);
          timer = window.setTimeout(erase, 580);
        }, 820);
      };
      add();
    };
    const erase = () => {
      setTyping(true);
      let left = tools[ni].length;
      const del = () => {
        left -= 1;
        setWord(tools[ni].slice(0, left));
        if (left > 0) {
          timer = window.setTimeout(del, 28);
          return;
        }
        ni = (ni + 1) % tools.length;
        timer = window.setTimeout(type, 260);
      };
      del();
    };
    setWord("");
    timer = window.setTimeout(type, 400);
    return () => clearTimeout(timer);
  }, [tools]);

  return (
    <section
      ref={ref}
      className={`shell section tools${seen ? " in" : ""}${done ? " done" : ""}`}
    >
      <span className="mono soft reveal">Tools</span>
      <h2 className="tools-live reveal" aria-label={`I work in ${tools.join(", ")}`}>
        <span aria-hidden="true">
          I work in <span className="tw">{word}</span>
          <span className={`caret${typing ? " typing" : ""}`} />
        </span>
      </h2>
      <div className="tool-floor" aria-hidden="true">
        {tools.map((tool, i) => (
          <span
            key={tool}
            className={`tool ${TONES[i % TONES.length]}${done && hop === i ? " hop" : ""}`}
            style={
              {
                "--r": `${TILTS[i % TILTS.length]}deg`,
                "--d": `${i * 160}ms`,
                "--w": `${3.2 + i * 0.7}s`,
              } as React.CSSProperties
            }
          >
            {tool}
          </span>
        ))}
      </div>
    </section>
  );
}
