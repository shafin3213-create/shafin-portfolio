import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { about } from "./data";

/** Certifications & mentorship — cards showing credentials and mentors. */
export default function Credentials() {
  return (
    <section id="credentials" className="section-pad">
      <div className="container">
        <SectionHeading
          index="05"
          title={
            <>
              Certifications & <em>mentorship</em>
            </>
          }
          sub="Credentialed, mentored and always learning — from Canva to Max Business School."
        />
        <div className="team-grid">
          {about.credentials.map((member, i) => (
            <Reveal key={member.name} delay={i * 0.1}>
              <article className="team-card" data-cursor>
                <span
                  className="team-card__avatar"
                  style={{ background: member.color }}
                  aria-hidden="true"
                >
                  {member.initials}
                </span>
                <h3 className="team-card__name">{member.name}</h3>
                <p className="team-card__role">{member.role}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
