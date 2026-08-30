"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import ResultModal from "./ResultModal";
import { about } from "./data";

const DEBUG = true; // flip to false once the hover bug is found
const debug = (...args) => DEBUG && console.log("[DEBUG]", ...args);

// Animation timeline (ms)
const STAGGER_2 = 350;   // bubble 2 appears
const STAGGER_3 = 600;   // bubble 3 appears
const STAGGER_4 = 850;   // bubble 4 appears
const FADE_OUT = 1400;   // all bubbles start exiting
const UNLOCK = 1600;     // isAnimatingRef released
const COOLDOWN = 3500;   // min gap between replays

/**
 * Interactive stat card for the 2026 SSC result.
 * - Hover: Sequential floating bubbles animation (desktop)
 * - Click/Tap: Opens result modal (all devices)
 * - Keyboard accessible: Enter/Space opens modal, focus ring visible
 * - Respects prefers-reduced-motion
 */
export default function InteractiveStat() {
  const { resultShowcase } = about;
  const [isHovered, setIsHovered] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [bubblesVisible, setBubblesVisible] = useState(
    resultShowcase.bubbles.map(() => false)
  );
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

  // Bubble animation sequence — staggered reveal, then fade out
  const triggerBubbles = useCallback(() => {
    debug("triggerBubbles called", {
      reduce: Boolean(reduce),
      isAnimating: isAnimatingRef.current,
      msSinceLast: Date.now() - lastAnimationTimeRef.current,
    });

    if (reduce) {
      debug("BLOCKED: prefers-reduced-motion is on");
      return;
    }
    if (isAnimatingRef.current) {
      debug("BLOCKED: animation already in progress");
      return;
    }
    const now = Date.now();
    if (now - lastAnimationTimeRef.current < COOLDOWN) {
      debug("BLOCKED: cooldown,", COOLDOWN - (now - lastAnimationTimeRef.current), "ms remaining");
      return;
    }

    lastAnimationTimeRef.current = now;
    isAnimatingRef.current = true;
    debug("PLAYING: bubble sequence starting");

    clearTrackedTimeouts();
    setBubblesVisible(resultShowcase.bubbles.map((_, i) => i === 0));
    trackTimeout(() => {
      debug("stage: bubble 2 visible");
      setBubblesVisible(resultShowcase.bubbles.map((_, i) => i <= 1));
    }, STAGGER_2);
    trackTimeout(() => {
      debug("stage: bubble 3 visible");
      setBubblesVisible(resultShowcase.bubbles.map((_, i) => i <= 2));
    }, STAGGER_3);
    trackTimeout(() => {
      debug("stage: bubble 4 visible");
      setBubblesVisible(resultShowcase.bubbles.map((_, i) => i <= 3));
    }, STAGGER_4);
    trackTimeout(() => {
      debug("stage: fading all bubbles out");
      setBubblesVisible(resultShowcase.bubbles.map(() => false));
    }, FADE_OUT);
    trackTimeout(() => {
      isAnimatingRef.current = false;
      debug("stage: unlocked for next trigger");
    }, UNLOCK);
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
    }, COOLDOWN);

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
      {/* Floating bubbles — positioned absolutely outside document flow */}
      <div className="stat__bubbles" aria-hidden="true">
        <AnimatePresence>
          {bubbles.map(
            (text, i) =>
              bubblesVisible[i] && (
                <motion.div
                  key={`${text}-${i}`}
                  className="stat__bubble"
                  style={{ "--i": i }}
                  initial={{ opacity: 0, y: 8, scale: 0.95 }}
                  animate={{ opacity: 1, y: -24, scale: 1 }}
                  exit={{ opacity: 0, y: -60, x: (i % 2 === 0 ? 120 : -120), scale: 0.8 }}
                  transition={{
                    duration: reduce ? 0.01 : 0.6,
                    ease: [0.22, 1, 0.36, 1],
                    delay: i * 0.1,
                  }}
                  exitTransition={{
                    duration: reduce ? 0.01 : 0.4,
                    ease: [0.4, 0, 0.6, 1],
                  }}
                >
                  {i === 0 ? (
                    <span style={{ color: "var(--gold)" }}>{text}</span>
                  ) : (
                    text
                  )}
                </motion.div>
              )
          )}
        </AnimatePresence>
      </div>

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
        <div className="stat__num">{resultShowcase.year}</div>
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
