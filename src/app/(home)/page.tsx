import Image from "next/image";
import CallToAction from "@/components/site/cta";
import HeroName from "@/components/site/hero-name";
import HoverStage from "@/components/site/hover-stage";
import ProjectList from "@/components/site/project-list";
import { ProgressBarLink } from "@/components/progress-bar";
import config from "@/config";
import { getPortfolioPosts } from "@/lib/db/v1/portfolio";

const { about, avatar, author, heroImage } = config;

export default async function Home() {
  const projects = (await getPortfolioPosts()).slice(0, 6);
  const year = new Date().getFullYear();
  const portrait = heroImage ?? { src: avatar, alt: `Portrait of ${author}` };
  const img = (slug: string) =>
    projects.find((p) => p.slug === slug)?.metadata.banner ??
    projects[0]?.metadata.banner;

  // Each line of the statement shows a matching project when hovered.
  const statement = [
    { word: "Backend,", img: img("chatapi") },
    { word: "AI,", img: img("lexai") },
    { word: "Data,", img: img("maize-prices") },
    { word: "Tooling.", img: img("indoc") },
  ];

  return (
    <>
      {/* 1. Portrait + name, like a magazine cover on phones */}
      <section className="hero-split">
        <div className="portrait">
          <Image
            src={portrait.src}
            alt={portrait.alt}
            fill
            priority
            sizes="(max-width: 760px) 100vw, 43vw"
          />
          <div className="shutter" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
        </div>
        <div className="cover">
          <p className="issue">
            Portfolio
            <br />
            Issue N&ordm; 01 / {year}
          </p>
          <nav className="cover-lines" aria-label="In this issue">
            <span>Inside</span>
            {projects.map((p, i) => (
              <ProgressBarLink key={p.slug} href={`/portfolio/${p.slug}`}>
                {String(i + 1).padStart(2, "0")} {p.metadata.title}
              </ProgressBarLink>
            ))}
          </nav>
        </div>
        <HeroName
          lines={[about.firstName, about.lastName]}
          role="Backend engineer"
          code={`${year} 0101 001`}
        />
      </section>

      {/* 2. What I do, in four words that fly in from alternating sides */}
      <HoverStage className="statement-page">
        <div>
          <h2
            className="statement drift"
            aria-label="Backend, AI, data, tooling."
          >
            {statement.map(({ word, img }) => (
              <span key={word} aria-hidden="true">
                <span className="dw" data-img={img}>
                  {word}
                </span>
              </span>
            ))}
          </h2>
          <div className="actions">
            <ProgressBarLink href="/about" className="btn">
              About me
            </ProgressBarLink>
            <ProgressBarLink href="/portfolio" className="btn">
              My work
            </ProgressBarLink>
          </div>
        </div>
      </HoverStage>

      {/* 3. Featured work */}
      <section className="featured" id="work">
        <div className="shell featured-grid">
          <div className="featured-intro">
            <h2 className="featured-title lines" aria-label="Featured work">
              <span className="ln" aria-hidden="true">
                <span>Featured</span>
              </span>
              <span className="ln" aria-hidden="true">
                <span>work</span>
              </span>
            </h2>
            <p className="lede reveal">
              Open-source tools I&rsquo;ve built and shipped.
            </p>
            <ProgressBarLink href="/portfolio" className="btn reveal">
              All work
            </ProgressBarLink>
          </div>
          <ProjectList projects={projects} onPanel />
        </div>
      </section>

      <CallToAction />
    </>
  );
}
