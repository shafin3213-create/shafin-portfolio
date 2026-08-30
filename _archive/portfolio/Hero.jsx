import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { hero } from "./data";

function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path
        d="M1 11L11 1M11 1H3M11 1V9"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
    </svg>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1];

  return (
    <header className="hero">
      <div className="hero__bg" aria-hidden="true" />
      <div className="hero__bg-grid" aria-hidden="true" />

      <div className="container">
        <motion.div
          className="hero__meta"
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease }}
        >
          <span>{hero.metaLine}</span>
          <span>
            <span className="dot" aria-hidden="true" />
            {hero.statusLabel}
          </span>
        </motion.div>

        <h1>
          {hero.words.map((word, i) => (
            <span className="hero__word" key={i}>
              <motion.span
                className="hero__word-inner"
                initial={reduce ? false : { y: "115%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.9, delay: 0.18 + i * 0.12, ease }}
              >
                {word.accent ? <em>{word.text}</em> : word.text}
              </motion.span>
            </span>
          ))}
        </h1>

        <div className="hero__bottom">
          <motion.p
            className="hero__tagline"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.75, ease }}
          >
            {hero.tagline}
          </motion.p>

          <motion.div
            className="hero__actions"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9, ease }}
          >
            <Link href={hero.primaryCta.href} className="btn btn--gold">
              {hero.primaryCta.label}
              <span className="arr">
                <Arrow />
              </span>
            </Link>
            <Link href={hero.secondaryCta.href} className="btn">
              {hero.secondaryCta.label}
            </Link>
          </motion.div>
        </div>
      </div>

      <div className="hero__scroll" aria-hidden="true">
        <span>{hero.scrollLabel}</span>
        <span className="arrow">↓</span>
      </div>
    </header>
  );
}
