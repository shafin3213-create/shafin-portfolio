import Seo from "../components/Seo";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import Stats from "../components/Stats";
import Principles from "../components/Principles";
import Services from "../components/Services";
import Credentials from "../components/Credentials";
import FAQ from "../components/FAQ";
import CTA from "../components/CTA";
import { about, meta } from "../components/data";

export default function About() {
  return (
    <>
      <Seo {...meta.about} path="/about" />
      <PageHero
        label="About"
        title={
          <>
            The person behind <em>the work</em>
          </>
        }
        intro="A student, creator and builder from Tangail, Dhaka — how I think, what I value, and who I'm learning from."
      />

      <section id="about-intro" className="section-pad">
        <div className="container">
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

      <Principles />
      <Services />
      <Credentials />
      <FAQ heading={false} />
      <CTA />
    </>
  );
}
