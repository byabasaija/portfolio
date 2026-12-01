import { ProgressBarLink } from "@/components/progress-bar";
import { EMAIL } from "@/lib/constants";

/** Dark closing section that runs into the footer, like a back cover. */
export default function CallToAction({
  heading = "Have something to build?",
}: {
  heading?: string;
}) {
  return (
    <section className="cta">
      <div className="shell">
        <h2 className="statement reveal">{heading}</h2>
        <div className="actions reveal">
          <ProgressBarLink href="/contact" className="btn">
            Start a project
          </ProgressBarLink>
          <a href={`mailto:${EMAIL}`} className="btn ghost">
            Email me
          </a>
        </div>
        <a
          href="/cv"
          target="_blank"
          rel="noopener noreferrer"
          className="cta-note reveal"
        >
          <span className="mono">More about me</span>
          <span className="cta-note-go">
            Read my CV <span aria-hidden="true">&rarr;</span>
          </span>
        </a>
      </div>
    </section>
  );
}
