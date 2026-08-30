import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { principles } from "./data";

const icons = {
  Excellence: (
    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M12 2l2.4 5.3 5.8.7-4.3 4 1.1 5.7L12 14.9l-5 2.8 1.1-5.7-4.3-4 5.8-.7L12 2z" />
    </svg>
  ),
  Partnership: (
    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M9 11.5l2 2 4-4.5" />
      <path d="M12 3l8 4v5c0 4.6-3.4 7.8-8 9-4.6-1.2-8-4.4-8-9V7l8-4z" />
    </svg>
  ),
  Collaboration: (
    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <circle cx="8" cy="7" r="2.6" />
      <circle cx="16" cy="7" r="2.6" />
      <path d="M3.5 18c.4-3 2-4.5 4.5-4.5 2.5 0 4.1 1.5 4.5 4.5M12.5 18c.4-3 2-4.5 4.5-4.5 2.5 0 4.1 1.5 4.5 4.5" />
    </svg>
  ),
};

export default function Principles({ heading = true }) {
  return (
    <section id="principles" className="section-pad">
      <div className="container">
        {heading && (
          <SectionHeading
            index="02"
            title={
              <>
                Our <em>principles</em>
              </>
            }
            sub="Three ideas guide every engagement — from the first call to the final handoff."
          />
        )}
        <div className="principles-grid">
          {principles.map((p, i) => (
            <Reveal key={p.num} delay={i * 0.1}>
              <article className="principle-card" data-cursor>
                <span className="principle-card__num">{p.num}</span>
                <span className="principle-card__icon">{icons[p.title] || null}</span>
                <h3 className="principle-card__title">{p.title}</h3>
                <p className="principle-card__text">{p.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
