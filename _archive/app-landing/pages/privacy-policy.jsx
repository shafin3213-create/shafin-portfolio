import Seo from "../components/Seo";
import { meta } from "../components/data";

const blocks = [
  {
    h: "1. Introduction",
    p: "Habitline (\"we\", \"us\") respects your privacy. This policy explains what information the Habitline website and app collect, why, and the choices you have. It applies to the site and app only — not to any external links you follow.",
  },
  {
    h: "2. Information we collect",
    list: [
      "Information you send us directly — e.g. your email address when you subscribe to the newsletter or contact support.",
      "The habit data you create inside the app — habit names, schedules, streaks and check-ins. This is stored securely and only used to power the app for you.",
      "Basic, anonymised analytics — e.g. pages visited, approximate region, device type — if analytics is enabled.",
    ],
  },
  {
    h: "3. How we use it",
    list: [
      "To run the app: sync your habits, schedule reminders and show your streaks and insights.",
      "To respond to support enquiries and improve the product.",
      "To send occasional product updates, only if you've opted in.",
    ],
  },
  {
    h: "4. What we don't do",
    p: "We don't sell, rent or trade your personal data — including your habit history. We don't use invasive advertising trackers. Your habit data belongs to you, and you can export or delete it at any time.",
  },
  {
    h: "5. Cookies",
    p: "The website may use a small number of strictly necessary cookies (for example, to remember preferences). No third-party advertising cookies are set without your explicit consent.",
  },
  {
    h: "6. Data retention & security",
    p: "Account and habit data is kept only as long as your account is active. Reasonable technical and organisational measures protect your data against loss or unauthorised access.",
  },
  {
    h: "7. Your rights",
    p: "Depending on where you live, you may have the right to access, correct or delete the personal data we hold about you, or to object to our processing. To exercise any of these, email us at the address below.",
  },
  {
    h: "8. Contact",
    p: "Questions about this policy? Reach out any time: hello@habitline.app. We'll respond within a few business days.",
  },
];

export default function PrivacyPolicy() {
  return (
    <>
      <Seo {...meta.privacy} path="/privacy-policy" />
      <div className="container legal-hero">
        <span className="eyebrow">Legal</span>
        <h1>Privacy policy</h1>
        <p style={{ color: "var(--muted)", marginTop: "0.8rem", maxWidth: "60ch" }}>
          The short version: we collect very little, we don't sell anything, and your habit data is
          yours.
        </p>
      </div>
      <section className="section">
        <div className="container">
          {blocks.map((b, i) => (
            <div className="legal__block" key={i}>
              <h2>{b.h}</h2>
              {b.p && <p>{b.p}</p>}
              {b.list && (
                <ul>
                  {b.list.map((li, j) => (
                    <li key={j}>{li}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
          <p style={{ marginTop: "3rem", color: "var(--faint)", fontSize: "0.875rem" }}>
            Last updated: August 2026.
          </p>
        </div>
      </section>
    </>
  );
}
