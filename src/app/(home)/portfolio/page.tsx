import CallToAction from "@/components/site/cta";
import Contributions from "@/components/site/contributions";
import PageHeader from "@/components/page-header";
import ProjectList from "@/components/site/project-list";
import { getPortfolioPosts } from "@/lib/db/v1/portfolio";
import config from "@/config";

const { title } = config;

export const metadata = {
  title: `Work | ${title}`,
  description:
    "Open-source projects by Pascal Byabasaija: backend, developer tooling and AI.",
};

export default async function Portfolio() {
  const projects = await getPortfolioPosts();

  return (
    <>
      <div className="shell">
        <PageHeader
          header="Work"
          intro="Open-source projects, each with a write-up of how it works."
        />
        <ProjectList projects={projects} />
      </div>
      <Contributions />
      <CallToAction />
    </>
  );
}
