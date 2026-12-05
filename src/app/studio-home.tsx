"use client";
import { useEffect, useRef, useState } from "react";
import { StudioReviews } from "./studio-motion";
import { featuredServices, galleryPhotos, showcasePhotos, transformationPhoto } from "./studio-photos";
import Image from "next/image";
import "./studio-photos.css";
import Link from "next/link";
import { rememberServiceOrigin } from "./services/back-link";
import { studioInstagram, studioLinkedIn, studioMaps, studioPortfolio } from "./studio-links";
import { ArrowUpRight, ChevronDown, Instagram, Linkedin, Menu, Phone, Search, Star, X } from "lucide-react";

const gallery = Array.from({ length: 12 }, (_, i) => ({
  src: `/images/gallery/image${i + 1}.jpg`,
  alt: `Beauty lookbook photograph ${i + 1}`,
}));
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
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "",
    date: "",
    time: "",
  });
  const [day, setDay] = useState("Today");
  useEffect(
    () =>
      setDay(
        new Intl.DateTimeFormat("en-IN", { weekday: "long", timeZone: "Asia/Kolkata" }).format(new Date()),
      ),
    [],
  );
  const todayHours = [day, hours[0][1]];
  const [query, setQuery] = useState("");
  const [panel, setPanel] = useState<"menu" | "search" | null>(null);
  const menu = useRef<HTMLDivElement>(null);
  const menuToggle = useRef<HTMLButtonElement>(null);
  const searchToggle = useRef<HTMLButtonElement>(null);
  const searchInput = useRef<HTMLInputElement>(null);
  const navItems = [
    ["Home", "#home"], ["About Us", "#about"], ["Our Services", "#services"],
    ["Gallery", "#gallery"], ["Offers", "#offers"], ["Booking", "#booking"],
  ];
  useEffect(() => {
    if (!panel) return;
    if (panel === "search") searchInput.current?.focus();
    const closeOutside = (event: PointerEvent) => {
      if (!menu.current?.contains(event.target as Node)) setPanel(null);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setPanel(null);
        (panel === "search" ? searchToggle : menuToggle).current?.focus();
      }
    };
    window.addEventListener("pointerdown", closeOutside);
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      window.removeEventListener("pointerdown", closeOutside);
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [panel]);
  const [video, setVideo] = useState(hasVideo);
  const [logo, setLogo] = useState(hasLogo);
  useEffect(() => {
    const close = () => setOpenHours(false);
    window.addEventListener("scroll", close, { passive: true });
    return () => window.removeEventListener("scroll", close);
  }, []);
  const whatsapp = (event: React.FormEvent) => {
    event.preventDefault();
    const raw = form.phone
      .trim()
      .replace(/[\s().-]/g, "")
      .replace(/^00/, "+");
    const phone = /^(?:0|91)?[6-9]\d{9}$/.test(raw)
      ? "+91" + raw.slice(-10)
      : raw;
    if (!/^\+[1-9]\d{7,14}$/.test(phone)) {
      alert("Enter an Indian mobile number or include your country code.");
      return;
    }
    const text = `Hello Dream Girl Studio, I would like to enquire.\nName: ${form.name}\nPhone: ${phone}\nService: ${form.service}\nDate: ${form.date}\nPreferred time: ${form.time} IST`;
    window.open(
      `https://wa.me/918273503801?text=${encodeURIComponent(text)}`,
      "_blank",
    );
  };
  return (
    <>
      <header className="site-header studio-dock">
        <div className="dock-inner">
          <a className="brand" href="#home" onClick={() => setPanel(null)}>
            <strong>Dream Girl</strong>
            <span>Makeup &amp; Studio</span>
          </a>
          <div className="dock-menu" ref={menu}>
            <button
              ref={searchToggle}
              className="dock-icon"
              type="button"
              aria-label="Search sections"
              aria-expanded={panel === "search"}
              aria-controls="studio-navigation"
              onClick={() => { setPanel(panel === "search" ? null : "search"); setQuery(""); }}
            >
              <Search size={20} aria-hidden="true" />
            </button>
            <button
              ref={menuToggle}
              className="dock-icon"
              type="button"
              aria-label={panel === "menu" ? "Close navigation" : "Open navigation"}
              aria-expanded={panel === "menu"}
              aria-controls="studio-navigation"
              onClick={() => { setPanel(panel === "menu" ? null : "menu"); setQuery(""); }}
            >
              {panel === "menu" ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
            <nav id="studio-navigation" className="dock-panel" aria-label="Main navigation" hidden={!panel}>
              {panel === "search" && (
                <input
                  ref={searchInput}
                  type="search"
                  aria-label="Find a section"
                  placeholder="Find a section"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />
              )}
              {navItems.filter(([label]) => label.toLowerCase().includes(query.trim().toLowerCase())).map(([label, href]) => (
                <a key={href} href={href} onClick={() => setPanel(null)}>{label}</a>
              ))}
              {!navItems.some(([label]) => label.toLowerCase().includes(query.trim().toLowerCase())) && <span role="status">No sections found</span>}
            </nav>
          </div>
        </div>
      </header>
      <main className="studio-main">
        <section id="home" className="section-wrap storefront-hero" aria-labelledby="studio-hero-title">
          <div className="storefront-banner">
            <div className="storefront-intro">
              <span className="studio-kicker">Mathura · Luxury Salon</span>
              <h1 id="studio-hero-title">Dream Girl Studio <span>&amp; Luxury Salon</span></h1>
              <p>Celebrity signature makeup, bridal looks, hair styling, skincare and nails.</p>
            </div>
            <div className="storefront-mark">
              {logo ? (
                <img
                  src="/media/dream-girl-logo.png"
                  width={1319}
                  height={1191}
                  alt="Dream Girl Studio emblem"
                  fetchPriority="high"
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
            <a className="studio-cta" href="#booking">Book now</a>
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
            {showcasePhotos.map(({ src, label, slug }) => (
              <Link key={slug} href={`/services#${slug}`} onClick={rememberServiceOrigin}>
                <Image src={src} alt="" fill sizes="(max-width: 700px) 32vw, 280px" />
                <span>{label}</span>
              </Link>
            ))}
          </div>
          <a className="text-link studio-visit" href={studioMaps}>Get directions <ArrowUpRight size={15} aria-hidden="true" /></a>
        </section>
        <section id="services" className="section-wrap services studio-photo-services">
          <h2 className="photo-text-reveal">Our Services</h2>
          <div className="service-grid">
            <Link href="/services#makeup" className="service-card makeup" onClick={rememberServiceOrigin}><span>All Types<br />of Makeup</span></Link>
            <Link href="/services#hair" className="service-card hair" onClick={rememberServiceOrigin}><span>Hair<br />&amp; Care</span></Link>
            <Link href="/services#skin" className="service-card skin" onClick={rememberServiceOrigin}><span>Skin &amp; Face</span></Link>
            <Link href="/services#nails" className="service-card nails" onClick={rememberServiceOrigin}><span>Nails<br />&amp; Other<br />Services</span></Link>
          </div>
          <div className="studio-featured-services photo-scale-reveal" aria-label="Featured nail and salon services">
            {featuredServices.map(({ src, label, detail }) => (
              <Link key={label} href="/services#nails" onClick={rememberServiceOrigin}
                className={`studio-featured-card ${src ? "with-photo" : "without-photo"}`}>
                {src && <Image src={src} alt="" fill sizes="(max-width: 700px) 32vw, 255px" />}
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
                  <figure className="studio-inspiration-card" key={src}>
                    <div><Image src={src} alt={alt} fill sizes="(max-width: 720px) 46vw, 310px" /></div>
                    <figcaption><strong>{label}</strong><a href={source} aria-label={`Photo by ${photographer} on Pexels`}>{photographer} · Pexels</a></figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
          <p className="gallery-caption"><a href={studioInstagram}>See the studio’s work on Instagram <ArrowUpRight size={14} aria-hidden="true" /></a></p>
        </section>
        <section id="offers" className="offers section-wrap">
          <h2 className="section-bar">Offers &amp; Combo Deals</h2>
          <p className="offer-intro">Ask the studio about current packages, prices and availability.</p>
          <div className="offer-grid">
            <article>
              <img loading="lazy" src={gallery[2].src} alt="Makeup brushes ready for a bridal appointment" />
              <div className="offer-copy">
                <span className="offer-label">Wedding &amp; occasion</span>
                <h3>Signature Bridal Glow</h3>
                <p>Bridal makeup and hairstyling for your ceremony.</p>
                <a className="text-link" href="#booking" onClick={() => setForm({ ...form, service: "Bridal Makeup" })}>Enquire about this combo</a>
              </div>
            </article>
            <article>
              <img loading="lazy" src={gallery[7].src} alt="Beauty tools arranged together" />
              <div className="offer-copy">
                <span className="offer-label">Skin &amp; nails</span>
                <h3>Weekend Self-Care</h3>
                <p>Ask about pairing a facial and nail care in one visit.</p>
                <a className="text-link" href="#booking" onClick={() => setForm({ ...form, service: "Skin & Face" })}>Enquire about this combo</a>
              </div>
            </article>
          </div>
          <a className="text-link studio-portfolio" href={studioPortfolio}>See real bridal looks in the studio’s portfolio ↗</a>
          <h2 className="reviews-heading">What Our Customers Are Saying</h2>
          <StudioReviews />
        </section>
        {(hasVideo || hasImage) && (
          <section className="video section-wrap">
            <div className="video-placeholder">
              {video ? (
                <video controls playsInline preload="metadata" src="/media/real-video.mp4" onError={() => setVideo(false)} />
              ) : hasImage && (
                <img src="/media/real-image.jpg" alt="Dream Girl Studio" onError={(event) => (event.currentTarget.hidden = true)} />
              )}
            </div>
          </section>
        )}
        <section id="booking" className="booking section-wrap">
          <h2>Booking Form</h2>
          <p>
            Share your details and we will continue the enquiry on WhatsApp.
          </p>
          <form onSubmit={whatsapp}>
            <input
              required
              placeholder="Full name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <input
              required
              type="tel"
              inputMode="tel"
              placeholder="Phone number"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
            <select
              aria-label="Service"
              required
              value={form.service}
              onChange={(e) => setForm({ ...form, service: e.target.value })}
            >
              <option value="">Select a service</option>
              <option>Bridal Makeup</option>
              <option>Hair & Care</option>
              <option>Skin & Face</option>
              <option>Nails & Other Services</option>
            </select>
            <input
              aria-label="Preferred date"
              required
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
            />
            <label>
              Preferred time (IST)
              <input
                required
                type="time"
                min="10:00"
                max="20:00"
                value={form.time}
                onChange={(e) => setForm({ ...form, time: e.target.value })}
              />
            </label>
            <label className="permission">
              <input type="checkbox" required /> I agree to share these details
              with the studio via WhatsApp for this enquiry.{" "}
              <Link href="/privacy">Privacy Policy</Link>
            </label>
            <button className="gold-button" type="submit">
              Continue to WhatsApp
            </button>
          </form>
        </section>
      </main>
      <footer className="studio-footer">
        <nav aria-label="Footer">
          <Link href="/services" onClick={rememberServiceOrigin}>Our Services</Link>
          <a href="#about">Our Story</a>
          <a href="#services">Services</a>
          <a href="#booking">Booking</a>
          <Link href="/terms">Terms &amp; Conditions</Link>
          <Link href="/privacy">Privacy Policy</Link>
        </nav>
        <div className="contact-row">
          <div>
            <strong>Get in Touch</strong>
            <a href="tel:+918273503801">+91 82735 03801</a>
            <span>Mathura, Uttar Pradesh, India</span>
          </div>
          <div>
            <strong>Follow Us</strong>
            <span className="social">
              <a className="social-instagram" href={studioInstagram} aria-label="Instagram"><Instagram size={19} /></a>
              <a className="social-linkedin" href={studioLinkedIn} aria-label="LinkedIn"><Linkedin size={19} /></a>
              <a className="social-maps" href={studioMaps} aria-label="Google Maps">
                <svg width="18" height="22" viewBox="0 0 24 30" aria-hidden="true">
                  <path fill="#34a853" d="M12 29c-.9 0-1.4-.9-1.7-1.6C8.7 23.3 6 21 3.8 17.8l5.3-6.1 5.3 4.4 4.1 2.3c-2 2.6-3.8 5-4.8 9-.3.8-.8 1.6-1.7 1.6z"/>
                  <path fill="#4285f4" d="M21.4 8c1.1 4 .2 7.2-2.9 10.4l-4.1-2.3c1.1-1.3 2-2.8 2-4.8 0-1.1-.4-2-1.1-2.8l3-3.4z"/>
                  <path fill="#fbbc04" d="M3.8 17.8C2 15.2 1 11.1 2.5 7.7l5.4 3.8c.1 1.5.7 2.7 1.8 3.5z"/>
                  <path fill="#ea4335" d="M2.5 7.7C4.4 3.3 7.5 1 12 1c2.3 0 4.4.7 6.2 2.1l-5.3 6.3-5 .8z"/>
                  <path fill="#1a73e8" d="M18.2 3.1A9.6 9.6 0 0 1 21.4 8l-5.2 4.9c.3-1.9-.6-3.7-2.1-4.6z"/>
                  <circle cx="12" cy="11.5" r="4.1" fill="#fff"/>
                </svg>
              </a>
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
