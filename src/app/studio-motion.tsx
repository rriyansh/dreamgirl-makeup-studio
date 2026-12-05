import { ArrowUpRight, Star } from "lucide-react";
import reviews from "../../public/reviews.json";
import { studioMaps } from "./studio-links";

export function StudioReviews() {
  return (
    <div className="review-list">
      <div className="review-cards">
        {reviews.map((review) => (
          <figure key={review.source}>
            {review.rating && <span className="review-rating" aria-label={`${review.rating} out of 5 stars`}>{Array.from({ length: review.rating }, (_, i) => <Star key={i} size={18} fill="currentColor" aria-hidden="true" />)}</span>}
            <blockquote><p>“{review.text}”</p></blockquote>
            <figcaption><a href={review.url}>{review.author} · {review.source} <ArrowUpRight size={18} aria-hidden="true" /></a></figcaption>
          </figure>
        ))}
      </div>
      <a className="text-link" href={studioMaps}>Read more reviews on Google Maps <ArrowUpRight size={18} aria-hidden="true" /></a>
    </div>
  );
}
