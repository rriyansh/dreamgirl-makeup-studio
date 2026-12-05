"use client";
import { useEffect, useState } from "react";
import { StudioReviews } from "./studio-motion";
import { BookingForm } from "./booking/booking-form";
import { bentoServices, featuredServices, galleryPhotos, showcasePhotos, transformationPhoto } from "./studio-photos";
import Image from "next/image";
import "./studio-photos.css";
import Link from "next/link";
import { rememberServiceOrigin } from "./services/back-link";
import { studioInstagram, studioMaps, studioPortfolio } from "./studio-links";
import { ArrowUpRight, ChevronDown, Phone, Star } from "lucide-react";

const hours = [
  ["Monday", "10:00 AM – 8:00 PM"],
  ["Tuesday", "10:00 AM – 8:00 PM"],
  ["Wednesday", "10:00 AM – 8:00 PM"],
  ["Thursday", "10:00 AM – 8:00 PM"],
  ["Friday", "10:00 AM – 8:00 PM"],
  ["Saturday", "10:00 AM – 8:00 PM"],
  ["Sunday", "10:00 AM – 8:00 PM"],
];

export default function StudioHome({
  hasVideo,
  hasImage,
  hasLogo,
}: {
  hasVideo: boolean;
  hasImage: boolean;
  hasLogo: boolean;
}) {
  const [openHours, setOpenHours] = useState(false);
  const [bookingService, setBookingService] = useState("");
  const [day, setDay] = useState("Today");
  useEffect(
    () =>
      setDay(
        new Intl.DateTimeFormat("en-IN", { weekday: "long", timeZone: "Asia/Kolkata" }).format(new Date()),
      ),
    [],
  );
  const todayHours = [day, hours[0][1]];
  const [video, setVideo] = useState(hasVideo);
  const [logo, setLogo] = useState(hasLogo);
  useEffect(() => {
    const close = () => setOpenHours(false);
    window.addEventListener("scroll", close, { passive: true });
    return () => window.removeEventListener("scroll", close);
  }, []);
  return (
      <main className="studio-main">
        <section id="home" className="section-wrap storefront-hero" aria-labelledby="studio-hero-title">
          <div className="storefront-banner">
            <div className="storefront-intro">
              <h1 id="studio-hero-title">Dream Girl Studio <span>&amp; Luxury Salon</span></h1>
              <p>Celebrity signature makeup, bridal looks, hair styling, skincare and nails.</p>
            </div>
            <div className="storefront-mark">
              {logo ? (
                /* Pre-sized local variants keep the LCP graphic out of runtime image transforms. */
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src="/media/hero-emblem-420.webp"
                  srcSet="/media/hero-emblem-420.webp 420w, /media/hero-emblem-720.webp 720w"
                  width={1319}
                  height={1191}
                  alt="Dream Girl Studio emblem"
                  fetchPriority="high"
                  decoding="async"
                  sizes="(max-width: 600px) 36vw, 270px"
                  onError={() => setLogo(false)}
                />
              ) : <span aria-hidden="true">DG</span>}
            </div>
          </div>
          <div className="studio-actions">
            <a href={studioMaps} className="studio-score" aria-label="4.4 out of 5, see the studio listing">
              4.4 <Star size={13} fill="currentColor" aria-hidden="true" />
            </a>
            <a className="studio-phone" href="tel:+918273503801">
              <Phone size={13} aria-hidden="true" /> <span>+91 82735 03801</span>
            </a>
            <a className="studio-cta studio-button" href="#booking">Book now</a>
          </div>
        </section>
        <section id="about" className="story section-wrap studio-showcase">
          <div className="studio-listings">
            <h2>Find us on</h2>
            <div>
              <a href="https://hair-salon-en.lorealprofessionnel.com/157404-dream-girl-makeup-studio">L’Oréal Professionnel</a>
              <a href={studioPortfolio}>WedMeGood</a>
              <a href={studioMaps}>Google Maps</a>
            </div>
          </div>
          <h2 className="showcase-title photo-text-reveal">Explore the Studio</h2>
          <p className="showcase-subtitle">Bridal beauty and salon care near Mathura’s New Bus Stand.</p>
          <div className="story-grid showcase-grid studio-photo-showcase photo-scale-reveal">
            {showcasePhotos.map(({ src, label, slug, alt }) => (
              <Link key={slug} href={`/services#${slug}`} onClick={rememberServiceOrigin}>
                <Image src={src} alt={alt} fill sizes="(max-width: 700px) 32vw, 380px" />
                <span>{label}</span>
              </Link>
            ))}
          </div>
          <a className="text-link studio-visit" href={studioMaps}>Get directions <ArrowUpRight size={15} aria-hidden="true" /></a>
        </section>
        <section id="services" className="section-wrap services studio-photo-services">
          <h2 className="photo-text-reveal">Our Services</h2>
          <div className="service-grid studio-bento">
            {bentoServices.map(({ slug, label, src, alt }) => (
              <Link key={slug} href={`/services#${slug}`} className={`service-card studio-bento-card ${slug} photo-scale-reveal`} onClick={rememberServiceOrigin}>
                <Image src={src} alt={alt} fill sizes="(max-width: 700px) 45vw, 380px" />
                <span>{label}</span>
              </Link>
            ))}
          </div>
          <div className="studio-featured-services photo-scale-reveal" aria-label="Featured nail and salon services">
            {featuredServices.map(({ src, label, detail, alt }) => (
              <Link key={label} href="/services#nails" onClick={rememberServiceOrigin}
                className="studio-featured-card with-photo">
                <Image src={src} alt={alt} fill sizes="(max-width: 700px) 32vw, 350px" />
                <span className="studio-featured-copy"><strong>{label}</strong><small>{detail}</small></span>
              </Link>
            ))}
          </div>
          <div className="timing">
            <button
              aria-expanded={openHours}
              aria-controls="weekly-hours"
              onClick={() => setOpenHours((v) => !v)}
            >
              <span>
                <b>Open Timing</b>
                <small>
                  {todayHours[0]} · {todayHours[1]}
                </small>
              </span>
              <ChevronDown className={openHours ? "rotate" : ""} />
            </button>
            <div
              id="weekly-hours"
              aria-hidden={!openHours}
              className={`hours ${openHours ? "expanded" : ""}`}
            >
              {hours.map(([day, time]) => (
                <div key={day}>
                  <span>{day}</span>
                  <span>{time}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section id="gallery" className="section-wrap trust studio-transformations" aria-labelledby="studio-gallery-title">
          <h2 id="studio-gallery-title" className="photo-text-reveal">Gallery &amp; Transformations</h2>
          <div className="studio-transformation-gallery">
            <figure className="studio-transformation-feature photo-scale-reveal">
              <div className="studio-transformation-image">
                <Image src={transformationPhoto} alt="Side-by-side portraits before and after a glam makeup look"
                  width={736} height={920} sizes="(max-width: 720px) 88vw, 430px" />
                <span className="studio-before" aria-hidden="true">Before</span>
                <span className="studio-after" aria-hidden="true">After</span>
              </div>
              <figcaption>Makeup Transformation</figcaption>
            </figure>
            <div className="studio-inspiration">
              <h3 className="photo-text-reveal">Salon Inspiration</h3>
              <div className="studio-inspiration-grid">
                {galleryPhotos.map(({ src, label, alt, photographer, source }) => (
                  <figure className="studio-inspiration-card photo-scale-reveal" key={src}>
                    <div><Image src={src} alt={alt} fill sizes="(max-width: 720px) 46vw, 310px" /></div>
                    <figcaption><strong>{label}</strong><a href={source} aria-label={`Photo by ${photographer} on Pexels`}>{photographer} · Pexels</a></figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
          <p className="gallery-caption"><Link href="/gallery">Explore the full gallery <ArrowUpRight size={18} aria-hidden="true" /></Link></p>
          <p className="gallery-caption"><a href={studioInstagram}>See the studio’s work on Instagram <ArrowUpRight size={18} aria-hidden="true" /></a></p>
        </section>
        <section id="offers" className="offers section-wrap">
          <h2 className="section-bar">Offers &amp; Combo Deals</h2>
          <p className="offer-intro">Ask the studio about current packages, prices and availability.</p>
          <div className="offer-grid">
            <article>
              <Image src="/images/studio/makeup-kit.webp" width={800} height={1200} sizes="(max-width: 600px) 90vw, 560px" alt="Makeup products laid out beside a gold mirror" />
              <div className="offer-copy">
                <span className="offer-label">Wedding &amp; occasion</span>
                <h3>Signature Bridal Glow</h3>
                <p>Bridal makeup and hairstyling for your ceremony.</p>
                <a className="text-link" href="#booking" onClick={() => setBookingService("Bridal Makeup")}>Enquire about this combo</a>
              </div>
            </article>
            <article>
              <Image src="/images/studio/polish-wall.webp" width={736} height={1250} sizes="(max-width: 600px) 90vw, 560px" alt="Nail polish colours organized on a salon shelf" />
              <div className="offer-copy">
                <span className="offer-label">Skin &amp; nails</span>
                <h3>Weekend Self-Care</h3>
                <p>Ask about pairing a facial and nail care in one visit.</p>
                <a className="text-link" href="#booking" onClick={() => setBookingService("Skincare & Facial")}>Enquire about this combo</a>
              </div>
            </article>
          </div>
          <a className="text-link studio-portfolio" href={studioPortfolio}>See real bridal looks in the studio’s portfolio <ArrowUpRight size={18} aria-hidden="true" /></a>
          <h2 className="reviews-heading">What Our Customers Are Saying</h2>
          <StudioReviews />
        </section>
        {(hasVideo || hasImage) && (
          <section className="video section-wrap">
            <div className="video-placeholder">
              {video ? (
                <video controls playsInline preload="metadata" src="/media/real-video.mp4" onError={() => setVideo(false)} />
              ) : hasImage && (
                <Image src="/media/real-image.jpg" width={1200} height={800} alt="Dream Girl Studio interior" onError={(event) => (event.currentTarget.hidden = true)} />
              )}
            </div>
          </section>
        )}
        <section id="booking" className="booking section-wrap">
          <h2 className="photo-text-reveal">Book an Appointment</h2>
          <p>Choose a service and preferred time, then call the studio to confirm availability.</p>
          <BookingForm initialService={bookingService} idPrefix="home-booking" />
        </section>
      </main>
  );
}
