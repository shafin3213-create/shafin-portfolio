import Reveal from "./Reveal";

/** Centered section heading: eyebrow pill + h2 + optional subtitle. */
export default function SectionHeading({ eyebrow, title, sub }) {
  return (
    <Reveal className="section-head">
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      {title && <h2>{title}</h2>}
      {sub && <p>{sub}</p>}
    </Reveal>
  );
}
