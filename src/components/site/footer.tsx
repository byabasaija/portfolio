import Link from "next/link";
import config from "@/config";
import { EMAIL } from "@/lib/constants";
import { getPortfolioPosts } from "@/lib/db/v1/portfolio";

const { author, navigationLinks, socialLinks } = config;

function Column({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h4 className="mono">{title}</h4>
      <ul>
        {links.map((link) => (
          <li key={link.href}>
            {link.href.startsWith("http") ? (
              <a href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label}
              </a>
            ) : (
              <Link href={link.href}>{link.label}</Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function Footer() {
  const projects = await getPortfolioPosts();
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="foot-grid">
          <div>
            <p className="foot-line">
              Backend engineer in Kampala.
            </p>
            <a className="foot-mail" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
          </div>
          <Column
            title="Pages"
            links={[
              ...navigationLinks.map((l) => ({ label: l.label, href: l.path })),
              { label: "Now", href: "/now" },
            ]}
          />
          <Column
            title="Projects"
            links={projects.map((p) => ({
              label: p.metadata.title,
              href: `/portfolio/${p.slug}`,
            }))}
          />
          <Column
            title="Elsewhere"
            links={[
              { label: "Email", href: `mailto:${EMAIL}` },
              ...socialLinks.map((s) => ({ label: s.name, href: s.url })),
            ]}
          />
        </div>
        <div className="foot-base mono">
          <span>
            &copy; {year} {author}
          </span>
          <a href="#top">Back to top &uarr;</a>
        </div>
      </div>
      <div
        className="foot-name"
        aria-hidden="true"
        style={{ "--len": author.length } as React.CSSProperties}
      >
        {author}
      </div>
    </footer>
  );
}
