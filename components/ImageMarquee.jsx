import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { marqueeImages } from "./data";

const MIN_CARDS = 8; // one set must be wider than the viewport so the loop never shows a gap

function buildSet(list) {
  const out = [];
  while (out.length < MIN_CARDS) out.push(...list);
  return out;
}

export default function ImageMarquee({ speed = 45 }) {
  if (!marqueeImages || marqueeImages.length === 0) return null;

  const base = buildSet(marqueeImages);
  const realCount = marqueeImages.length;

  const renderSet = (hiddenSet, setKey) =>
    base.map((item, i) => {
      const hidden = hiddenSet || i >= realCount;
      const isPlaceholder = !item.src;
      return (
        <figure
          className={`img-marquee__card ${isPlaceholder ? "img-marquee__card--placeholder" : ""}`}
          key={`${setKey}-${i}`}
          aria-hidden={hidden ? "true" : undefined}
          style={
            isPlaceholder
              ? { "--ph-from": item.art.from, "--ph-to": item.art.to }
              : undefined
          }
        >
          {isPlaceholder ? (
            <div className="img-marquee__ph-line" />
          ) : (
            <img
              src={item.src}
              alt={hidden ? "" : item.alt}
              loading="lazy"
              draggable="false"
            />
          )}
          {item.caption ? (
            <figcaption className="img-marquee__caption">{item.caption}</figcaption>
          ) : null}
        </figure>
      );
    });

  return (
    <section className="section-pad img-marquee-section" aria-label="Photo gallery">
      <div className="container">
        <Reveal>
          <SectionHeading
            index=""
            title={
              <>
                Moments <em>captured</em>
              </>
            }
            sub="A few frames from the journey — learning, building, showing up."
          />
        </Reveal>
      </div>

      <div className="img-marquee" style={{ "--marquee-speed": `${speed}s` }}>
        <div className="img-marquee__track">
          {renderSet(false, "a")}
          {renderSet(true, "b")}
        </div>
      </div>
    </section>
  );
}