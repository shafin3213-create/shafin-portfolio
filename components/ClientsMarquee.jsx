import { tools } from "./data";

/**
 * Endless marquee of tool wordmarks. The track is duplicated so the
 * CSS loop can translate by exactly -50%.
 */
export default function ClientsMarquee() {
  const items = [...tools, ...tools];

  return (
    <section id="tools" aria-label="Tools I work with" className="section-pad">
      <div className="container">
        <p className="eyebrow" style={{ marginBottom: "2.2rem" }}>
          Tools & platforms I work with
        </p>
      </div>
      <div className="clients">
        <div className="clients__track">
          {items.map((c, i) => (
            <span className="clients__item" key={`${c.name}-${i}`} data-cursor>
              {c.serif ? <em>{c.name}</em> : c.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
