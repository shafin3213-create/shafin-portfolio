import { motion, useReducedMotion } from "framer-motion";
import { smartAssist } from "../data";
import SectionHeading from "../SectionHeading";
import PhoneMockup from "../PhoneMockup";
import Reveal from "../Reveal";
import Icon from "../icons";
import { ArrowRight, Sparkles } from "lucide-react";

function SuggestionCard({ card, index }) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className="suggestion-card"
      style={card.pos}
      animate={reduce ? undefined : { y: [0, -7, 0] }}
      transition={{
        duration: 3.6 + index * 0.5,
        repeat: Infinity,
        ease: "easeInOut",
        delay: index * 0.45,
      }}
    >
      <span className="suggestion-card__icon">
        <Icon name={card.icon} size={20} />
      </span>
      <div>
        <div className="suggestion-card__title">{card.title}</div>
        <div className="suggestion-card__desc">{card.desc}</div>
      </div>
    </motion.div>
  );
}

export default function SmartAssist() {
  return (
    <section id="smart-assist" className="section smartassist">
      <div className="container">
        <SectionHeading eyebrow={smartAssist.eyebrow} title={smartAssist.title} />

        <div className="smartassist__stage">
          <div className="smartassist__phone">
            <PhoneMockup>
              <div className="smartassist__app-bg">
                <Icon name="Sparkles" size={120} strokeWidth={1} className="huge-icon" />
              </div>
            </PhoneMockup>
          </div>

          {smartAssist.cards.map((card, i) => (
            <SuggestionCard key={card.title} card={card} index={i} />
          ))}
        </div>

        <Reveal style={{ textAlign: "center" }}>
          <a className="btn btn--outline-green" href="#apps">
            {smartAssist.link}
            <ArrowRight size={16} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
