import MarkdownRenderer from "@/components/markdown/markdown-renderer";

import "@/styles/prose.css";

export interface TimelineItemProps {
  company: string;
  location: string;
  role: string;
  duration: string;
  tasksMarkdown: string;
}

function TimelineItem({
  company,
  location,
  role,
  duration,
  tasksMarkdown,
}: TimelineItemProps) {
  return (
    <li className="grid gap-4 lg:grid-cols-[1fr_2fr] lg:gap-16">
      <div className="font-mono text-sm leading-6 text-muted">
        <p className="text-ink">{duration}</p>
        <p>{location}</p>
      </div>
      <div className="min-w-0">
        <h3 className="text-xl font-bold leading-snug">{role}</h3>
        <p className="text-lg text-accent">{company}</p>
        {tasksMarkdown.trim() && (
          <MarkdownRenderer
            className="prose-body mt-3 max-w-[68ch]"
            content={tasksMarkdown}
          />
        )}
      </div>
    </li>
  );
}

export default TimelineItem;
