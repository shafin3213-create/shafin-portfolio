/**
 * Placeholder project artwork — a data-driven gradient with a large serif
 * glyph, film-grain and a subtle scanline. Swappable for real imagery
 * later by replacing <ProjectVisual> with an <img>.
 */
export default function ProjectVisual({ project }) {
  const { art } = project;

  return (
    <div
      className="project-card__visual"
      role="img"
      aria-label={`Abstract artwork for ${project.title}`}
      style={{ background: `linear-gradient(135deg, ${art.from} 0%, ${art.to} 100%)` }}
    >
      <div className="pv-line" aria-hidden="true" />
      <span className="pv-glyph" aria-hidden="true">
        {art.glyph}
      </span>
      <span className="pv-tag">{project.category}</span>
      <svg className="pv-grain" aria-hidden="true">
        <filter id={`noise-${project.id}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#noise-${project.id})`} />
      </svg>
    </div>
  );
}
