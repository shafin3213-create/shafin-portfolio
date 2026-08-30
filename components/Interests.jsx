import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { interests } from "./data";

/** Personal interests & development — reading, sports and digital media. */
export default function Interests() {
  return (
    <section id="interests" className="section-pad">
      <div className="container">
        <SectionHeading
          index="06"
          title={
            <>
              Beyond the <em>desk</em>
            </>
          }
          sub="What keeps me curious and balanced when I'm not building."
        />
        <div className="interests-grid">
          {interests.map((item, i) => (
            <Reveal key={item.num} delay={i * 0.08}>
              <article className="interest-card" data-cursor>
                <span className="interest-card__num">{item.num}</span>
                <h3 className="interest-card__title">{item.title}</h3>
                <p className="interest-card__text">{item.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
