/**
 * Project artwork. Renders a real image when `project.image` is present;
 * otherwise falls back to a data-driven gradient with a large serif glyph,
 * film-grain and a subtle scanline (placeholder behavior, unchanged).
 * If `project.video` is present, surfaces a dedicated video showcase badge.
 */
export default function ProjectVisual({ project }) {
  const { art } = project;
  const hasImage = Boolean(project.image);
  const hasVideo = Boolean(project.video);
  const variantClass = project.variant ? ` pv-image-frame--${project.variant}` : "";
  const badgeVariantClass = project.variant ? ` pv-video-icon--${project.variant}` : "";

  return (
    <div
      className="project-card__visual"
      role="img"
      aria-label={hasImage ? project.title : `Abstract artwork for ${project.title}`}
      style={hasImage ? undefined : { background: `linear-gradient(135deg, ${art.from} 0%, ${art.to} 100%)` }}
    >
      {hasImage && (
        <div className={`pv-image-frame${variantClass}`}>
          <img
            src={project.image}
            alt={project.title}
            className="pv-image"
            loading="lazy"
          />
        </div>
      )}
      {!hasImage && <div className="pv-line" aria-hidden="true" />}
      {!hasImage && (
        <span className="pv-glyph" aria-hidden="true">
          {art.glyph}
        </span>
      )}
      <span className="pv-tag">{project.category}</span>

      {/* External Link Icon */}
      {hasImage && project.external && (
        <span className="pv-external-icon" aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 12 12" fill="none">
            <path d="M1 11L11 1M11 1H3M11 1V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
          </svg>
        </span>
      )}

      {/* Video Badge */}
      {hasVideo && (
        <span className={`pv-video-icon${badgeVariantClass}`} aria-hidden="true">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
            <polygon points="5 3 19 12 5 21 5 3" />
          </svg>
          <span>Watch</span>
        </span>
      )}

      {/* Duration Badge */}
      {hasVideo && project.durationLabel && (
        <span className="pv-duration" aria-hidden="true">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
            <polygon points="5 3 19 12 5 21 5 3" />
          </svg>
          <span>{project.durationLabel}</span>
        </span>
      )}

      {!hasImage && (
        <svg className="pv-grain" aria-hidden="true">
          <filter id={`noise-${project.id}`}>
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter={`url(#noise-${project.id})`} />
        </svg>
      )}
    </div>
  );
}
