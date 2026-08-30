import Seo from "../components/Seo";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import ContactForm from "../components/ContactForm";
import Testimonials from "../components/Testimonials";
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
            Let's build something <em>remembered</em>
          </>
        }
        intro="Tell me where you are and where you want to be. I'll come back with a clear plan, a fixed quote, and a timeline — usually within 48 hours."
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

      <Testimonials />
      <FAQ heading={false} />
      <CTA />
    </>
  );
}
