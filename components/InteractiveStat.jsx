"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import ResultModal from "./ResultModal";

const DEBUG = true; // flip to false once the hover bug is found
const debug = (...args) => DEBUG && console.log("[DEBUG]", ...args);

// Animation timeline (ms)
const HOLD = 550;  // ms a bubble stays visible (enter + hold) before its exit begins
const EXIT = 350;  // ms exit animation duration
const GAP = 180;   // ms pause after one bubble fully exits before the next appears
const STEP = HOLD + EXIT + GAP;
const UNLOCK = 2000; // ms before re-trigger allowed (total animation duration + buffer)

/**
 * Interactive stat card for any showcase (SSC, Top 3, etc.).
 * - Hover: Sequential floating bubbles animation (desktop)
 * - Click/Tap: Opens result modal (all devices)
 * - Keyboard accessible: Enter/Space opens modal, focus ring visible
 * - Respects prefers-reduced-motion
 */
export default function InteractiveStat({ showcase }) {
  const resultShowcase = showcase;
  const [isHovered, setIsHovered] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeBubbleIndex, setActiveBubbleIndex] = useState(null);
  const [cardRect, setCardRect] = useState(null); // captured rect for modal origin animation
  const reduce = useReducedMotion();

  const cardRef = useRef(null);
  const replayIntervalRef = useRef(null);
  const timeoutsRef = useRef([]);
  const isAnimatingRef = useRef(false);
  const lastAnimationTimeRef = useRef(0);

  const clearTrackedTimeouts = useCallback(() => {
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];
  }, []);

  const trackTimeout = useCallback((fn, ms) => {
    timeoutsRef.current.push(setTimeout(fn, ms));
  }, []);

  // Bubble animation sequence — one-at-a-time: fade in, hold, fade out, then next
  const triggerBubbles = useCallback(() => {
    const bubbles = resultShowcase.bubbles;
    if (!bubbles || bubbles.length === 0) {
      debug("BLOCKED: no bubbles configured for this showcase");
      return;
    }
    debug("triggerBubbles called", {
      reduce: Boolean(reduce),
      isAnimating: isAnimatingRef.current,
      msSinceLast: Date.now() - lastAnimationTimeRef.current,
    });

    if (reduce) {
      debug("BLOCKED: prefers-reduced-motion on");
      return;
    }
    if (isAnimatingRef.current) {
      debug("BLOCKED: animation already in progress");
      return;
    }
    const now = Date.now();
    if (now - lastAnimationTimeRef.current < UNLOCK) {
      debug("BLOCKED: cooldown,", UNLOCK - (now - lastAnimationTimeRef.current), "ms remaining");
      return;
    }

    lastAnimationTimeRef.current = now;
    isAnimatingRef.current = true;
    debug("PLAYING: sequential bubble animation starting");

    clearTrackedTimeouts();

    bubbles.forEach((_, i) => {
      trackTimeout(() => {
        debug("stage: bubble", i, "appearing");
        setActiveBubbleIndex(i);
      }, i * STEP);
      trackTimeout(() => {
        debug("stage: bubble", i, "exiting");
        setActiveBubbleIndex((current) => (current === i ? null : current));
      }, i * STEP + HOLD);
    });

    const totalDuration = bubbles.length * STEP;
    trackTimeout(() => {
      isAnimatingRef.current = false;
      debug("stage: unlocked for next trigger");
    }, totalDuration + 100);
  }, [reduce, clearTrackedTimeouts, trackTimeout, resultShowcase.bubbles]);

  // Hover handlers — desktop only
  const handleMouseEnter = useCallback(() => {
    debug("mouseEnter on card");
    if (reduce) return;
    setIsHovered(true);
    triggerBubbles();
  }, [reduce, triggerBubbles]);

  const handleMouseLeave = useCallback(() => {
    debug("mouseLeave on card");
    setIsHovered(false);
  }, []);

  // Focus handler for keyboard accessibility
  const handleFocus = useCallback(() => {
    debug("focus on stat content");
    if (reduce) return;
    triggerBubbles();
  }, [reduce, triggerBubbles]);

  // Click handler — open modal (all devices)
  const handleClick = useCallback(() => {
    debug("click -> opening modal");
    // Capture the card's viewport position before opening modal
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      setCardRect({
        x: rect.left + rect.width / 2, // center X
        y: rect.top + rect.height / 2, // center Y
        width: rect.width,
        height: rect.height,
      });
    }
    setIsModalOpen(true);
  }, []);

  // Keyboard handler — Enter/Space opens modal
  const handleKeyDown = useCallback((e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      debug("keyboard", e.key, "-> opening modal");
      // Capture the card's viewport position before opening modal
      if (cardRef.current) {
        const rect = cardRef.current.getBoundingClientRect();
        setCardRect({
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2,
          width: rect.width,
          height: rect.height,
        });
      }
      setIsModalOpen(true);
    }
  }, []);

  // Touch handler — mobile: bubbles fire once, modal still opens on tap
  const handleTouchStart = useCallback(() => {
    debug("touchStart on stat content");
    if (reduce) return;
    triggerBubbles();
    // Also capture card rect for modal animation (in case tap opens modal)
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      setCardRect({
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
        width: rect.width,
        height: rect.height,
      });
    }
  }, [reduce, triggerBubbles]);

  // Auto-replay bubbles while hovered (with cooldown)
  useEffect(() => {
    if (!isHovered || reduce) return;

    debug("hover-replay interval armed");
    replayIntervalRef.current = setInterval(() => {
      if (!isAnimatingRef.current) {
        debug("replay tick -> triggering");
        triggerBubbles();
      }
    }, UNLOCK);

    return () => {
      clearInterval(replayIntervalRef.current);
      debug("hover-replay interval cleared");
    };
  }, [isHovered, reduce, triggerBubbles]);

  // Cleanup on unmount
  useEffect(() => {
    debug("mounted");
    return () => {
      clearInterval(replayIntervalRef.current);
      clearTrackedTimeouts();
      debug("unmounted, all timers cleared");
    };
  }, [clearTrackedTimeouts]);

  const { bubbles, image, alt, title, label } = resultShowcase;

  return (
    <div
      className="stat stat--interactive"
      ref={cardRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Floating bubbles — positioned absolutely outside document flow, one at a time */}
      {bubbles && bubbles.length > 0 && (
        <div className="stat__bubbles" aria-hidden="true">
          <AnimatePresence mode="wait">
            {activeBubbleIndex !== null && (
              <motion.div
                key={activeBubbleIndex}
                className="stat__bubble"
                initial={{ opacity: 0, y: 10, scale: 0.92 }}
                animate={{ opacity: 1, y: -26, scale: 1 }}
                exit={{ opacity: 0, y: -48, scale: 0.94 }}
                transition={{
                  duration: reduce ? 0.01 : 0.4,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {activeBubbleIndex === 0 ? (
                  <span style={{ color: "var(--gold)" }}>{bubbles[activeBubbleIndex]}</span>
                ) : (
                  bubbles[activeBubbleIndex]
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* Main stat content */}
      <div
        className="stat__content"
        onFocus={handleFocus}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        onTouchStart={handleTouchStart}
        tabIndex={0}
        role="button"
        aria-label={`View ${title} academic result`}
        aria-expanded={isModalOpen}
        aria-haspopup="dialog"
      >
        <div className="stat__num">{resultShowcase.value}</div>
        <div className="stat__label">{label}</div>
      </div>

      {/* Result Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <ResultModal
            onClose={() => setIsModalOpen(false)}
            image={image}
            alt={alt}
            title={title}
            cardRect={cardRect}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
