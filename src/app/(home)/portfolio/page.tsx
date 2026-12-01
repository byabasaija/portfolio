import CallToAction from "@/components/site/cta";
import WorkList from "@/components/site/work-list";
import { projectMeta } from "@/components/site/project-list";
import { getPortfolioPosts } from "@/lib/db/v1/portfolio";
import config from "@/config";

const { title } = config;

export const metadata = {
  title: `Work | ${title}`,
  description: "Projects and systems by Pascal Byabasaija.",
};

export default async function Portfolio() {
  const projects = await getPortfolioPosts();

  return (
    <>
      <WorkList
        title="My work"
        items={projects.map((p) => ({
          href: `/portfolio/${p.slug}`,
          title: p.metadata.title,
          meta: projectMeta(p),
          img: p.metadata.banner,
        }))}
      />
      <CallToAction />
    </>
  );
}
