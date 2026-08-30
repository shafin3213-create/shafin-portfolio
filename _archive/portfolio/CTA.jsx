import Link from "next/link";
import Reveal from "./Reveal";
import { site } from "./data";

function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path
        d="M1 11L11 1M11 1H3M11 1V9"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
    </svg>
  );
}

export default function CTA() {
  return (
    <section className="cta section-pad">
      <div className="cta__glow" aria-hidden="true" />
      <div className="container">
        <Reveal>
          <p className="eyebrow cta__label" style={{ justifyContent: "center" }}>
            Have a project in mind?
          </p>
          <h2 className="cta__title">
            Ready to take your brand <em>further?</em>
          </h2>
          <div className="cta__actions">
            <Link href="/get-started" className="btn btn--gold">
              Get started
              <span className="arr">
                <Arrow />
              </span>
            </Link>
            <Link href={`mailto:${site.email}`} className="btn">
              {site.email}
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
