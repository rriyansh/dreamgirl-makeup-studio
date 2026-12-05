"use client";

import { useState } from "react";
import { ArrowUpRight, Star } from "lucide-react";
import reviews from "../../public/reviews.json";
import { studioMaps, studioPortfolio } from "./studio-links";

export function StudioReviews() {
  const [paused, setPaused] = useState(false);

  const group = (copy: boolean) => (
    <ul className={`editorial-review-group${copy ? " editorial-review-copy" : ""}`} aria-hidden={copy || undefined}>
      {reviews.map(({ author, text, tag, source }) => (
        <li key={author}>
          <figure>
            <div className="editorial-review-meta">
              <span className="review-rating" aria-label="5 out of 5 stars">
                {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={14} fill="currentColor" aria-hidden="true" />)}
              </span>
              <span>{tag}</span>
            </div>
            <p>{text}</p>
            <figcaption>{author} <span>·</span> {source}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="editorial-review-list" data-paused={paused}>
      <p className="editorial-review-note">Selected five-star reviews, summarized from public listings.</p>
      <button className="editorial-review-toggle" type="button" onClick={() => setPaused((value) => !value)}>
        {paused ? "Play reviews" : "Pause reviews"}
      </button>
      <div className="editorial-review-window" tabIndex={0} role="region" aria-label="Selected customer reviews"
        onPointerDown={(event) => { if (event.pointerType === "touch") setPaused(true); }}>
        <div className="editorial-review-track">{group(false)}{group(true)}</div>
      </div>
      <div className="editorial-review-links">
        <a href={studioMaps}>All reviews on Google Maps <ArrowUpRight size={15} aria-hidden="true" /></a>
        <a href={studioPortfolio}>WedMeGood <ArrowUpRight size={15} aria-hidden="true" /></a>
      </div>
    </div>
  );
}
