import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useCase } from "../data";
import SectionHeading from "../SectionHeading";
import Marquee from "../Marquee";
import Icon from "../icons";

const TAB_BG = [
  "linear-gradient(135deg,#7fb89a,#4f8a6c)",
  "linear-gradient(135deg,#8fb2d1,#5f82a1)",
  "linear-gradient(135deg,#b89bb6,#8a6f94)",
  "linear-gradient(135deg,#d3a97c,#b0834f)",
];

export default function UseCase() {
  const [active, setActive] = useState(0);
  const tab = useCase.tabs[active];

  return (
    <section id="use-case" className="section usecase">
      <div className="container">
        <SectionHeading eyebrow={useCase.eyebrow} title={useCase.title} />

        <div className="usecase__tabs" role="tablist" aria-label="Ways to use Habitline">
          {useCase.tabs.map((t, i) => (
            <button
              key={t.label}
              role="tab"
              aria-selected={active === i}
              className={`usecase__tab${active === i ? " is-active" : ""}`}
              onClick={() => setActive(i)}
            >
              <Icon name={t.icon} size={16} />
              {t.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            className="usecase__panel"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="usecase__desc">{useCase.descriptions[active]}</p>
            <div className="usecase__photo">
              <div className="usecase__photo-bg" style={{ background: TAB_BG[active % TAB_BG.length] }}>
                <Icon name={tab.icon} size={110} strokeWidth={1.2} className="huge-icon" />
              </div>
              <div className="usecase__stat">
                <div className="usecase__stat-value">{useCase.stat.value}</div>
                <div className="usecase__stat-label">{useCase.stat.label}</div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="usecase__hashtags">
          <Marquee speed={22}>
            {useCase.hashtags.map((t) => (
              <span className="tag-pill" key={t}>
                {t}
              </span>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}
