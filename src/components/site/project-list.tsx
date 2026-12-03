import Image from "next/image";
import { ProgressBarLink } from "@/components/progress-bar";
import type { getPortfolioPosts } from "@/lib/db/v1/portfolio";
import { yearRange } from "@/lib/dates";
import { STAR_THRESHOLD, getStars } from "@/lib/github";

type Project = Awaited<ReturnType<typeof getPortfolioPosts>>[number];

/** "Category · 2024–25" */
export const projectMeta = (project: Project) =>
  [project.metadata.category, yearRange(project.metadata)]
    .filter(Boolean)
    .join(" · ");

/**
 * Numbered project cards: the number rises out of a mask, the card wipes open,
 * and on hover it glides right while the arrow passes through its circle.
 * The whole card opens the write-up; a separate link goes to the code, with
 * the star count once a repo has at least STAR_THRESHOLD stars.
 */
export default async function ProjectList({
  projects,
  onPanel = false,
}: {
  projects: Project[];
  onPanel?: boolean;
}) {
  const stars = await Promise.all(
    projects.map((p) => (p.metadata.repo ? getStars(p.metadata.repo) : null)),
  );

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
          <div className="row">
            <span className="thumb">
              <Image
                src={project.metadata.banner}
                alt=""
                fill
                sizes="160px"
              />
            </span>
            <span className="row-text">
              <ProgressBarLink
                href={`/portfolio/${project.slug}`}
                className="row-title row-link"
              >
                {project.metadata.title}
              </ProgressBarLink>
              <span className="row-sub">
                {projectMeta(project)}
                {project.metadata.repo && (
                  <>
                    {" · "}
                    <a
                      className="row-gh"
                      href={`https://github.com/${project.metadata.repo}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {(stars[index] ?? 0) >= STAR_THRESHOLD
                        ? `★ ${stars[index]!.toLocaleString("en")} on GitHub`
                        : "GitHub"}{" "}
                      <span aria-hidden="true">&#8599;</span>
                    </a>
                  </>
                )}
              </span>
            </span>
            <span className="row-arrow" aria-hidden="true">
              <span>&rarr;</span>
            </span>
          </div>
        </li>
      ))}
    </ol>
  );
}
