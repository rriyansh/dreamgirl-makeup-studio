"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";

const slides = [
  { caption: "Bridal makeup", position: "50% 38%", width: 800, height: 450 },
  { caption: "Salon interiors", position: "center", width: 731, height: 411 },
  { caption: "Nude manicure · Editorial reference", position: "center", width: 1600, height: 900 },
  { caption: "Botanical skincare · Editorial reference", position: "center", width: 1600, height: 900 },
];

export function StudioHero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [hidden, setHidden] = useState(false);
  const stopped = paused || reduced || hidden;

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const motion = () => setReduced(reducedMotion.matches);
    const visibility = () => setHidden(document.hidden);
    motion();
    visibility();
    reducedMotion.addEventListener("change", motion);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      reducedMotion.removeEventListener("change", motion);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);
  const step = () => setActive((index) => (index + 1) % slides.length);

  return (
    <section className="editorial-hero" id="home" aria-labelledby="studio-hero-title" data-paused={stopped}>
      <div className="editorial-hero-visual" aria-hidden="true">
        {slides.map(({ position, width, height }, index) => (
          <picture className={index === active ? "editorial-slide is-current" : "editorial-slide"} key={index}>
            <source media="(max-width: 767px)" srcSet={`/hero/hero-${index + 1}-portrait.webp`} />
            {/* Using a native picture keeps the identical local file on mobile and in the no-JS render. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/hero/hero-${index + 1}.webp`} width={width} height={height} alt="" style={{ objectPosition: position }}
              loading={index === 0 ? "eager" : "lazy"} fetchPriority={index === 0 ? "high" : "low"} decoding="async" />
          </picture>
        ))}
      </div>
      <div className="editorial-hero-content">
        <p className="editorial-kicker">Bridal Makeup &amp; Salon Care <span>·</span> Mathura</p>
        <h1 id="studio-hero-title">Dream Girl <em>Makeup &amp; Studio</em></h1>
        <p className="editorial-intro">HD and airbrush bridal makeup, hairstyling, nails and facials near New Bus Stand, Mathura.</p>
        <div className="editorial-hero-actions">
          <Link href="/booking">Book an appointment <ArrowUpRight size={17} aria-hidden="true" /></Link>
          <a href="tel:+918273503801"><Phone size={15} aria-hidden="true" /> <span>+91 82735 03801</span></a>
        </div>
        <div className="editorial-slide-controls" aria-label="Slideshow controls">
          <span className="editorial-count" aria-label={`Slide ${active + 1} of ${slides.length}`}>{String(active + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}</span>
          <span className="editorial-progress" aria-hidden="true"><span key={active} onAnimationEnd={() => { if (!stopped) step(); }} /></span>
          <button type="button" onClick={reduced ? step : () => setPaused((value) => !value)}>{reduced ? "Next image" : paused ? "Play slideshow" : "Pause slideshow"}</button>
          <span className="editorial-slide-caption">{slides[active].caption}</span>
        </div>
      </div>
    </section>
  );
}
