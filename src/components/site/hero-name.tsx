"use client";

import { useEffect, useState } from "react";
import { introDelay } from "@/components/site/motion";
import { prefersReducedMotion } from "@/components/site/hooks";

/** Bars of the decorative barcode next to the role on phones. */
const BARS: [number, number][] = [
  [0, 2], [3, 1], [7, 1], [10, 1], [12, 2], [17, 1], [19, 2], [22, 3], [26, 2],
  [29, 1], [32, 1], [36, 2], [39, 1], [42, 1], [44, 3], [48, 2], [52, 1],
];

/**
 * The name typed live with a caret (as the portrait shutters lift),
 * then the role fades up.
 */
export default function HeroName({
  lines,
  role,
  code,
}: {
  lines: string[];
  role: string;
  /** Small text printed under the barcode. */
  code: string;
}) {
  const [typed, setTyped] = useState<string[]>(lines);
  const [armed, setArmed] = useState(false);
  const [caretLine, setCaretLine] = useState(-1);
  const [typing, setTyping] = useState(false);
  const [roleIn, setRoleIn] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setArmed(true);
      setRoleIn(true);
      return;
    }
    setTyped(lines.map(() => ""));
    setArmed(true);
    setTyping(true);

    let li = 0;
    let ci = 0;
    let timer = 0;
    const step = () => {
      if (li >= lines.length) {
        setTyping(false);
        setRoleIn(true);
        return;
      }
      setCaretLine(li);
      if (ci < lines[li].length) {
        const line = li;
        const upto = ci + 1;
        setTyped((t) => t.map((s, k) => (k === line ? lines[line].slice(0, upto) : s)));
        ci += 1;
        timer = window.setTimeout(step, 70 + Math.random() * 60); // human-ish rhythm
      } else {
        li += 1;
        ci = 0;
        timer = window.setTimeout(step, li < lines.length ? 260 : 120);
      }
    };
    timer = window.setTimeout(step, introDelay() + 700); // as the shutters lift
    return () => clearTimeout(timer);
  }, [lines]);

  return (
    <div
      className="name"
      style={
        { "--len": Math.max(8, ...lines.map((l) => l.length)) } as React.CSSProperties
      }
    >
      <h1
        className={`display type-name${armed ? " armed" : ""}`}
        aria-label={lines.join(" ")}
      >
        {lines.map((line, i) => (
          <span key={line} className="tl" aria-hidden="true">
            {typed[i]}
            {caretLine === i && (
              <span className={`caret${typing ? " typing" : ""}`} />
            )}
          </span>
        ))}
      </h1>
      <div className="role-row">
        <p className={`role${roleIn ? " in" : ""}`}>{role}</p>
        <svg className="barcode" viewBox="0 0 54 30" aria-hidden="true">
          {BARS.map(([x, w]) => (
            <rect key={x} x={x} y={0} width={w} height={24} />
          ))}
          <text x="0" y="30" fontSize="5" fontFamily="Chivo Mono, monospace">
            {code}
          </text>
        </svg>
      </div>
    </div>
  );
}
