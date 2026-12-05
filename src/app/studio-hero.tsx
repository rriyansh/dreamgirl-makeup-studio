"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";

const slideDuration = 1600;
const slides = [
  { frame: "editorial-bridal-frame", width: 800, height: 450 },
  { frame: "editorial-interior-frame", width: 731, height: 411 },
  { frame: "editorial-nails-frame", width: 1600, height: 900 },
  { frame: "editorial-skincare-frame", width: 1600, height: 900 },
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

  useEffect(() => {
    if (stopped) return;
    const timer = window.setInterval(() => setActive((index) => (index + 1) % slides.length), slideDuration);
    return () => window.clearInterval(timer);
  }, [stopped]);

  return (
    <section className="editorial-hero" id="home" aria-labelledby="studio-hero-title" data-paused={stopped}>
      <div className="editorial-hero-visual" aria-hidden="true">
        {slides.map(({ frame, width, height }, index) => (
          <picture className={`editorial-slide ${frame}${index === active ? " is-current" : ""}`} key={frame}>
            <source media="(max-width: 767px) and (orientation: portrait)" srcSet={`/hero/hero-${index + 1}-portrait.webp`} width={640} height={820} />
            {/* A native picture gives mobile and desktop dedicated local crops without a hydration delay. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/hero/hero-${index + 1}.webp`} width={width} height={height} alt=""
              fetchPriority={index === 0 ? "high" : "low"} decoding="async" />
          </picture>
        ))}
      </div>
      <div className="editorial-hero-content">
        <h1 id="studio-hero-title">Dream Girl <span>Makeup &amp; Studio</span></h1>
        <p className="editorial-intro">HD and airbrush bridal makeup, hairstyling, nails and facials near New Bus Stand, Mathura.</p>
        <div className="editorial-hero-actions">
          <Link href="/booking">Book an appointment <ArrowUpRight size={17} aria-hidden="true" /></Link>
          <a href="tel:+918273503801"><Phone size={15} aria-hidden="true" /> <span>+91 82735 03801</span></a>
        </div>
        {!reduced && <button type="button" className="hero-motion-preference" onClick={() => setPaused((value) => !value)}>{paused ? "Resume hero photos" : "Freeze hero photos"}</button>}
      </div>
    </section>
  );
}
