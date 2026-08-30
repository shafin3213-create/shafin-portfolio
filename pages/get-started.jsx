import Seo from "../components/Seo";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import ContactForm from "../components/ContactForm";
import FAQ from "../components/FAQ";
import CTA from "../components/CTA";
import { meta, site } from "../components/data";

export default function GetStarted() {
  return (
    <>
      <Seo {...meta.getStarted} path="/get-started" />
      <PageHero
        label="Get Started"
        title={
          <>
            Let's build something <em>together</em>
          </>
        }
        intro="Tell me about your project or idea — a website, an e-commerce store, a video, or just a rough sketch. I'll reply with a clear plan and next steps, usually within a day."
      />

      <section id="contact" className="section-pad">
        <div className="container">
          <div className="contact-grid">
            <Reveal>
              <div className="contact-info">
                <div className="contact-line">
                  <span className="arr">→</span>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </div>
                <div className="contact-line">
                  <span className="arr">→</span>
                  <span>{site.location}</span>
                </div>
                <div className="contact-line">
                  <span className="arr">→</span>
                  <span>{site.availability}</span>
                </div>
                <p style={{ color: "var(--ink-soft)", marginTop: "0.6rem" }}>
                  Not sure what you need yet? That's fine — just describe the outcome you're after and
                  we'll figure out the path together.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.12}>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>

      <FAQ heading={false} />
      <CTA />
    </>
  );
}
