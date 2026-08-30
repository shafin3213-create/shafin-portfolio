import { faq } from "../data";
import Accordion from "../Accordion";
import Reveal from "../Reveal";
import { ArrowRight } from "lucide-react";

export default function Faq() {
  return (
    <section id="faq" className="section">
      <div className="container">
        <div className="faq__grid">
          <div className="faq__side">
            <Reveal>
              <span className="eyebrow">{faq.eyebrow}</span>
              <h2>{faq.title}</h2>
              <a className="faq__contact" href="mailto:hello@habitline.app">
                {faq.contactLabel}
                <ArrowRight className="arrow" size={16} />
              </a>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <Accordion items={faq.items} defaultOpen={0} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
