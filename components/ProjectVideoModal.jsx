"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { X, Volume2, ShieldCheck, Cpu, Palette, ShoppingBag, ShoppingCart, ExternalLink } from "lucide-react";

const HIGHLIGHT_ICONS = {
  shield: ShieldCheck,
  cpu: Cpu,
  volume: Volume2,
  palette: Palette,
  "shopping-bag": ShoppingBag,
  "shopping-cart": ShoppingCart,
};

const FALLBACK_HIGHLIGHTS = [
  { icon: "shield", title: "100% Offline & Private", sub: "Zero cloud calls, no data leaks" },
  { icon: "cpu", title: "Ryzen 5 5600GT Execution", sub: "CPU-only multi-threaded inference" },
  { icon: "volume", title: "Full Speech Loop", sub: "Whisper.cpp + Llama 3.2 + Piper TTS" },
];

/**
 * Premium video modal for project showcase videos.
 * - Supports portrait/vertical videos (9:16) cleanly within viewport limits
 * - Auto-plays when opened, pauses and resets when closed
 * - Escape key closes
 * - Backdrop click closes
 * - Focus trap & body scroll lock
 * - Accessible: role="dialog", aria-modal="true"
 */
export default function ProjectVideoModal({ project, onClose }) {
  const modalRef = useRef(null);
  const videoRef = useRef(null);
  const previousActiveElement = useRef(null);
  const focusableElementsRef = useRef([]);
  const reduce = useReducedMotion();

  useEffect(() => {
    previousActiveElement.current = document.activeElement;
    document.body.style.overflow = "hidden";

    const modal = modalRef.current;
    if (modal) {
      focusableElementsRef.current = Array.from(
        modal.querySelectorAll(
          'button, [href], input, select, textarea, video, [tabindex]:not([tabindex="-1"])'
        )
      );
    }

    const closeBtn = modalRef.current?.querySelector("[data-close-btn]");
    closeBtn?.focus();

    // Auto-play video on mount
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch((err) => {
        console.warn("Video auto-play prevented:", err);
      });
    }

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }

      if (e.key === "Tab" && focusableElementsRef.current.length > 0) {
        const first = focusableElementsRef.current[0];
        const last = focusableElementsRef.current[focusableElementsRef.current.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
      if (videoRef.current) {
        videoRef.current.pause();
      }
      previousActiveElement.current?.focus?.();
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <motion.div
      className="project-video-modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
    >
      <motion.div
        ref={modalRef}
        className={`project-video-modal${
          project.variant ? ` project-video-modal--${project.variant}` : ""
        }`}
        initial={{ opacity: 0, y: 20, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.96 }}
        transition={reduce ? { duration: 0.01 } : { type: "spring", stiffness: 320, damping: 30 }}
        onClick={(e) => e.stopPropagation()}
      >
        <header className="project-video-modal__header">
          <div className="project-video-modal__titles">
            <span className="project-video-modal__eyebrow">
              {project.category} · Video Showcase
            </span>
            <h2 id="video-modal-title" className="project-video-modal__title">
              {project.title}
            </h2>
          </div>
          <button
            data-close-btn
            className="project-video-modal__close"
            onClick={onClose}
            aria-label="Close video player"
          >
            <X size={20} />
          </button>
        </header>

        <div className="project-video-modal__body">
          <div className="project-video-modal__player-frame">
            <video
              ref={videoRef}
              src={project.video}
              poster={project.image}
              controls
              playsInline
              className="project-video-modal__video"
            />
          </div>

          <div className="project-video-modal__sidebar">
            <div className="pvm-meta-group">
              <span className="pvm-meta-label">Project Overview</span>
              <p className="pvm-meta-desc">{project.description}</p>
              {project.href && (
                <a
                  className="pvm-site-link"
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${project.hrefLabel || "Visit website"} — opens in a new tab`}
                >
                  <ExternalLink size={14} className="pvm-site-link__icon" />
                  <span>{project.hrefLabel || project.href}</span>
                  <span className="pvm-site-link__url">
                    {project.href.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                  </span>
                </a>
              )}
            </div>

            <div className="pvm-highlights">
              {(project.highlights?.length ? project.highlights : FALLBACK_HIGHLIGHTS).map((h) => {
                const Icon = HIGHLIGHT_ICONS[h.icon] || ShieldCheck;
                return (
                  <div className="pvm-highlight-item" key={h.title}>
                    <Icon size={18} className="pvm-icon" />
                    <div>
                      <strong>{h.title}</strong>
                      <span>{h.sub}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pvm-footer-badge">
              <span>Duration: {project.durationLabel || "01:02"}</span>
              <span>{project.videoMeta || "1080p 30fps"}</span>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
