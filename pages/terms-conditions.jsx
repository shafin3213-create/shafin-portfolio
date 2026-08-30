import Seo from "../components/Seo";
import PageHero from "../components/PageHero";
import { meta, site } from "../components/data";

const blocks = [
  {
    h: "1. Agreement",
    p: "By using this website you agree to these terms. If you don't agree, please stop using the site. These terms may be updated from time to time; the latest version always applies.",
  },
  {
    h: "2. The work",
    p: "We design and build brands, websites and digital products. Every engagement starts with a discovery call and a written proposal — scope, price and timeline agreed up front, so there are no surprises later.",
  },
  {
    h: "3. Quotes & payment",
    p: "Projects are scoped individually and quoted as a fixed price. A deposit is typically due to book the slot, with the balance on completion. Details for your project are set out in the proposal.",
  },
  {
    h: "4. Intellectual property",
    p: "Until a project is paid for in full, the work remains ours. On full payment, the finished deliverables are licensed to you for their intended use. Keep the credit: we like to show what we've made together.",
  },
  {
    h: "5. Your content & conduct",
    p: "You're responsible for the materials you provide and for making sure you have the rights to use them. Don't use the site to break the law or to send anything harmful.",
  },
  {
    h: "6. No warranties",
    p: "The site is provided 'as is', without warranties of any kind, express or implied. While we aim for accuracy, we don't guarantee the site is error-free or always available.",
  },
  {
    h: "7. Limitation of liability",
    p: "To the fullest extent permitted by law, we won't be liable for any indirect or consequential loss arising from your use of the site.",
  },
  {
    h: "8. External links",
    p: "We may link to third-party sites we don't control. We're not responsible for their content or privacy practices — their own terms apply.",
  },
  {
    h: "9. Contact",
    p: `Questions about these terms? Email ${site.email}.`,
  },
];

export default function TermsConditions() {
  return (
    <>
      <Seo {...meta.terms} path="/terms-conditions" />
      <PageHero
        label="Legal"
        title={
          <>
            Terms & <em>conditions</em>
          </>
        }
        intro="The rules of the road for using this site and working with the studio. Written in plain language on purpose."
      />
      <section className="legal section-pad" style={{ paddingTop: "2rem" }}>
        <div className="container">
          {blocks.map((b, i) => (
            <div className="legal__block" key={i}>
              <h2>{b.h}</h2>
              {b.p && <p>{b.p}</p>}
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
