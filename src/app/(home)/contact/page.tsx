import type { Metadata } from "next";
import TypedTitle from "@/components/site/typed-title";
import config from "@/config";

const { title, contacts } = config;

export const metadata: Metadata = {
  title: `Contact | ${title}`,
};

export default function Contact() {
  const ways = contacts.filter((c) => c.link);

  return (
    <section className="shell ct">
      <TypedTitle className="ct-title" text="Let’s work together." />
      <p className="ct-lede reveal">
        Open to remote backend roles in Python and AI. Email is quickest.
      </p>
      <ul className="ct-list">
        {ways.map(({ title, content, link }, i) => (
          <li
            key={title}
            className="ct-row reveal"
            style={{ "--d": `${i * 120}ms` } as React.CSSProperties}
          >
            <span className="ct-k">{title}</span>
            <a
              className="ct-v"
              href={link}
              {...(link!.startsWith("http")
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
            >
              {content} <span aria-hidden="true">&#8599;</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
