import { motion, useReducedMotion } from "framer-motion";

/** Sub-page hero: small serif label + big title + intro + divider rule. */
export default function PageHero({ label, title, intro }) {
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12 } },
  };
  const item = {
    hidden: { opacity: 0, y: 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
    },
  };
  const noAnim = reduce ? {} : { initial: "hidden", animate: "show", variants: container };

  return (
    <header className="page-hero container">
      <motion.div {...noAnim}>
        <motion.span className="page-hero__label" variants={reduce ? undefined : item}>
          {label}
        </motion.span>
        <motion.h1 className="page-hero__title" variants={reduce ? undefined : item}>
          {title}
        </motion.h1>
        {intro && (
          <motion.p className="page-hero__intro" variants={reduce ? undefined : item}>
            {intro}
          </motion.p>
        )}
      </motion.div>
      <div className="page-hero__rule" />
    </header>
  );
}
