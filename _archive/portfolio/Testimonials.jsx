import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { testimonials } from "./data";

function Arrow({ dir = "right" }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
      style={dir === "left" ? { transform: "rotate(180deg)" } : undefined}
    >
      <path
        d="M1 11L11 1M11 1H3M11 1V9"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="square"
      />
    </svg>
  );
}

export default function Testimonials({ heading = true }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef(null);

  const count = testimonials.length;
  const next = () => setIndex((i) => (i + 1) % count);
  const prev = () => setIndex((i) => (i - 1 + count) % count);

  useEffect(() => {
    if (reduce) return;
    if (paused) return;
    timer.current = setInterval(next, 5500);
    return () => clearInterval(timer.current);
  }, [paused, reduce]);

  const t = testimonials[index];

  return (
    <section id="testimonials" className="section-pad">
      <div className="container">
        {heading && (
          <SectionHeading
            index="04"
            title={
              <>
                Kind <em>words</em>
              </>
            }
            sub="A few things people have said after we worked together."
          />
        )}
      </div>

      <div className="container">
        <Reveal>
          <div
            className="testimonials"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <AnimatePresence mode="wait">
              <motion.figure
                key={index}
                initial={reduce ? false : { opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduce ? undefined : { opacity: 0, x: -60 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <blockquote className="testimonials__quote">{t.quote}</blockquote>
                <figcaption className="testimonials__person">
                  <span
                    className="testimonials__avatar"
                    style={{ background: t.color }}
                    aria-hidden="true"
                  >
                    {t.initials}
                  </span>
                  <span>
                    <span className="testimonials__name">{t.name}</span>
                    <span className="testimonials__role" style={{ display: "block" }}>
                      {t.role}
                    </span>
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>

            <div className="testimonials__nav">
              <div className="testimonials__dots" role="tablist" aria-label="Testimonial navigation">
                {testimonials.map((item, i) => (
                  <button
                    key={item.name}
                    className={`testimonials__dot${i === index ? " is-active" : ""}`}
                    aria-label={`Show testimonial from ${item.name}`}
                    aria-selected={i === index}
                    role="tab"
                    onClick={() => setIndex(i)}
                  />
                ))}
              </div>
              <div className="testimonials__arrows">
                <button className="testimonials__arrow" aria-label="Previous testimonial" onClick={prev}>
                  <Arrow dir="left" />
                </button>
                <button className="testimonials__arrow" aria-label="Next testimonial" onClick={next}>
                  <Arrow dir="right" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
