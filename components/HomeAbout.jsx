import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import Stats from "./Stats";
import { about } from "./data";

/** Home-page About intro: background copy + stats grid. */
export default function HomeAbout() {
  return (
    <section id="about" className="section-pad">
      <div className="container">
        <SectionHeading
          index="01"
          title={
            <>
              About <em>me</em>
            </>
          }
          sub="A student, creator and builder from Tangail, Dhaka — discipline and curiosity in equal measure."
        />
        <div className="about-grid">
          <Reveal>
            <div className="about-copy">
              {about.intro.map((p, i) => (
                <p key={i}>{i === 0 ? <strong>{p}</strong> : p}</p>
              ))}
            </div>
          </Reveal>
          <Stats delay={0.12} />
        </div>
      </div>
    </section>
  );
}
