import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

/**
 * Custom cursor: a gold dot that follows the pointer instantly and a
 * trailing ring that springs behind it. The ring grows over interactive
 * elements. Disabled entirely for touch / reduced-motion users.
 */
export default function CustomCursor() {
  const reduce = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [hidden, setHidden] = useState(true);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 350, damping: 32, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 350, damping: 32, mass: 0.6 });

  useEffect(() => {
    if (reduce) return;

    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setHidden(false);
    };
    const over = (e) => {
      const interactive = e.target.closest("a, button, [data-cursor]");
      setHovered(Boolean(interactive));
    };
    const leave = () => setHidden(true);

    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("mouseover", over, { passive: true });
    document.documentElement.addEventListener("mouseleave", leave);

    // Activate custom cursor styling
    document.documentElement.classList.add("custom-cursor");

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      document.documentElement.removeEventListener("mouseleave", leave);
      document.documentElement.classList.remove("custom-cursor");
    };
  }, [reduce, x, y]);

  if (reduce) return null;

  return (
    <div
      className={`cursor${hidden ? " is-hidden" : ""}${hovered ? " is-hovered" : ""}`}
      aria-hidden="true"
    >
      <motion.div className="cursor-dot" style={{ x, y }} />
      <motion.div
        className="cursor-ring"
        style={{ x: ringX, y: ringY }}
        animate={{ scale: hovered ? 1.9 : 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
      />
    </div>
  );
}
