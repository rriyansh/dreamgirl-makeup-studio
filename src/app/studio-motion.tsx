"use client";
import { useEffect, useRef, useState } from "react";

export function StudioGallery({
  photos,
}: {
  photos: { src: string; alt: string }[];
}) {
  const [index, setIndex] = useState(0);
  const start = useRef(0);
  const lastWheel = useRef(0);
  function advance(step: number) {
    setIndex((i) => (i + step + photos.length) % photos.length);
  }
  return (
    <>
      <div
        className="stage"
        role="region"
        aria-label="Studio gallery"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") advance(1);
          if (e.key === "ArrowLeft") advance(-1);
        }}
        onPointerDown={(e) => {
          start.current = e.clientX;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerUp={(e) => {
          const distance = start.current - e.clientX;
          if (Math.abs(distance) > 28) advance(Math.sign(distance));
        }}
        onWheel={(e) => {
          const delta =
            Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
          if (Math.abs(delta) > 6 && Date.now() - lastWheel.current > 420) {
            advance(Math.sign(delta));
            lastWheel.current = Date.now();
          }
        }}
      >
        {photos.map((photo, i) => {
          const offset = ((i - index + photos.length + 6) % photos.length) - 6;
          return (
            <img
              key={photo.src}
              draggable={false}
              loading="lazy"
              src={photo.src}
              alt={photo.alt}
              aria-hidden={Math.abs(offset) > 1}
              style={{
                transform: `translateX(${offset * 92}%) translateY(${offset === 0 ? -4 : 4}%) scale(${offset === 0 ? 1 : 0.83})`,
                opacity: Math.abs(offset) > 1 ? 0 : 1,
                filter: offset ? "brightness(.72)" : "none",
                zIndex: offset === 0 ? 2 : 1,
              }}
            />
          );
        })}
      </div>
      <div className="gallery-controls">
        <button aria-label="Previous photograph" onClick={() => advance(-1)}>
          ←
        </button>
        <span>
          {index + 1} / {photos.length}
        </span>
        <button aria-label="Next photograph" onClick={() => advance(1)}>
          →
        </button>
      </div>
    </>
  );
}

type Review = { author: string; text: string; url: string; rating: number };
export function StudioReviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    fetch("/reviews.json")
      .then((r) => r.json())
      .then((rows) => setReviews(rows))
      .catch(() => {});
  }, []);
  return reviews.length ? (
    <div
      className="review-window"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onPointerDown={() => setPaused(true)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        className="review-track"
        style={{ animationPlayState: paused ? "paused" : "running" }}
      >
        {[...reviews, ...reviews].map((r, i) => (
          <blockquote key={i}>
            <strong>{r.rating} / 5</strong>
            <p>{r.text}</p>
            <a href={r.url}>{r.author} · Google</a>
          </blockquote>
        ))}
      </div>
      <button onClick={() => setPaused(!paused)}>
        {paused ? "Play" : "Pause"} reviews
      </button>
    </div>
  ) : (
    <p className="reviews-link">
      <a href="#">
        Read customer reviews on Google Maps ↗
      </a>
    </p>
  );
}
