import React, { JSX } from "react";
import slugify from "@/lib/slugify";
import { IoLink } from "react-icons/io5";

interface HeaderProps {
  level: 1 | 2 | 3 | 4 | 5 | 6;
  children: React.ReactNode;
}

function AnchorHeader({ level, children, ...props }: HeaderProps) {
  let Tag = `h${level}` as keyof JSX.IntrinsicElements;
  let id = slugify(children?.toString() ?? "", { lower: true });

  return (
    <Tag id={id} className="group relative" {...props}>
      <a
        href={`#${id}`}
        aria-label="Link to this section"
        className="absolute -left-7 top-1 hidden text-muted opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100 md:inline-block"
      >
        <IoLink />
      </a>
      {children}
    </Tag>
  );
}

export default AnchorHeader;
