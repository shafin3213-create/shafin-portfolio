import Reveal from "./Reveal";

/**
 * Editorial section heading: serif italic index + large uppercase title,
 * with an optional subtitle. Supports a trailing call-to-action link.
 */
export default function SectionHeading({ index, title, sub, action, center = false }) {
  return (
    <Reveal className={`section-heading${center ? " section-heading--center" : ""}`}>
      <div className="section-heading__row">
        {index && <span className="section-heading__index">{index}</span>}
        <h2 className="section-heading__title">{title}</h2>
      </div>
      {sub && <p className="section-heading__sub">{sub}</p>}
      {action}
    </Reveal>
  );
}
