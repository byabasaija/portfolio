import type { Metadata } from "next";
import Image from "next/image";
import CallToAction from "@/components/site/cta";
import HowSteps from "@/components/site/how-steps";
import { ProgressBarLink } from "@/components/progress-bar";
import config from "@/config";
import { getPortfolioPosts } from "@/lib/db/v1/portfolio";

const { title } = config;

export const metadata: Metadata = {
  title: `About | ${title}`,
};

const services = [
  {
    title: "Backend APIs",
    text: "Python services in Django and FastAPI that hold up under load.",
  },
  {
    title: "Payments",
    text: "Mobile money, bulk payouts and reconciliation.",
  },
  {
    title: "Integrations",
    text: "Webhooks, idempotency and retries across third-party APIs.",
  },
  {
    title: "AI systems",
    text: "RAG and LLM streaming, in my open-source work.",
  },
];

const steps = [
  {
    title: "Learn",
    text: "Read the system and how it fails before writing code.",
  },
  {
    title: "Design",
    text: "A short written design, reviewed before building.",
  },
  {
    title: "Ship",
    text: "Small, tested releases, monitored in production.",
  },
];

// From the CV's skills.
const stack = [
  { group: "Languages", items: "Python, Go, TypeScript" },
  { group: "Frameworks", items: "Django, FastAPI, Flask, Celery" },
  { group: "Data", items: "PostgreSQL, Redis, Typesense" },
  { group: "Infrastructure", items: "Docker, GitHub Actions, Linux, Nginx, Traefik, AWS" },
  { group: "AI", items: "Ollama, ChromaDB, RAG pipelines, LLM streaming" },
];

export default async function About() {
  const projects = await getPortfolioPosts();
  const half = Math.ceil(projects.length / 2);
  // Each column is doubled so the scroll loop has no seam.
  const columns = [projects.slice(0, half), projects.slice(half)].map((col) => [
    ...col,
    ...col,
  ]);

  return (
    <>
      <section className="about-top">
        <div className="about-text">
          <h1 className="mono soft reveal" style={{ margin: "0 0 28px", fontWeight: 400 }}>
            About me
          </h1>
          <p className="bio reveal">
            I&rsquo;m Pascal, a backend engineer in Kampala.
          </p>
          <p className="bio reveal">
            5+ years in Python across healthcare, marketplaces and fintech.
            Today I build mobile banking for 30+ SACCOs and 75k+ transactions
            a month, and AI systems in my open-source work.
          </p>
          <div className="actions reveal">
            <ProgressBarLink href="/portfolio" className="btn">
              My work
            </ProgressBarLink>
            <ProgressBarLink href="/contact" className="btn ghost">
              Contact me
            </ProgressBarLink>
          </div>
          <ProgressBarLink href="/now" className="text-link mono reveal mt-7 self-start">
            What I&rsquo;m doing now &rarr;
          </ProgressBarLink>
        </div>
        <div className="pins" aria-label="Projects">
          {columns.map((col, c) => (
            <div key={c} className={`pin-col ${c === 0 ? "up" : "down"}`}>
              <div className="pin-track">
                {col.map((p, i) => (
                  <ProgressBarLink
                    key={`${p.slug}-${i}`}
                    href={`/portfolio/${p.slug}`}
                    className="pin"
                    tabIndex={i >= col.length / 2 ? -1 : undefined}
                    aria-hidden={i >= col.length / 2 ? true : undefined}
                  >
                    <Image
                      src={p.metadata.banner}
                      alt={p.metadata.title}
                      width={1200}
                      height={630}
                      sizes="(max-width: 1000px) 50vw, 25vw"
                    />
                    <span>{p.metadata.title}</span>
                  </ProgressBarLink>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="shell section">
        <h2 className="h2 reveal">What I do</h2>
        <ul className="svc-list">
          {services.map((s, i) => (
            <li key={s.title} className="svc reveal">
              <span className="svc-num" aria-hidden="true">
                <span>{String(i + 1).padStart(2, "0")}</span>
              </span>
              <div>
                <h3 className="svc-title">{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <HowSteps heading="How I work" steps={steps} />

      <section className="shell section">
        <h2 className="h2 reveal">Stack</h2>
        <dl className="stack-list">
          {stack.map(({ group, items }) => (
            <div key={group} className="reveal">
              <dt>{group}</dt>
              <dd>{items}</dd>
            </div>
          ))}
        </dl>
      </section>

      <CallToAction />
    </>
  );
}
