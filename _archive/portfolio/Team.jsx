import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { about } from "./data";

export default function Team() {
  return (
    <section id="team" className="section-pad">
      <div className="container">
        <SectionHeading
          index="02"
          title={
            <>
              Meet the <em>team</em>
            </>
          }
          sub="A small crew, big on craft. Everyone here sweats the details."
        />
        <div className="team-grid">
          {about.team.map((member, i) => (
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
