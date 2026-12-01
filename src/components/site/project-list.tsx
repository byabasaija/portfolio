import Image from "next/image";
import { ProgressBarLink } from "@/components/progress-bar";
import type { getPortfolioPosts } from "@/lib/db/v1/portfolio";
import { yearRange } from "@/lib/dates";

type Project = Awaited<ReturnType<typeof getPortfolioPosts>>[number];

/** "Category · 2024–25" */
export const projectMeta = (project: Project) =>
  [project.metadata.category, yearRange(project.metadata)]
    .filter(Boolean)
    .join(" · ");

/**
 * Numbered project cards: the number rises out of a mask, the card wipes open,
 * and on hover it glides right while the arrow passes through its circle.
 */
export default function ProjectList({
  projects,
  onPanel = false,
}: {
  projects: Project[];
  onPanel?: boolean;
}) {
  return (
    <ol className={`rows${onPanel ? " on-panel" : ""}`}>
      {projects.map((project, index) => (
        <li
          key={project.slug}
          className="row-wrap"
          style={{ "--d": `${index * 110}ms` } as React.CSSProperties}
        >
          <span className="row-num" aria-hidden="true">
            <span>{String(index + 1).padStart(2, "0")}</span>
          </span>
          <ProgressBarLink href={`/portfolio/${project.slug}`} className="row">
            <span className="thumb">
              <Image
                src={project.metadata.banner}
                alt=""
                fill
                sizes="160px"
              />
            </span>
            <span className="row-text">
              <span className="row-title">{project.metadata.title}</span>
              <span className="row-sub">{projectMeta(project)}</span>
            </span>
            <span className="row-arrow" aria-hidden="true">
              <span>&rarr;</span>
            </span>
          </ProgressBarLink>
        </li>
      ))}
    </ol>
  );
}
