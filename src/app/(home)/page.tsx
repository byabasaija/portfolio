import Image from "next/image";
import CallToAction from "@/components/site/cta";
import HeroName from "@/components/site/hero-name";
import HoverStage from "@/components/site/hover-stage";
import PostList from "@/components/site/post-list";
import ProjectList from "@/components/site/project-list";
import { ProgressBarLink } from "@/components/progress-bar";
import config from "@/config";
import { getBlogPosts } from "@/lib/db/v1/post";
import { getPortfolioPosts } from "@/lib/db/v1/portfolio";

const { about, avatar, author, heroImage, role } = config;

export default async function Home() {
  const [allProjects, posts] = await Promise.all([
    getPortfolioPosts(),
    getBlogPosts(),
  ]);
  const projects = allProjects.slice(0, 6);
  const portrait = heroImage ?? { src: avatar, alt: `Portrait of ${author}` };
  const img = (slug: string) =>
    projects.find((p) => p.slug === slug)?.metadata.banner;

  // Lines with a matching project show it when hovered.
  const statement = [
    { word: "Payments,", img: undefined },
    { word: "Integrations,", img: img("chatapi") },
    { word: "Python,", img: img("maize-prices") },
    { word: "AI.", img: img("lexai") },
  ];

  return (
    <>
      {/* 1. Portrait + name; on phones the project list sits over the photo */}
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
          <nav className="cover-lines" aria-label="Projects">
            <span>Projects</span>
            {projects.map((p, i) => (
              <ProgressBarLink key={p.slug} href={`/portfolio/${p.slug}`}>
                {String(i + 1).padStart(2, "0")} {p.metadata.title}
              </ProgressBarLink>
            ))}
          </nav>
        </div>
        <HeroName
          lines={[about.firstName, about.lastName]}
          role={role}
          code="EST. 2020"
        />
      </section>

      {/* 2. What I do, in four words that fly in from alternating sides */}
      <HoverStage className="statement-page">
        <div>
          <h2
            className="statement drift"
            aria-label="Payments, integrations, Python, AI."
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
              Five years of Python backend, most recently in fintech and
              payments. In my open-source work, I&rsquo;m building AI into
              backend systems.
            </p>
            <ProgressBarLink href="/portfolio" className="btn reveal">
              All work
            </ProgressBarLink>
          </div>
          <ProjectList projects={projects} onPanel />
        </div>
      </section>

      {/* 4. Writing: the clearest evidence of how I think about systems */}
      <section className="shell section">
        <div className="mb-[clamp(28px,3vw,48px)] flex flex-wrap items-end justify-between gap-6">
          <h2 className="featured-title lines" aria-label="Writing">
            <span className="ln" aria-hidden="true">
              <span>Writing</span>
            </span>
          </h2>
          <ProgressBarLink href="/post" className="btn ghost reveal">
            All posts
          </ProgressBarLink>
        </div>
        <PostList posts={posts.slice(0, 3)} />
      </section>

      <CallToAction />
    </>
  );
}
