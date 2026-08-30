import { metrics } from "../data";
import CountUp from "../CountUp";
import Reveal from "../Reveal";

export default function Metrics() {
  return (
    <section id="metrics" className="section metrics">
      <div className="container">
        <Reveal className="metrics__panel">
          <div className="cloud cloud--green" style={{ top: "-140px", left: "-80px", width: 380, height: 380 }} aria-hidden="true" />
          <div className="cloud cloud--peach" style={{ bottom: "-120px", right: "-60px", width: 300, height: 300 }} aria-hidden="true" />

          <span className="eyebrow metrics__eyebrow">{metrics.eyebrow}</span>
          <h2 className="metrics__headline">
            <CountUp to={62000} />
          </h2>
          <p className="metrics__headline-label">{metrics.headlineLabel}</p>

          <div className="metrics__counters">
            {metrics.counters.map((c) => (
              <div className="metrics__counter" key={c.label}>
                <div className="metrics__counter-value">
                  <CountUp to={c.value} suffix={c.suffix} />
                </div>
                <div className="metrics__counter-label">{c.label}</div>
                <div className="metrics__counter-note">{c.note}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
