import Seo from "../components/Seo";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import Team from "../components/Team";
import Principles from "../components/Principles";
import Services from "../components/Services";
import FAQ from "../components/FAQ";
import CTA from "../components/CTA";
import { about, meta } from "../components/data";

function Stats() {
  return (
    <div className="stats-grid">
      {about.stats.map((s) => (
        <div className="stat" key={s.label}>
          <div className="stat__num">
            {s.value}
            <em>{s.suffix}</em>
          </div>
          <div className="stat__label">{s.label}</div>
        </div>
      ))}
    </div>
  );
}

export default function About() {
  return (
    <>
      <Seo {...meta.about} path="/about" />
      <PageHero
        label="About"
        title={
          <>
            Design & code, <em>one craft</em>
          </>
        }
        intro="The person behind the work — how I think, what I value, and who I build with."
      />

      <section id="about-intro" className="section-pad">
        <div className="container">
          <div className="about-grid">
            <Reveal>
              <div className="about-copy">
                {about.intro.map((p, i) => (
                  <p key={i}>
                    {i === 0 ? <strong>{p}</strong> : p}
                  </p>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.12}>
              <Stats />
            </Reveal>
          </div>
        </div>
      </section>

      <Team />
      <Principles />
      <Services />
      <FAQ heading={false} />
      <CTA />
    </>
  );
}
