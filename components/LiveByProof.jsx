"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Film, ChevronLeft, ChevronRight } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { liveByProof } from "./data";

/**
 * Proof in Motion — horizontal video showcase.
 * Each slot shows a video (or placeholder) in a scrollable row.
 * Slot count is derived from liveByProof.length in components/data.js.
 */

const CARD_MIN_WIDTH = 200;
const CARD_MAX_WIDTH = 280;
const SCROLL_STEP = 300;

function VideoCard({ item, isActive, onPlay, isPlaying, onPause }) {
  const videoRef = useRef(null);
  const [status, setStatus] = useState("empty"); // empty | poster | video | error
  const [imgError, setImgError] = useState(false);

  // Determine initial status
  useEffect(() => {
    setStatus("empty");
    setImgError(false);
  }, [item.posterSrc, item.videoSrc]);

  // Fullscreen detection — hide custom cursor while this video is fullscreen
  useEffect(() => {
    const handleFullscreenChange = () => {
      if (document.fullscreenElement === videoRef.current) {
        document.documentElement.classList.remove("custom-cursor");
      } else if (!document.fullscreenElement) {
        document.documentElement.classList.add("custom-cursor");
      }
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    // Check on mount in case it's already fullscreen
    if (document.fullscreenElement === videoRef.current) {
      document.documentElement.classList.remove("custom-cursor");
    }
    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
      // Restore on unmount in case we exit while this card is gone
      if (!document.fullscreenElement) {
        document.documentElement.classList.add("custom-cursor");
      }
    };
  }, []);

  // Handle poster load attempt
  const handlePosterLoad = useCallback(() => {
    setStatus((prev) => (prev === "empty" ? "poster" : prev));
  }, []);

  // Handle video error — fallback to poster or empty
  const handleVideoError = useCallback(() => {
    setStatus((prev) => {
      if (prev === "poster" || prev === "video") return "poster";
      return "empty";
    });
  }, []);

  // Handle image error
  const handleImgError = useCallback(() => {
    setImgError(true);
  }, []);

  // Handle play button click
  const handlePlay = useCallback(() => {
    if (!videoRef.current) return;
    onPlay(item.id, videoRef.current);
  }, [item.id, onPlay]);

  // Handle pause
  const handlePause = useCallback(() => {
    onPause(item.id);
  }, [item.id, onPause]);

  // Pause when not active
  useEffect(() => {
    if (videoRef.current && !isPlaying && videoRef.current.paused === false) {
      videoRef.current.pause();
    }
  }, [isPlaying]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (videoRef.current) {
        videoRef.current.pause();
      }
    };
  }, []);

  return (
    <div
      className={`proof-card ${isActive ? "proof-card--active" : ""} ${isPlaying ? "proof-card--playing" : ""} ${status === "empty" ? "proof-card--empty" : ""}`}
      data-cursor
      data-empty={status === "empty" ? "true" : undefined}
    >
      <div
        className="proof-card__media"
        role="button"
        tabIndex={0}
        aria-label={`Play video ${item.id} of ${liveByProof.length}`}
        onClick={handlePlay}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handlePlay();
          }
        }}
      >
        {/* Poster / thumbnail */}
        <img
          src={item.posterSrc}
          alt={`Video ${item.id} of ${liveByProof.length}`}
          className={`proof-card__poster ${status === "video" ? "proof-card__poster--hidden" : ""}`}
          onLoad={handlePosterLoad}
          onError={handleImgError}
        />

        {/* Video element (hidden until played, shows native controls when visible) */}
        <video
          ref={videoRef}
          className={`proof-card__video ${status === "video" ? "proof-card__video--visible" : ""}`}
          src={item.videoSrc}
          playsInline
          controls
          preload="none"
          onError={handleVideoError}
          onPlay={() => setStatus("video")}
          onPause={handlePause}
          poster={item.posterSrc}
        />

        {/* Placeholder — only when there is genuinely NO poster src */}
        {!item.posterSrc && (
          <div className="proof-card__placeholder">
            <Film size={32} strokeWidth={1.5} aria-hidden="true" />
            <span className="proof-card__placeholder-text">Coming soon</span>
          </div>
        )}

        {/* (Removed: frost veil was covering thumbnails. Cards rely on poster + hover state instead.) */}

        {/* Play button overlay (when paused and has poster) */}
        {(status === "poster" || status === "empty") && (
          <button
            className="proof-card__play"
            onClick={handlePlay}
            aria-label={`Play video ${item.id} of ${liveByProof.length}`}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M8 5.14v13.72c0 .94 1.04 1.52 1.84 1l10.24-6.86c.8-.54.8-1.74 0-2.28L9.84 4.14c-.8-.52-1.84.06-1.84 1z"
                fill="currentColor"
              />
            </svg>
          </button>
        )}

        {/* Caption (if any) */}
        {item.caption && (
          <div className="proof-card__caption">{item.caption}</div>
        )}
      </div>
    </div>
  );
}

