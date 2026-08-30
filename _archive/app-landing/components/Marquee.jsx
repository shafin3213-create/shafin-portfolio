/**
 * Infinite marquee. Renders its children twice for a seamless -50% loop.
 * - direction "h" (default) scrolls horizontally, "v" vertically.
 * - speed is the seconds for one full loop (CSS var).
 * - Pauses on hover via CSS.
 */
export default function Marquee({ children, direction = "h", speed = 28, className = "", reverse = false }) {
  return (
    <div
      className={`marquee${direction === "v" ? " marquee--v" : ""}${reverse ? " marquee--reverse" : ""} ${className}`}
      style={{ "--marquee-speed": `${speed}s` }}
      aria-hidden="true"
    >
      <div className="marquee__track">
        {children}
        {children}
      </div>
    </div>
  );
}
