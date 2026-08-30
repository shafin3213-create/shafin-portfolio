import Link from "next/link";
import { useState } from "react";
import { site, footer } from "./data";
import { Check } from "lucide-react";
import Icon from "./icons";

export default function Footer() {
  const [subscribed, setSubscribed] = useState(false);
  const [email, setEmail] = useState("");

  const subscribe = (e) => {
    e.preventDefault();
    if (email.trim()) setSubscribed(true);
  };

  return (
    <footer className="footer">
      <div className="cloud cloud--green" style={{ top: "-120px", right: "-80px", width: 380, height: 380 }} aria-hidden="true" />
      <div className="container">
        <div className="footer__top">
          <div>
            <div className="footer__brand">
              <span className="nav__logo-mark">
                <Check size={16} strokeWidth={3} />
              </span>
              {site.name}
            </div>
            <p className="footer__blurb">{footer.blurb}</p>
            {!subscribed ? (
              <form className="footer__newsletter" onSubmit={subscribe}>
                <label className="sr-only" htmlFor="nl-email">
                  Email address
                </label>
                <input
                  id="nl-email"
                  type="email"
                  required
                  placeholder="you@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button className="footer__subscribe" type="submit">
                  Subscribe
                </button>
              </form>
            ) : (
              <p style={{ marginTop: "1.4rem", color: "var(--green-deep)", fontWeight: 600 }}>
                You're on the list — welcome aboard! ✓
              </p>
            )}
            <p style={{ marginTop: "0.6rem", fontSize: "0.8125rem", color: "var(--faint)" }}>
              {site.newsletter}
            </p>
          </div>

          {footer.columns.map((col) => (
            <div key={col.heading}>
              <div className="footer__heading">{col.heading}</div>
              <ul className="footer__links">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer__bottom">
          <span>{site.credit}</span>
          <div className="footer__socials">
            {site.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}>
                <Icon name={s.icon} size={18} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
