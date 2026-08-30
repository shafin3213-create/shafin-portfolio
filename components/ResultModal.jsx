"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";

/**
 * Premium modal for displaying the SSC 2026 result image.
 * - iOS-style "grow from card" animation: modal expands from the card's position
 * - Respects prefers-reduced-motion (falls back to simple fade)
 * - Focus trap: focus cycles within modal
 * - Escape key closes
 * - Backdrop click closes (but clicking image does NOT close)
 * - Body scroll lock while open
 * - Accessible: role="dialog", aria-modal="true", aria-labelledby
 *
 * Note: AnimatePresence must wrap this component in the parent (InteractiveStat)
 * for exit animations to work properly.
 */
export default function ResultModal({ onClose, image, alt, title, cardRect }) {
  const modalRef = useRef(null);
  const previousActiveElement = useRef(null);
  const focusableElementsRef = useRef([]);
  const reduce = useReducedMotion();

  // Spring configuration matching the site's --ease feel (similar to CustomCursor: stiffness 350, damping 32)
  const springTransition = { type: "spring", stiffness: 300, damping: 28 };

  // Calculate initial transform to position modal at card's location
  const getInitialTransform = () => {
    if (!cardRect || reduce || typeof window === "undefined") {
      return { opacity: 0, y: 16, scale: 0.98 };
    }

    // Viewport center
    const viewportCenterX = window.innerWidth / 2;
    const viewportCenterY = window.innerHeight / 2;

    // Offset from viewport center to card center
    const offsetX = cardRect.x - viewportCenterX;
    const offsetY = cardRect.y - viewportCenterY;

    // Initial scale based on card size relative to modal's final size
    // Modal max-width is 720px, so scale down proportionally
    const modalMaxWidth = 720;
    const initialScale = Math.min(cardRect.width / modalMaxWidth, 0.3);

    return {
      opacity: 0,
      x: offsetX,
      y: offsetY,
      scale: initialScale,
    };
  };

  // Focus trap and keyboard handling
  useEffect(() => {
    // Store previously focused element to restore on close
    previousActiveElement.current = document.activeElement;

    // Prevent body scroll
    document.body.style.overflow = "hidden";

    // Collect focusable elements inside modal for focus trap
    const modal = modalRef.current;
    if (modal) {
      focusableElementsRef.current = Array.from(
        modal.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        )
      );
    }

    // Focus the close button
    const closeBtn = modalRef.current?.querySelector("[data-close-btn]");
    closeBtn?.focus();

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }

      // Tab trapping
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
      // Restore body scroll
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
      // Restore focus to triggering element
      previousActiveElement.current?.focus?.();
    };
  }, [onClose]);

  const initialTransform = getInitialTransform();

  return (
    <motion.div
      className="result-modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="result-modal-title"
    >
      <motion.div
        ref={modalRef}
        className="result-modal"
        initial={initialTransform}
        animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
        exit={initialTransform}
        transition={reduce ? { duration: 0.01, ease: "linear" } : springTransition}
        onClick={(e) => e.stopPropagation()}
      >
        <header className="result-modal__header">
          <div className="result-modal__titles">
            <span className="result-modal__eyebrow">Academic Result</span>
            <h2 id="result-modal-title" className="result-modal__title">
              {title}
            </h2>
          </div>
          <button
            data-close-btn
            className="result-modal__close"
            onClick={onClose}
            aria-label="Close result modal"
          >
            <X size={20} />
          </button>
        </header>

        <div className="result-modal__content">
          <img
            src={image}
            alt={alt}
            className="result-modal__image"
            loading="lazy"
          />
        </div>
      </motion.div>
    </motion.div>
  );
}