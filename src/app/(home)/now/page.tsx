import type { Metadata } from "next";
import PageHeader from "@/components/page-header";
import CallToAction from "@/components/site/cta";
import config from "@/config";

const { title } = config;

export const metadata: Metadata = {
  title: `Now | ${title}`,
  description: "What Pascal Byabasaija is focused on at the moment.",
};

/** Update this date whenever you edit the list below. */
const UPDATED = "December 2026";

const now = [
  {
    label: "Open to",
    text: "Remote backend roles in Python and AI.",
  },
  {
    label: "Work",
    text: "Building mobile banking and payment systems at DMARK Mobile, in Python and Django.",
  },
  {
    label: "Learning",
    text: "AI and infrastructure.",
  },
  {
    label: "Open source",
    text: "Contributing to open-source projects in Go and Python.",
  },
];

export default function Now() {
  return (
    <>
      <div className="shell pb-[clamp(72px,9vw,140px)]">
        <PageHeader
          header="Now"
          intro={`What I'm focused on at the moment. Updated ${UPDATED}.`}
        />
        <dl className="stack-list">
          {now.map(({ label, text }) => (
            <div key={label} className="reveal">
              <dt>{label}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
        <p className="page-intro reveal">
          This is a{" "}
          <a
            className="text-link"
            href="https://nownownow.com/about"
            target="_blank"
            rel="noopener noreferrer"
          >
            now page
          </a>
          .
        </p>
      </div>
      <CallToAction />
    </>
  );
}
