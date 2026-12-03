import config from "@/config";
import { STAR_THRESHOLD, getStars } from "@/lib/github";

/** Merged pull requests to other people's projects, from config.contributions. */
export default async function Contributions() {
  const { contributions } = config;
  if (!contributions.length) return null;
  const stars = await Promise.all(contributions.map((c) => getStars(c.repo)));

  return (
    <section className="shell section">
      <h2 className="h2 reveal">Contributions</h2>
      <p className="page-intro reveal">
        Merged pull requests to other people&rsquo;s open-source projects.
      </p>
      <ul className="contrib-list">
        {contributions.map((c, i) => {
          const url = `https://github.com/${c.repo}`;
          const count = stars[i];
          return (
            <li key={c.repo} className="reveal">
              <div className="contrib-head">
                <a href={url} target="_blank" rel="noopener noreferrer" className="contrib-name">
                  {c.name}
                </a>
                <span className="row-sub">
                  {c.language}
                  {count !== null && count >= STAR_THRESHOLD
                    ? ` · ★ ${count.toLocaleString("en")} on GitHub`
                    : ""}
                </span>
              </div>
              <p className="contrib-desc">{c.description}</p>
              <ul className="contrib-prs">
                {c.pullRequests.map((pr) => (
                  <li key={pr.number}>
                    <a
                      href={`${url}/pull/${pr.number}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="mono">#{pr.number}</span> {pr.title}{" "}
                      <span aria-hidden="true">&#8599;</span>
                    </a>
                    <p>{pr.summary}</p>
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
