"use client";
import { useState } from "react";
import { StudioHero } from "./studio-hero";
import { StudioReviews } from "./studio-motion";
import { BookingForm } from "./booking/booking-form";
import { bentoServices, featuredServices, galleryPhotos, showcasePhotos, transformationPhoto } from "./studio-photos";
import Image from "next/image";
import "./studio-photos.css";
import Link from "next/link";
import { studioInstagram, studioMaps, studioPortfolio } from "./studio-links";
import { ArrowUpRight, ChevronDown, Clock3, MapPin } from "lucide-react";

export default function StudioHome() {
  const [bookingService, setBookingService] = useState("");
  const [showHours, setShowHours] = useState(false);
  return (
    <main className="studio-main editorial-home">
        <StudioHero />
        <section id="about" className="story section-wrap studio-showcase">
          <div className="studio-listings">
            <h2 className="editorial-kicker">Find us on</h2>
            <div>
              <a href="https://hair-salon-en.lorealprofessionnel.com/157404-dream-girl-makeup-studio">L’Oréal Professionnel</a>
              <a href={studioPortfolio}>WedMeGood</a>
              <a href={studioMaps}>Google Maps</a>
            </div>
          </div>
          <h2 className="showcase-title photo-text-reveal">Explore the Studio</h2>
          <p className="showcase-subtitle">Bridal makeup, hair care and facials at our Mathura studio.</p>
          <div className="story-grid showcase-grid studio-photo-showcase photo-scale-reveal">
            {showcasePhotos.map(({ src, label, slug, alt }) => (
              <Link key={slug} href={`/services#${slug}`}>
                <Image src={src} alt={alt} fill sizes="(max-width: 700px) 32vw, 380px" />
                <span>{label}</span>
              </Link>
            ))}
          </div>
          <a className="text-link studio-visit" href={studioMaps}>Get directions <ArrowUpRight size={15} aria-hidden="true" /></a>
        </section>
        <section id="services" className="section-wrap services studio-photo-services">
          <h2 className="signature-services-title">Signature Services</h2>
          <div className="service-grid studio-bento">
            {bentoServices.map(({ slug, label, src, alt }) => (
              <Link key={slug} href={`/services#${slug}`} className={`service-card studio-bento-card ${slug} photo-scale-reveal`}>
                <Image src={src} alt={alt} fill sizes="(max-width: 700px) 45vw, 380px" />
                <span>{label}</span>
              </Link>
            ))}
          </div>
          <div className="studio-featured-services photo-scale-reveal" aria-label="Featured nail and salon services">
            {featuredServices.map(({ src, label, detail, alt }) => (
              <Link key={label} href="/services#nails"
                className="studio-featured-card with-photo">
                <Image src={src} alt={alt} fill sizes="(max-width: 700px) 32vw, 350px" />
                <span className="studio-featured-copy"><strong>{label}</strong><small>{detail}</small></span>
              </Link>
            ))}
          </div>
          <div className="editorial-visit">
            <div className="editorial-hours">
              <Clock3 size={19} aria-hidden="true" />
              <div>
                <h3>
                  <button className="editorial-hours-trigger" type="button" onClick={() => setShowHours((value) => !value)}
                    aria-expanded={showHours} aria-controls="studio-weekly-hours">
                    Open Timing <ChevronDown size={16} aria-hidden="true" />
                  </button>
                </h3>
                <p>Open daily: 10:00 AM – 8:00 PM (IST)</p>
                <div className="editorial-weekly-hours" id="studio-weekly-hours" data-open={showHours} aria-hidden={!showHours}>
                  <div>
                    <dl>
                      {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map((day) => (
                        <div key={day}><dt>{day}</dt><dd>10:00 AM – 8:00 PM</dd></div>
                      ))}
                    </dl>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <MapPin size={19} aria-hidden="true" />
              <div><h3>Visit the Studio</h3><p>Near New Bus Stand, Mathura, Uttar Pradesh</p><a href={studioMaps}>Get directions <ArrowUpRight size={15} aria-hidden="true" /></a></div>
            </div>
          </div>
        </section>
        <section id="gallery" className="section-wrap trust studio-transformations" aria-labelledby="studio-gallery-title">
          <h2 id="studio-gallery-title">Before vs After</h2>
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
              <p className="editorial-reference">Editorial reference photography, not studio results.</p>
              <div className="studio-inspiration-grid">
                {galleryPhotos.map(({ src, label, alt }) => (
                  <figure className="studio-inspiration-card photo-scale-reveal" key={src}>
                    <div><Image src={src} alt={alt} fill sizes="(max-width: 720px) 46vw, 310px" /></div>
                    <figcaption><strong>{label}</strong></figcaption>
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
          <p className="offer-intro">Confirm current inclusions, prices and availability with the studio before booking.</p>
          <div className="offer-grid">
            <article>
              <Image src="/images/studio/makeup-kit.webp" width={800} height={1200} sizes="(max-width: 600px) 90vw, 560px" alt="Makeup products laid out beside a gold mirror" />
              <div className="offer-copy">
                <p className="offer-label">Wedding &amp; Occasion</p>
                <h3>Bridal Makeup &amp; Hair</h3>
                <p>Choose HD or airbrush makeup and plan the hairstyle, lashes and draping around your outfit and ceremony.</p>
                <a className="text-link" href="#booking" onClick={() => setBookingService("Bridal Makeup")}>Enquire about this combo</a>
              </div>
            </article>
            <article>
              <Image src="/images/studio/polish-wall.webp" width={736} height={1250} sizes="(max-width: 600px) 90vw, 560px" alt="Nail polish colours organized on a salon shelf" />
              <div className="offer-copy">
                <p className="offer-label">Skin &amp; Nails</p>
                <h3>Facial &amp; Nail Care</h3>
                <p>Pair a facial with a classic manicure, or ask if gel extensions can be scheduled in the same visit.</p>
                <a className="text-link" href="#booking" onClick={() => setBookingService("Skincare & Facial")}>Enquire about this combo</a>
              </div>
            </article>
          </div>
          <a className="text-link studio-portfolio" href={studioPortfolio}><span>View bridal work on WedMeGood</span> <ArrowUpRight size={18} aria-hidden="true" /></a>
        </section>
        <section id="reviews" className="section-wrap editorial-reviews" aria-labelledby="studio-review-title">
          <h2 id="studio-review-title">What Our Customers Are Saying</h2>
          <StudioReviews />
        </section>
        <section id="booking" className="booking section-wrap">
          <h2 className="photo-text-reveal">Book an Appointment</h2>
          <p>Choose a service and preferred time, then send your request to the studio on WhatsApp. The studio confirms availability.</p>
          <BookingForm initialService={bookingService} idPrefix="home-booking" />
        </section>
      </main>
  );
}
