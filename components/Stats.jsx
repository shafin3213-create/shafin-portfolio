import Reveal from "./Reveal";
import { about } from "./data";
import InteractiveStat from "./InteractiveStat";

/** Shared stats grid — reads the numbers from data.js. */
export default function Stats({ delay = 0 }) {
  return (
    <Reveal delay={delay}>
      <div className="stats-grid">
        {about.stats.map((s) => (
          <div key={s.label}>
            {s.showcaseKey ? (
              <InteractiveStat showcase={about[s.showcaseKey]} />
            ) : (
              <div className="stat">
                <div className="stat__num">
                  {s.value}
                  <em>{s.suffix}</em>
                </div>
                <div className="stat__label">{s.label}</div>
              </div>
            )}
          </div>
        ))}
      </div>
    </Reveal>
  );
}
