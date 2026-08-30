import Link from "next/link";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { services } from "./data";

function Arrow() {
  return (
    <svg width="20" height="20" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path
        d="M1 11L11 1M11 1H3M11 1V9"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="square"
      />
    </svg>
  );
}

export default function Services({ heading = true }) {
  return (
    <section id="services" className="section-pad">
      <div className="container">
        {heading && (
          <SectionHeading
            index="03"
            title={
              <>
                Services & <em>capabilities</em>
              </>
            }
            sub="Design and engineering, under one roof. Pick what you need — or let me steer the whole thing."
          />
        )}
        <div className="services-list">
          {services.map((s, i) => (
            <Reveal key={s.num} delay={i * 0.06}>
              <Link href="/get-started" className="service-row" data-cursor aria-label={`${s.title} — get started`}>
                <span className="service-row__num">{s.num}</span>
                <span>
                  <span className="service-row__title">{s.title}</span>
                  <span className="service-row__desc">{s.desc}</span>
                </span>
                <span className="service-row__arrow">
                  <Arrow />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
