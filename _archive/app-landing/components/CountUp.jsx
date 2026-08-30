import { useEffect, useRef, useState } from "react";
import { useInView, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

/**
 * Animates a number from 0 to `to` when it scrolls into view.
 * Respects prefers-reduced-motion (renders the final value immediately).
 */
export default function CountUp({ to, suffix = "", decimals = 0, duration = 1.6, className = "" }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [display, setDisplay] = useState(reduce ? format(to) : format(0));

  const mv = useMotionValue(0);
  const spring = useSpring(mv, { duration: duration * 1000, bounce: 0 });

  useEffect(() => {
    if (inView) mv.set(to);
  }, [inView, mv, to]);

  useEffect(() => {
    return spring.on("change", (v) => setDisplay(format(v)));
  }, [spring]);

  function format(v) {
    const n = Number(v.toFixed(decimals)).toLocaleString("en-US");
    return decimals > 0 ? n : n;
  }

  return (
    <span ref={ref} className={className}>
      {display}
      {suffix}
    </span>
  );
}
