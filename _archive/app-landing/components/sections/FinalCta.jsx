import { finalCta } from "../data";
import AppStoreButtons from "../AppStoreButtons";
import Reveal from "../Reveal";

/** Deterministic QR-style placeholder so the CTA needs no external asset. */
function QRCode() {
  const size = 29;
  const cells = [];
  const inFinder = (x, y) => (x <= 7 && y <= 7) || (x >= 21 && y <= 7) || (x <= 7 && y >= 21);

  const finder = (cx, cy) => {
    for (let dx = -4; dx <= 4; dx++) {
      for (let dy = -4; dy <= 4; dy++) {
        const d = Math.max(Math.abs(dx), Math.abs(dy));
        if (d >= 2 && d <= 3) cells.push(`${cx + dx},${cy + dy}`);
        if (d === 0) cells.push(`${cx + dx},${cy + dy}`);
      }
    }
  };
  finder(3, 3);
  finder(3, size - 4);
  finder(size - 4, 3);

  let seed = 7;
  const rand = () => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed / 2147483648;
  };
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (inFinder(x, y)) continue;
      if (rand() > 0.5) cells.push(`${x},${y}`);
    }
  }

  return (
    <svg viewBox="0 0 29 29" fill="#171717" role="img" aria-label="Habitline download QR code">
      {cells.map((c) => {
        const [x, y] = c.split(",").map(Number);
        return <rect key={c} x={x} y={y} width="1" height="1" />;
      })}
    </svg>
  );
}

export default function FinalCta() {
  return (
    <section id="apps" className="section finalcta">
      <div className="container">
        <Reveal>
          <span className="eyebrow">{finalCta.eyebrow}</span>
          <h2 className="finalcta__title">{finalCta.title}</h2>
          <p className="finalcta__subtitle">{finalCta.subtitle}</p>
          <div className="finalcta__apps">
            <AppStoreButtons />
          </div>
        </Reveal>

        <Reveal className="finalcta__qr" delay={0.1}>
          <div className="cloud cloud--green" style={{ top: "-120px", left: "-80px", width: 320, height: 320 }} aria-hidden="true" />
          <div className="qr-card">
            <QRCode />
            <div className="qr-card__label">{finalCta.qrLabel}</div>
          </div>
          <div className="finalcta__qr-text">
            <h3>Scan to start today</h3>
            <p>Point your camera at the code to grab Habitline for iPhone or Android.</p>
            <div className="finalcta__apps finalcta__apps--small">
              <AppStoreButtons />
            </div>
          </div>
          <div className="finalcta__phone" aria-hidden="true">
            <div className="phone">
              <div className="phone__notch" />
              <div className="phone__screen smartassist__app-bg">
                <svg width="110" height="110" viewBox="0 0 24 24" fill="none" stroke="rgba(127,184,154,0.55)" strokeWidth="1" aria-hidden="true">
                  <path d="M12 3l1.9 5.8L20 10.7l-5.5 2.3L13 19l-1-6.2L6.5 10l5-1.2L12 3z" />
                </svg>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
