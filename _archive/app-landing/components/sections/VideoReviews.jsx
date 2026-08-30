import { useRef } from "react";
import { Star, Play, ArrowLeft, ArrowRight } from "lucide-react";
import { videoReviews } from "../data";
import Reveal from "../Reveal";
import Marquee from "../Marquee";

const VIDEO_BG = [
  "linear-gradient(140deg,#7fb89a,#4f8a6c)",
  "linear-gradient(140deg,#8fb2d1,#5f82a1)",
  "linear-gradient(140deg,#b89bb6,#8a6f94)",
  "linear-gradient(140deg,#d3a97c,#b0834f)",
  "linear-gradient(140deg,#93b7cc,#6893ad)",
];

function VideoCard({ video, index }) {
  return (
    <div className="video-card" style={{ background: VIDEO_BG[index % VIDEO_BG.length] }}>
      <span className="video-card__play" aria-hidden="true">
        <Play size={20} fill="currentColor" />
      </span>
      <div className="video-card__person">
        <span className="video-card__avatar" style={{ background: video.color }}>
          {video.initials}
        </span>
        <div>
          <div className="video-card__name">{video.name}</div>
          <div className="video-card__role">{video.role}</div>
        </div>
      </div>
    </div>
  );
}

function ReviewQuote({ r }) {
  return (
    <div className="review-quote">
      <p className="review-quote__text">"{r.quote}"</p>
      <div className="review-quote__person">
        <span className="review-quote__avatar" style={{ background: r.color }}>
          {r.initials}
        </span>
        <span className="review-quote__meta">
          <b>{r.name}</b>
          <span>{r.role}</span>
        </span>
      </div>
    </div>
  );
}

export default function VideoReviews() {
  const trackRef = useRef(null);
  const scroll = (dir) => trackRef.current?.scrollBy({ left: dir * 320, behavior: "smooth" });

  const half = Math.ceil(videoReviews.reviews.length / 2);
  const rowA = videoReviews.reviews.slice(0, half);
  const rowB = videoReviews.reviews.slice(half);

  return (
    <section id="reviews" className="section">
      <div className="container">
        <Reveal className="section-head">
          <div className="rating-badge">
            <span className="stars" aria-hidden="true">
              {Array.from({ length: videoReviews.ratingStars }).map((_, i) => (
                <Star key={i} size={14} fill="currentColor" />
              ))}
            </span>
            <b>{videoReviews.rating}</b>
            <span className="rating-badge__sep">·</span>
            <span className="rating-badge__label">{videoReviews.ratingLabel}</span>
          </div>
          <span className="eyebrow">Video reviews</span>
          <h2>Real people. Real habits.</h2>
          <p>Watch how Habitline fits into a morning run, a busy workday, or a wind-down.</p>
        </Reveal>

        <Reveal className="video-row">
          <div className="video-row__track" ref={trackRef}>
            {videoReviews.videos.map((v, i) => (
              <VideoCard key={v.name} video={v} index={i} />
            ))}
          </div>
          <div className="video-nav">
            <button onClick={() => scroll(-1)} aria-label="Previous videos">
              <ArrowLeft size={18} />
            </button>
            <button onClick={() => scroll(1)} aria-label="Next videos">
              <ArrowRight size={18} />
            </button>
          </div>
        </Reveal>

        <div className="reviews-wrap">
          <Marquee speed={42}>
            {rowA.map((r) => (
              <ReviewQuote key={r.name} r={r} />
            ))}
          </Marquee>
          <Marquee speed={52} reverse>
            {rowB.map((r) => (
              <ReviewQuote key={r.name} r={r} />
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}
