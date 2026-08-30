import { useState } from "react";
import { site } from "./data";

function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path
        d="M1 11L11 1M11 1H3M11 1V9"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
    </svg>
  );
}

const budgets = ["Under $2k", "$2k – $5k", "$5k – $12k", "$12k+"];

/**
 * Static contact form — no backend wired up yet. On submit it shows a
 * confirmation and offers a mailto fallback. Swap the placeholder handler
 * for your own endpoint / form service whenever you're ready.
 */
export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", budget: budgets[1], message: "" });

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(
    `Project inquiry from ${form.name || "your site"}`
  )}&body=${encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)}`;

  if (sent) {
    return (
      <div className="form" role="status">
        <h3 style={{ fontSize: "1.6rem", fontWeight: 800, letterSpacing: "-0.01em" }}>
          Thanks{form.name ? `, ${form.name.split(" ")[0]}` : ""}! 🙌
        </h3>
        <p style={{ color: "var(--ink-soft)" }}>
          Your message is ready to go. Since there's no backend wired up yet, hit the button below
          to send it straight to my inbox — or just email{" "}
          <a href={`mailto:${site.email}`} style={{ textDecoration: "underline" }}>
            {site.email}
          </a>
          .
        </p>
        <div>
          <a className="btn btn--gold" href={mailto}>
            Send email
            <span className="arr">
              <Arrow />
            </span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={submit}>
      <div className="form__field">
        <label htmlFor="cf-name">Your name</label>
        <input id="cf-name" name="name" required autoComplete="name" value={form.name} onChange={update("name")} placeholder="Jane Doe" />
      </div>

      <div className="form__field">
        <label htmlFor="cf-email">Email</label>
        <input id="cf-email" name="email" type="email" required autoComplete="email" value={form.email} onChange={update("email")} placeholder="jane@company.com" />
      </div>

      <div className="form__field">
        <label htmlFor="cf-budget">Budget</label>
        <select id="cf-budget" name="budget" value={form.budget} onChange={update("budget")}>
          {budgets.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
      </div>

      <div className="form__field">
        <label htmlFor="cf-message">Tell me about your project</label>
        <textarea id="cf-message" name="message" required value={form.message} onChange={update("message")} placeholder="What are you building, and what does success look like?" />
      </div>

      <div>
        <button type="submit" className="btn btn--gold">
          Send inquiry
          <span className="arr">
            <Arrow />
          </span>
        </button>
        <p className="form__note" style={{ marginTop: "0.9rem" }}>
          I usually reply within one business day.
        </p>
      </div>
    </form>
  );
}
