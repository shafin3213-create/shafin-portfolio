import Seo from "../components/Seo";
import PageHero from "../components/PageHero";
import { meta, site } from "../components/data";

const blocks = [
  {
    h: "1. Introduction",
    p: "Shafin (\"we\", \"us\") is a design & development studio. This policy explains what information this website collects, why, and the choices you have. It applies to this site only — not to any external links you follow.",
  },
  {
    h: "2. Information we collect",
    list: [
      "Information you send us directly — e.g. your name, email and message when you use the contact form or email us about a project.",
      "Basic, anonymised analytics — e.g. pages visited, approximate region, device type — if analytics is enabled.",
    ],
  },
  {
    h: "3. How we use it",
    list: [
      "To respond to project enquiries and prepare proposals and quotes.",
      "To improve the site and the work we ship.",
      "To keep in touch about ongoing projects — only when it's relevant to you.",
    ],
  },
  {
    h: "4. What we don't do",
    p: "We don't sell, rent or trade your personal data. We don't use invasive advertising trackers. Anything you share about a project stays between us unless you say otherwise.",
  },
  {
    h: "5. Cookies",
    p: "The site may use a small number of strictly necessary cookies (for example, to remember preferences). No third-party advertising cookies are set without your explicit consent.",
  },
  {
    h: "6. Data retention & security",
    p: "Enquiry and project correspondence is kept only as long as needed to serve you. Reasonable technical and organisational measures protect your data against loss or unauthorised access.",
  },
  {
    h: "7. Your rights",
    p: "Depending on where you live, you may have the right to access, correct or delete the personal data we hold about you, or to object to our processing. To exercise any of these, email us at the address below.",
  },
  {
    h: "8. Contact",
    p: `Questions about this policy? Reach out any time at ${site.email}. We'll respond within a few business days.`,
  },
];

export default function PrivacyPolicy() {
  return (
    <>
      <Seo {...meta.privacy} path="/privacy-policy" />
      <PageHero
        label="Legal"
        title={
          <>
            Privacy <em>policy</em>
          </>
        }
        intro="The short version: we collect very little, we don't sell anything, and anything you share about a project stays with us."
      />
      <section className="legal section-pad" style={{ paddingTop: "2rem" }}>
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
          <p style={{ marginTop: "3rem", color: "var(--ink-faint)", fontSize: "0.875rem" }}>
            Last updated: August 2026.
          </p>
        </div>
      </section>
    </>
  );
}
