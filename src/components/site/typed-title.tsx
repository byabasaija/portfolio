"use client";

import { useTyped } from "@/components/site/hooks";

/** A page title typed live with a caret, as on the contact page. */
export default function TypedTitle({
  text,
  className,
}: {
  text: string;
  className: string;
}) {
  const { shown, armed, typing } = useTyped(text, 0, [60, 50]);
  return (
    <h1 className={`${className}${armed ? " armed" : ""}`} aria-label={text}>
      <span className="wt" aria-hidden="true">
        {shown}
      </span>
      <span className={`caret${typing ? " typing" : ""}`} aria-hidden="true" />
    </h1>
  );
}
