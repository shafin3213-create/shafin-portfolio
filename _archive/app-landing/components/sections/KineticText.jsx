import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { kinetic } from "../data";
import Icon from "../icons";
import Marquee from "../Marquee";

const CHIPS = [
  { from: "#cfe3d6", to: "#9cc6aa", icon: "Footprints" },
  { from: "#d7e6ee", to: "#93b7cc", icon: "Timer" },
  { from: "#f2e2d2", to: "#d3a97c", icon: "Droplets" },
  { from: "#e9dfe8", to: "#b89bb6", icon: "BookOpen" },
];

/* insert a photo chip after these word indexes */
const CHIP_AFTER = [3, 6, 9, 13];

function Scrub({ progress, from, to, children, className, y = 18 }) {
  const opacity = useTransform(progress, [from, to], [0.08, 1]);
  const ty = useTransform(progress, [from, to], [y, 0]);
  return (
    <motion.span className={className} style={{ opacity, y: ty }}>
      {children}
    </motion.span>
  );
}

export default function KineticText() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const words = kinetic.words.split(" ");
  const segments = [];
  let ci = 0;
  words.forEach((w, i) => {
    segments.push({ type: "word", text: w });
    if (CHIP_AFTER.includes(i) && ci < CHIPS.length) {
      segments.push({ type: "chip", chip: CHIPS[ci++] });
    }
  });

  const total = segments.length;
  const progressEnd = 0.72; // last ~28% of scroll fades in the foot

  // Reduced motion: render the sentence fully visible, no scroll scrub.
  if (reduce) {
    return (
      <section ref={ref} className="section" style={{ textAlign: "center" }}>
        <p className="kinetic__sentence" style={{ opacity: 1 }}>
          {segments.map((seg, i) =>
            seg.type === "word" ? (
              <span className="kinetic__word" key={i}>
                {seg.text}
              </span>
            ) : (
              <span
                className="kinetic__chip"
                key={i}
                style={{ background: `linear-gradient(140deg, ${seg.chip.from}, ${seg.chip.to})` }}
              >
                <Icon name={seg.chip.icon} size={20} />
              </span>
            )
          )}
        </p>
        <div className="kinetic__foot" style={{ opacity: 1 }}>
          <span className="kinetic__stat">{kinetic.statLabel}</span>
          <Marquee speed={22}>
            {kinetic.hashtags.map((t) => (
              <span className="tag-pill" key={t}>
                {t}
              </span>
            ))}
          </Marquee>
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} className="kinetic">
      <div className="kinetic__sticky">
        <p className="kinetic__sentence">
          {segments.map((seg, i) => {
            const from = (i / total) * progressEnd;
            const to = ((i + 1) / total) * progressEnd;
            return seg.type === "word" ? (
              <Scrub key={i} progress={scrollYProgress} from={from} to={to} className="kinetic__word">
                {seg.text}
              </Scrub>
            ) : (
              <Scrub
                key={i}
                progress={scrollYProgress}
                from={from}
                to={to}
                className="kinetic__chip"
                y={28}
              >
                <span
                  style={{
                    display: "inline-grid",
                    placeItems: "center",
                    width: "100%",
                    height: "100%",
                    borderRadius: "inherit",
                    background: `linear-gradient(140deg, ${seg.chip.from}, ${seg.chip.to})`,
                  }}
                >
                  <Icon name={seg.chip.icon} size={20} />
                </span>
              </Scrub>
            );
          })}
        </p>

        <motion.div
          className="kinetic__foot"
          style={{ opacity: useTransform(scrollYProgress, [0.74, 0.92], [0, 1]) }}
        >
          <span className="kinetic__stat">{kinetic.statLabel}</span>
          <Marquee speed={22}>
            {kinetic.hashtags.map((t) => (
              <span className="tag-pill" key={t}>
                {t}
              </span>
            ))}
          </Marquee>
        </motion.div>
      </div>
    </section>
  );
}
