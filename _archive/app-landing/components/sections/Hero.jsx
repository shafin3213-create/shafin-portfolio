import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { hero, heroHabits } from "../data";
import Icon from "../icons";
import Marquee from "../Marquee";
import AppStoreButtons from "../AppStoreButtons";
import { Play } from "lucide-react";

/* Scatter positions + tilt for the 8 habit photo cards */
const PLACES = [
  { left: "4%", top: "10%", rotate: -5 },
  { left: "25%", top: "2%", rotate: 3 },
  { left: "48%", top: "12%", rotate: -2 },
  { left: "72%", top: "4%", rotate: 4 },
  { left: "8%", top: "54%", rotate: 4 },
  { left: "31%", top: "48%", rotate: -3 },
  { left: "57%", top: "58%", rotate: 2 },
  { left: "80%", top: "46%", rotate: -4 },
];

function HabitCard({ habit, index, scrollY, reduce }) {
  const drift = useTransform(scrollY, [0, 1], [0, -18 - (index % 3) * 26]);

  return (
    <motion.div
      className="habit-card"
      style={{
        left: PLACES[index].left,
        top: PLACES[index].top,
        rotate: PLACES[index].rotate,
        background: `linear-gradient(140deg, ${habit.from}, ${habit.to})`,
        y: reduce ? 0 : drift,
      }}
      aria-hidden="true"
    >
      <motion.div
        style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "flex-end" }}
        initial={reduce ? false : { opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.35 + index * 0.09, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="habit-card__icon">
          <Icon name={habit.icon} size={36} strokeWidth={1.6} />
        </span>
        <span className="habit-card__label">{habit.label}</span>
      </motion.div>
    </motion.div>
  );
}

function HeroText() {
  const reduce = useReducedMotion();

  const parent = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
  };
  const child = {
    hidden: { opacity: 0, y: 26 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <motion.div
      className="hero__inner"
      variants={reduce ? undefined : parent}
      initial={reduce ? false : "hidden"}
      animate="show"
    >
      <motion.span className="hero__badge" variants={reduce ? undefined : child}>
        <span className="dot" aria-hidden="true" />
        {hero.badge}
      </motion.span>

      <motion.h1 className="hero__title" variants={reduce ? undefined : child}>
        {hero.title[0]}
        <br />
        {hero.title[1]} <span className="hl">{hero.titleHighlight}</span>
      </motion.h1>

      <motion.p className="hero__subtitle" variants={reduce ? undefined : child}>
        {hero.subtitle}
      </motion.p>

      <motion.div className="hero__actions" variants={reduce ? undefined : child}>
        <a href="#apps" className="btn btn--primary">
          {hero.primaryCta}
          <Icon name="ArrowRight" size={16} />
        </a>
        <a href="#apps" className="btn btn--secondary hero__play">
          <span className="play-ring">
            <Play size={13} fill="currentColor" />
          </span>
          {hero.secondaryCta}
        </a>
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  return (
    <header className="hero" ref={ref}>
      <div className="hero__clouds" aria-hidden="true">
        <div className="cloud cloud--green" style={{ top: "-140px", left: "-100px", width: 480, height: 480 }} />
        <div className="cloud cloud--peach" style={{ top: "10%", right: "-140px", width: 420, height: 420 }} />
        <div className="cloud cloud--green" style={{ bottom: "-160px", right: "10%", width: 360, height: 360 }} />
      </div>

      <svg
        className="hero__swoosh"
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <path
          d="M-40 620C180 500 260 760 500 640C740 520 820 320 1060 420C1220 480 1360 440 1480 360"
          stroke="#7fb89a"
          strokeOpacity="0.18"
          strokeWidth="2"
          strokeDasharray="2 10"
        />
        <path
          d="M-40 700C200 620 340 820 580 700C820 580 900 440 1120 540C1280 600 1400 540 1480 480"
          stroke="#7fb89a"
          strokeOpacity="0.12"
          strokeWidth="2"
          strokeDasharray="2 10"
        />
      </svg>

      <div className="container">
        <HeroText />

        <div className="hero__visual">
          {heroHabits.map((h, i) => (
            <HabitCard key={h.label} habit={h} index={i} scrollY={scrollYProgress} reduce={reduce} />
          ))}
        </div>
      </div>

      <div className="hero__marquee">
        <div className="container">
          <p className="marquee-prefix">{hero.marqueePrefix}</p>
        </div>
        <Marquee speed={26}>
          {hero.hashtags.map((t) => (
            <span className="tag-pill" key={t}>
              {t}
            </span>
          ))}
        </Marquee>
      </div>
    </header>
  );
}
