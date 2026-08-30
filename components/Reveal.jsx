import { motion, useReducedMotion } from "framer-motion";

/**
 * Shared scroll-reveal wrapper. Fades + slides content up when it
 * enters the viewport. Respects prefers-reduced-motion.
 */
export default function Reveal({ children, delay = 0, y = 36, className = "", style = {}, as: Tag = "div" }) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: reduce ? 1 : 0, y: reduce ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
