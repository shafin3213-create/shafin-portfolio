import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { faq } from "./data";

export default function FAQ({ heading = true }) {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="section-pad">
      <div className="container">
        {heading && (
          <SectionHeading
            index="07"
            title={
              <>
                Frequently asked <em>questions</em>
              </>
            }
            sub="Quick answers to the things people usually want to know before we start."
          />
        )}
        <Reveal>
          <div className="faq-list">
            {faq.map((item, i) => {
              const isOpen = open === i;
              return (
                <div key={item.q} className={`faq-item${isOpen ? " is-open" : ""}`}>
                  <button
                    className="faq-item__q"
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                  >
                    {item.q}
                    <span className="faq-item__icon" aria-hidden="true" />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-a-${i}`}
                        className="faq-item__a"
                        role="region"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <div className="faq-item__a-inner">{item.a}</div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
