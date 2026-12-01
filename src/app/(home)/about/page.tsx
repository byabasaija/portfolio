import type { Metadata } from "next";
import Image from "next/image";
import CallToAction from "@/components/site/cta";
import HowSteps from "@/components/site/how-steps";
import ToolsDrop from "@/components/site/tools-drop";
import { ProgressBarLink } from "@/components/progress-bar";
import config from "@/config";
import { getPortfolioPosts } from "@/lib/db/v1/portfolio";

const { title } = config;

export const metadata: Metadata = {
  title: `About | ${title}`,
};

const services = [
  {
    title: "LLM applications",
    text: "Chat, bots and streaming wired into real products.",
  },
  {
    title: "RAG & retrieval",
    text: "Answers grounded in your documents, with sources.",
  },
  {
    title: "ML models",
    text: "From raw data to a deployed API, evaluated honestly.",
  },
  {
    title: "AI infrastructure",
    text: "The backend that keeps AI features fast and reliable.",
  },
];

const steps = [
  {
    title: "Talk",
    text: "What you're building and what's breaking.",
  },
  {
    title: "Plan",
    text: "A short written design, agreed before any code.",
  },
  {
    title: "Build",
    text: "Small, tested releases you can see working.",
  },
];

const tools = ["Python", "Ollama", "ChromaDB", "scikit-learn", "FastAPI", "Go"];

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
            I&rsquo;m Pascal, an AI engineer in Kampala.
          </p>
          <p className="bio reveal">
            Before AI, I spent 5 years building payments and lending
            systems: mobile banking for 30+ SACCOs, 75k+ transactions a month.
            Now I bring that reliability to LLM products.
          </p>
          <div className="actions reveal">
            <ProgressBarLink href="/portfolio" className="btn">
              My work
            </ProgressBarLink>
            <ProgressBarLink href="/contact" className="btn ghost">
              Contact me
            </ProgressBarLink>
          </div>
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

      <HowSteps heading="How we work together" steps={steps} />

      <ToolsDrop tools={tools} />

      <CallToAction heading="Let’s build something." />
    </>
  );
}
