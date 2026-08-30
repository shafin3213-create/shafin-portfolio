import Seo from "../components/Seo";
import { meta } from "../components/data";

const blocks = [
  {
    h: "1. Agreement",
    p: "By using Habitline you agree to these terms. If you don't agree, please stop using the site and app. These terms may be updated from time to time; the latest version always applies.",
  },
  {
    h: "2. Using the app",
    p: "Habitline helps you track habits and build routines. You're responsible for your own schedule and decisions — the app provides structure and reminders, not medical or professional advice. Don't rely on it for anything that could put your health or safety at risk.",
  },
  {
    h: "3. Your data",
    p: "You own the habit data you create. You can delete your account and its data at any time. We process your data only as described in the Privacy Policy.",
  },
  {
    h: "4. Subscriptions",
    p: "The core tracker is free. Habitline Premium is billed on the plan you choose and renews automatically until cancelled. You can cancel anytime from your app store settings; refunds follow the app store's policy.",
  },
  {
    h: "5. No warranties",
    p: "The app and site are provided 'as is', without warranties of any kind, express or implied. While we aim for accuracy, we don't guarantee the app is error-free or always available.",
  },
  {
    h: "6. Limitation of liability",
    p: "To the fullest extent permitted by law, we won't be liable for any indirect or consequential loss arising from your use of Habitline, including loss of data, streaks or profits.",
  },
  {
    h: "7. External links",
    p: "We may link to third-party sites we don't control. We're not responsible for their content or privacy practices — their own terms apply.",
  },
  {
    h: "8. Contact",
    p: "Questions about these terms? Email hello@habitline.app.",
  },
];

export default function TermsConditions() {
  return (
    <>
      <Seo {...meta.terms} path="/terms-conditions" />
      <div className="container legal-hero">
        <span className="eyebrow">Legal</span>
        <h1>Terms &amp; conditions</h1>
        <p style={{ color: "var(--muted)", marginTop: "0.8rem", maxWidth: "60ch" }}>
          The rules of the road for using Habitline. Written in plain language on purpose.
        </p>
      </div>
      <section className="section">
        <div className="container">
          {blocks.map((b, i) => (
            <div className="legal__block" key={i}>
              <h2>{b.h}</h2>
              <p>{b.p}</p>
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
