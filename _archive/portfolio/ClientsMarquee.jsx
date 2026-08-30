import { clients } from "./data";

/**
 * Endless marquee of client wordmarks. The track is duplicated so the
 * CSS loop can translate by exactly -50%.
 */
export default function ClientsMarquee() {
  const items = [...clients, ...clients];

  return (
    <section id="clients" aria-label="Selected clients" className="section-pad">
      <div className="container">
        <p className="eyebrow" style={{ marginBottom: "2.2rem" }}>
          Trusted by teams at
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
