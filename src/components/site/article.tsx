import type { ReactNode } from "react";
import { ProgressBarLink } from "@/components/progress-bar";
import MarkdownRenderer from "@/components/markdown/markdown-renderer";

import "@/styles/prose.css";

interface ArticleProps {
  back: { href: string; label: string };
  title: string;
  meta: ReactNode;
  content: string;
}

/** Shared layout for a blog post and a project write-up. */
export default function Article({ back, title, meta, content }: ArticleProps) {
  return (
    <article className="shell pb-24 pt-[clamp(28px,4vw,56px)]">
      <ProgressBarLink href={back.href} className="back">
        <span aria-hidden="true">&larr;</span> {back.label}
      </ProgressBarLink>
      <header className="mb-12 mt-[clamp(20px,3vw,40px)] border-b-[1.5px] border-ink pb-8">
        <h1 className="p-title lines">
          <span className="ln">
            <span>{title}</span>
          </span>
        </h1>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 font-mono text-[15px] text-muted">
          {meta}
        </div>
      </header>
      <div className="mx-auto max-w-[760px]">
        <MarkdownRenderer className="prose-body" content={content} />
      </div>
    </article>
  );
}
