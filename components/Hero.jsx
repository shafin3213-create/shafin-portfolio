import Link from "next/link";
import Image from "next/image";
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

      {/* Ink splatter accent behind the headline — animated burst + idle breathe.
         Source image has white background; using mix-blend-mode: multiply to
         blend into --paper. Swap for transparent PNG when available. */}
      <motion.div
        className="hero__ink-splatter"
        aria-hidden="true"
        initial={reduce ? false : { opacity: 0, scale: 0.7 }}
        animate={reduce
          ? { opacity: 0.18, scale: 1 }
          : {
              opacity: [0, 0.18, 0.18],
              scale: [0.7, 1, 1, 1.015, 1],
              rotate: [0, 0, 0, 1, 0],
            }}
        transition={reduce
          ? { duration: 0.6, ease }
          : {
              opacity: { duration: 0.9, ease },
              scale: {
                type: "keyframes",
                duration: 10,
                ease: "easeInOut",
                times: [0, 0.15, 0.2, 0.6, 1],
                repeat: Infinity,
                repeatType: "loop",
              },
              rotate: {
                type: "keyframes",
                duration: 12,
                ease: "easeInOut",
                times: [0, 0.15, 0.2, 0.5, 1],
                repeat: Infinity,
                repeatType: "loop",
              },
            }}
      >
        <Image
          src="/images/ink-splatter.png"
          alt=""
          fill
          priority={false}
          sizes="100vw"
          className="hero__ink-splatter-img"
          style={{
            objectFit: "cover",
            mixBlendMode: "multiply",
            filter: "grayscale(100%) contrast(1.2)",
          }}
        />
      </motion.div>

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

        <h1 className="hero-title--refined">
          {hero.words.map((word, i) => (
            <span className="hero__word" key={i}>
              <motion.span
                className="hero__word-inner"
                initial={reduce ? false : { y: "115%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.9, delay: 0.18 + i * 0.12, ease }}
              >
                {word.accent ? (
                  <em>{word.text}</em>
                ) : (
                  // TEMP TEST — wrap the "&" so it can be styled lighter inside .hero-title--refined
                  word.text.split(/(\s*&\s*)/).map((part, j) =>
                    part.match(/^\s*&\s*$/) ? (
                      <span className="hero-title__amp" key={j}>{part}</span>
                    ) : (
                      part
                    )
                  )
                )}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          className="hero__portrait"
          initial={reduce ? false : { opacity: 0, scale: 0.7 }}
          animate={reduce
            ? { opacity: 1, scale: 1 }
            : {
                opacity: [0, 1, 1],
                rotate: [-1.5, 1.5, -1.5],
                scale: [1, 1.03, 1],
                y: [0, -3, 0],
              }}
          transition={reduce
            ? { duration: 0.6, ease }
            : {
                opacity: { duration: 1.2, delay: 1.2, ease },
                rotate: { duration: 16, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" },
                scale: { duration: 11, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" },
                y: { duration: 8.5, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" },
              }}
        >
          <div className="hero__portrait-media">
            <Image
              src="/images/hero-portrait.png"
              alt=""
              fill
              priority
              sizes="(min-width: 900px) 34vw, 100vw"
            />
          </div>
        </motion.div>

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
