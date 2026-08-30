import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { features } from "../data";
import Reveal from "../Reveal";
import SectionHeading from "../SectionHeading";
import Marquee from "../Marquee";
import PhoneMockup from "../PhoneMockup";
import Icon from "../icons";
import { ChevronRight, Star, LayoutGrid, Moon, Sun } from "lucide-react";

/* ---- 1. Flexible streak rules: auto-scrolling chip list ---- */
function StreakVisual({ chips }) {
  return (
    <div style={{ height: 320, overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "center" }}>
      <Marquee direction="v" speed={18}>
        {chips.map((c) => (
          <div className="chip-row" key={c.label}>
            <span className="chip-icon">
              <Icon name={c.icon} size={18} />
            </span>
            {c.label}
            <span className="chip-sub">✓</span>
          </div>
        ))}
      </Marquee>
    </div>
  );
}

/* ---- 2. Smart daily planner: phone with auto-scrolling timeline ---- */
function PlannerVisual({ planner }) {
  return (
    <PhoneMockup>
      <div className="phone__header">
        <div className="phone__greeting">{planner.greeting}</div>
        <div className="phone__date">{planner.date}</div>
        <div className="phone__progress">
          <div className="phone__bar">
            <div className="phone__bar-fill" />
          </div>
          {planner.completion}
        </div>
      </div>
      <div style={{ height: 400, overflow: "hidden" }}>
        <Marquee direction="v" speed={16}>
          {planner.items.map((row, i) => (
            <div className="planner-row" key={`${row.time}-${i}`}>
              <span className="planner-time">{row.time}</span>
              <span className="planner-label">{row.label}</span>
              <span className="planner-meta">{row.meta}</span>
              <span className="planner-chev">
                <ChevronRight size={14} />
              </span>
            </div>
          ))}
        </Marquee>
      </div>
    </PhoneMockup>
  );
}

/* ---- 3. Routine stacks: layered blocks ---- */
function StacksVisual({ cta, caption }) {
  return (
    <div className="feature-visual-inner">
      <div className="stacks-art">
        <div className="stack-block" style={{ background: "linear-gradient(120deg,#7fb89a,#5a9c7c)" }}>
          <Sun size={18} />
          Morning stack · 4 habits
        </div>
        <div className="stack-block" style={{ background: "linear-gradient(120deg,#9cc6aa,#6fa98a)" }}>
          <LayoutGrid size={18} />
          Focus stack · 3 habits
        </div>
        <div className="stack-block" style={{ background: "linear-gradient(120deg,#b89bb6,#8f7a9e)" }}>
          <Moon size={18} />
          Evening reset · 2 habits
        </div>
      </div>
      <a href="#apps" className="btn btn--outline-green" style={{ marginTop: "1.2rem" }}>
        <Star size={15} fill="currentColor" />
        {cta}
      </a>
      <p className="stack-caption">"{caption}"</p>
    </div>
  );
}

/* ---- 4. Weekly reflection: radial rings + stat tiles ---- */
function Ring({ value, label, color }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();
  const r = 40;
  const c = 2 * Math.PI * r;

  return (
    <div className="ring" ref={ref}>
      <span className="ring__viz">
        <svg className="ring__svg" width="96" height="96" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r={r} fill="none" stroke="var(--green-soft)" strokeWidth="9" />
          <motion.circle
            cx="50"
            cy="50"
            r={r}
            fill="none"
            stroke={color}
            strokeWidth="9"
            strokeLinecap="round"
            strokeDasharray={c}
            initial={{ strokeDashoffset: c }}
            animate={inView ? { strokeDashoffset: c * (1 - value / 100) } : {}}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>
        <span className="ring__value">
          {reduce ? value : ""}
          {reduce ? "%" : <span className="ring__value-anim">{value}%</span>}
        </span>
      </span>
      <span className="ring__label">{label}</span>
    </div>
  );
}

function ReflectionVisual({ reflection }) {
  const ringColors = ["#7fb89a", "#8fb2d1", "#b89bb6"];
  return (
    <div className="reflection">
      <div className="rings">
        {reflection.rings.map((rg, i) => (
          <Ring key={rg.label} value={rg.value} label={rg.label} color={ringColors[i]} />
        ))}
      </div>
      <div className="reflection-tiles">
        {reflection.tiles.map((t) => (
          <div className="reflection-tile" key={t.label}>
            <div className="reflection-tile__value">{t.value}</div>
            <div className="reflection-tile__label">{t.label}</div>
            <div className="reflection-tile__note">{t.note}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---- 5. Gentle reminders: toast + scrolling list ---- */
function RemindersVisual({ toast, reminders }) {
  return (
    <div className="feature-visual-inner">
      <div className="toast">
        <div className="toast__top">
          <span className="toast__icon">
            <Icon name="Bell" size={15} />
          </span>
          {toast.time}
        </div>
        <div className="toast__title">{toast.title}</div>
        <div className="toast__body">{toast.body}</div>
        <div className="toast__actions">
          <button className="toast__btn toast__btn--primary">I'm on it</button>
          <button className="toast__btn toast__btn--ghost">Later</button>
        </div>
      </div>
      <div style={{ height: 250, overflow: "hidden" }}>
        <Marquee direction="v" speed={20}>
          {reminders.map((r) => (
            <div className="chip-row" key={r.label}>
              <span className="chip-icon">
                <Icon name={r.icon} size={18} />
              </span>
              {r.label}
            </div>
          ))}
        </Marquee>
      </div>
    </div>
  );
}

function FeatureRow({ item }) {
  let visual;
  if (item.id === "streaks") visual = <StreakVisual chips={item.chips} />;
  else if (item.id === "planner") visual = <PlannerVisual planner={item.planner} />;
  else if (item.id === "stacks") visual = <StacksVisual cta={item.cta} caption={item.caption} />;
  else if (item.id === "reflection") visual = <ReflectionVisual reflection={item} />;
  else if (item.id === "reminders") visual = <RemindersVisual toast={item.toast} reminders={item.reminders} />;

  return (
    <Reveal className="feature-row">
      <div className="feature-row__text">
        <span className="eyebrow">{item.eyebrow}</span>
        <h3 className="feature-row__title">{item.title}</h3>
        <p className="feature-row__desc">{item.desc}</p>
      </div>
      <div className="feature-visual">{visual}</div>
    </Reveal>
  );
}

export default function Features() {
  return (
    <section id="features" className="section">
      <div className="container">
        <SectionHeading eyebrow={features.eyebrow} title={features.title} sub={features.intro} />
      </div>
      <div className="container">
        {features.items.map((item) => (
          <FeatureRow key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
