import { Star } from "lucide-react";
import { achievements } from "../data";
import Reveal from "../Reveal";

const CARD_BG = [
  "linear-gradient(140deg,#7fb89a,#4f8a6c)",
  "linear-gradient(140deg,#8fb2d1,#5f82a1)",
  "linear-gradient(140deg,#b89bb6,#8a6f94)",
  "linear-gradient(140deg,#d3a97c,#b0834f)",
  "linear-gradient(140deg,#9cc6aa,#5f9476)",
  "linear-gradient(140deg,#93b7cc,#6893ad)",
];

function AchieveCard({ card, index }) {
  return (
    <Reveal
      className="achieve-card"
      style={{ background: CARD_BG[index % CARD_BG.length] }}
      delay={index * 0.06}
    >
      <div className="achieve-card__content">
        {card.stat && <div className="achieve-card__stat">{card.stat}</div>}
        <div className="achieve-card__text">{card.text}</div>
        <div className="achieve-card__person">
          <b>{card.name}</b>
          <span>{card.role}</span>
        </div>
      </div>
    </Reveal>
  );
}

export default function Achievements() {
  return (
    <section id="achievements" className="section">
      <div className="container">
        <div className="achievements__head">
          <div className="avatar-cluster" aria-hidden="true">
            {achievements.avatars.map((a) => (
              <span className="avatar" key={a.initials} style={{ background: a.color }}>
                {a.initials}
              </span>
            ))}
            <span className="avatar avatar--more">+1.5k</span>
            <span className="stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={14} fill="currentColor" />
              ))}
            </span>
          </div>
          <span className="eyebrow">{achievements.eyebrow}</span>
          <h2>Habits that actually stick.</h2>
          <p style={{ maxWidth: "52ch", margin: "0 auto", color: "var(--muted)" }}>
            {achievements.trust} — thousands of people use Habitline to build routines that hold up
            on busy days, weekends and everything in between.
          </p>
        </div>

        <div className="achievements__strip">
          <div className="achievements__track">
            {achievements.cards.map((card, i) => (
              <AchieveCard key={card.name} card={card} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