export default function LiveByProof() {
  const scrollRef = useRef(null);
  const reduce = useReducedMotion();

  // Simple drag-to-scroll state for desktop mouse
  const isMouseDown = useRef(false);
  const mouseStartX = useRef(0);
  const scrollStartX = useRef(0);
  const movedRef = useRef(false);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isLeftDisabled, setIsLeftDisabled] = useState(true);
  const [isRightDisabled, setIsRightDisabled] = useState(false);
  const playingVideoRef = useRef(null);
  const [playingId, setPlayingId] = useState(null);

  // Handle scroll events for arrow states and active card detection
  const handleScroll = useCallback(() => {
    const container = scrollRef.current;
    if (!container) return;

    const scrollLeft = container.scrollLeft;
    const maxScroll = container.scrollWidth - container.clientWidth;

    setIsLeftDisabled(scrollLeft <= 10);
    setIsRightDisabled(scrollLeft >= maxScroll - 10);

    // Find most visible card
    const cards = container.children;
    let maxVisibility = 0;
    let mostVisibleIndex = 0;

    Array.from(cards).forEach((card, i) => {
      const rect = card.getBoundingClientRect();
      const containerRect = container.getBoundingClientRect();
      const cardCenter = rect.left + rect.width / 2;
      const containerCenter = containerRect.left + containerRect.width / 2;
      const distance = Math.abs(cardCenter - containerCenter);
      const visibility = 1 - distance / containerRect.width;

      if (visibility > maxVisibility) {
        maxVisibility = visibility;
        mostVisibleIndex = i;
      }
    });

    setActiveIndex(mostVisibleIndex);
  }, []);

  // Update arrow states on resize
  useEffect(() => {
    handleScroll();
    window.addEventListener("resize", handleScroll);
    return () => window.removeEventListener("resize", handleScroll);
  }, [handleScroll]);

  // Handle scroll to card
  const scrollToCard = useCallback((direction) => {
    const container = scrollRef.current;
    if (!container) return;

    const scrollAmount = direction === "left" ? -SCROLL_STEP : SCROLL_STEP;
    container.scrollBy({ left: scrollAmount, behavior: reduce ? "auto" : "smooth" });
  }, [reduce]);

  // Handle left arrow click
  const handleLeftClick = useCallback(() => {
    scrollToCard("left");
  }, [scrollToCard]);

  // Handle right arrow click
  const handleRightClick = useCallback(() => {
    scrollToCard("right");
  }, [scrollToCard]);

  // Handle video play — only one at a time
  const handlePlay = useCallback((id, videoElement) => {
    // Pause previous video
    if (playingVideoRef.current && playingVideoRef.current !== videoElement) {
      playingVideoRef.current.pause();
    }

    // Unmute so the user hears audio; play() requires muted or user gesture
    videoElement.muted = false;
    videoElement.play().catch((err) => {
      console.warn(`Video ${id} playback failed:`, err);
    });

    playingVideoRef.current = videoElement;
    setPlayingId(id);
  }, [playingId]);

  // Handle video pause
  const handlePause = useCallback((id) => {
    if (playingId === id) {
      playingVideoRef.current = null;
      setPlayingId(null);
    }
  }, [playingId]);

  // Keyboard navigation for the scroll container
  const handleKeyDown = useCallback((e) => {
    if (e.key === "ArrowLeft") {
      scrollToCard("left");
    } else if (e.key === "ArrowRight") {
      scrollToCard("right");
    }
  }, [scrollToCard]);

  // --- Simple drag-to-scroll (desktop mouse) ---
  // Click and drag to scroll, with a movement threshold so clicking doesn't
  // accidentally start a drag. mouseup is also on window so it fires even if
  // the mouse is released outside the container. No momentum — just direct
  // 1:1 drag; CSS scroll-snap settles cards naturally on release.
  const DRAG_THRESHOLD = 6; // px — must move this much to start a real drag

  const handleMouseDown = useCallback((e) => {
    // Skip if clicking on interactive elements — let their own click handlers fire
    if (e.target && e.target.closest) {
      const interactive = e.target.closest("button, [role='button'], a, video, input");
      if (interactive) return;
    }
    const container = scrollRef.current;
    if (!container) return;
    isMouseDown.current = true;
    movedRef.current = false;
    mouseStartX.current = e.clientX;
    scrollStartX.current = container.scrollLeft;
    container.style.cursor = "grabbing";
  }, []);

  const handleMouseMove = useCallback((e) => {
    if (!isMouseDown.current) return;
    const container = scrollRef.current;
    if (!container) return;

    const delta = Math.abs(e.clientX - mouseStartX.current);

    // Don't start dragging until moved past threshold
    if (!movedRef.current && delta < DRAG_THRESHOLD) return;

    // Past threshold — now we're dragging
    movedRef.current = true;
    container.scrollLeft = scrollStartX.current - (e.clientX - mouseStartX.current);
  }, []);

  const handleMouseUp = useCallback(() => {
    if (!isMouseDown.current) return;
    isMouseDown.current = false;
    movedRef.current = false;
    const container = scrollRef.current;
    if (container) {
      container.style.cursor = "";
    }
  }, []);

  // Bind mouseup to window so it fires even when mouse is released outside the container
  useEffect(() => {
    const onWindowMouseUp = () => {
      if (isMouseDown.current) {
        isMouseDown.current = false;
        movedRef.current = false;
        const container = scrollRef.current;
        if (container) container.style.cursor = "";
      }
    };
    window.addEventListener("mouseup", onWindowMouseUp);
    return () => window.removeEventListener("mouseup", onWindowMouseUp);
  }, []);

  return (
    <Reveal className="proof-section">
      <SectionHeading
        index=""
        title={<>Proof, not just <em>words</em></>}
        sub="A few real moments from the process — building, learning, showing up."
      />

      <div className="proof-container">
        {/* Left arrow */}
        <button
          className="proof-arrow proof-arrow--left"
          onClick={handleLeftClick}
          disabled={isLeftDisabled}
          aria-label="Previous video"
        >
          <ChevronLeft size={20} strokeWidth={2} />
        </button>

        {/* Scrollable row — drag, scroll wheel, and keyboard all work */}
        <div
          className="proof-scroll"
          ref={scrollRef}
          onScroll={handleScroll}
          onKeyDown={handleKeyDown}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          tabIndex={0}
          role="region"
          aria-label="Video showcase"
        >
          {liveByProof.map((item, i) => (
            <VideoCard
              key={item.id}
              item={item}
              isActive={i === activeIndex}
              onPlay={handlePlay}
              isPlaying={playingId === item.id}
              onPause={handlePause}
            />
          ))}
        </div>

        {/* Right arrow */}
        <button
          className="proof-arrow proof-arrow--right"
          onClick={handleRightClick}
          disabled={isRightDisabled}
          aria-label="Next video"
        >
          <ChevronRight size={20} strokeWidth={2} />
        </button>
      </div>
    </Reveal>
  );
}
