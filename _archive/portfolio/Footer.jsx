import Link from "next/link";
import { site } from "./data";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div>
            <div className="footer__brand">
              {site.name}
              <em>®</em>
            </div>
            <p className="footer__blurb">
              {site.tagline}. Crafting brands, websites and products with intent — {site.established} to
              today.
            </p>
          </div>

          <div>
            <div className="footer__heading">Explore</div>
            <ul className="footer__links">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/projects">Projects</Link>
              </li>
              <li>
                <Link href="/about">About</Link>
              </li>
              <li>
                <Link href="/get-started">Get Started</Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="footer__heading">Contact</div>
            <ul className="footer__links footer__contact">
              <li>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              <li>{site.location}</li>
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            © {site.established} {site.name}. All rights reserved.
          </span>
          <span>
            <Link href="/privacy-policy" style={{ marginRight: "1.2rem" }}>
              Privacy
            </Link>
            <Link href="/terms-conditions">Terms</Link>
          </span>
        </div>

        <div className="footer__watermark" aria-hidden="true">
          {site.name}®
        </div>
      </div>
    </footer>
  );
}
