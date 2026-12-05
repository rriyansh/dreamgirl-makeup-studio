"use client";
import { useEffect, useState } from "react";
import "./studio.css";
import { StudioGallery, StudioReviews } from "./studio-motion";
import Link from "next/link";
import { ChevronDown, Instagram, Search, Star, Youtube } from "lucide-react";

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
        new Intl.DateTimeFormat("en", { weekday: "long" }).format(new Date()),
      ),
    [],
  );
  const todayHours = [day, hours[0][1]];
  const [query, setQuery] = useState<string | null>(null);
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
      <header className="site-header">
        <div className="brand">
          <strong>Dream Girl</strong>
          <span>Makeup by Studio</span>
        </div>
        <nav>
          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#booking">Booking</a>
          <button
            aria-label="Search sections"
            onClick={() => setQuery(query === null ? "" : null)}
          >
            <Search size={17} />
          </button>
          {query !== null && (
            <div className="search-panel">
              <input
                autoFocus
                aria-label="Search sections"
                placeholder="Search sections"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              {["About", "Services", "Gallery", "Offers", "Booking"]
                .filter((x) => x.toLowerCase().includes(query.toLowerCase()))
                .map((x) => (
                  <a
                    key={x}
                    href={"#" + x.toLowerCase()}
                    onClick={() => setQuery(null)}
                  >
                    {x}
                  </a>
                ))}
            </div>
          )}
        </nav>
      </header>
      <main>
        <section id="home" className="hero section-wrap">
          <div className="hero-copy">
            <h1>Dream Girl Studio and Luxury Salon</h1>
            <h2>Best Celebrity Signature Makeup</h2>
            <p>
              Dream Girl Studio creates polished, modern beauty experiences for
              weddings, celebrations and every moment you want to feel
              unforgettable.
            </p>
          </div>
          <div className="rating">
            <span>Best Rating</span>
            <b>4.3k</b>
            <span className="stars">
              {[1, 2, 3, 4, 5].map((n) => (
                <Star key={n} size={17} fill="currentColor" />
              ))}
            </span>
            <a href="tel:+918273503801">Call Inquiries · +91 82735 03801</a>
          </div>
          <div className="logo-mark" aria-label="Dream Girl Studio logo">
            {logo ? (
              <img
                src="/media/dream-girl-logo.png"
                width={1319}
                height={1191}
                alt="Dream Girl Studio"
                onError={() => setLogo(false)}
              />
            ) : (
              <>
                <span>DG</span>
                <small>
                  DREAM GIRL
                  <br />
                  STUDIO
                </small>
              </>
            )}
          </div>
        </section>
        <section id="about" className="story section-wrap">
          <h2>Our Story</h2>
          <div className="story-grid">
            {gallery.slice(0, 3).map((item) => (
              <img key={item.src} src={item.src} alt={item.alt} />
            ))}
          </div>
          <a className="gold-button" href="#booking">
            Visit
          </a>
        </section>
        <section id="services" className="section-wrap services">
          <h2>Our Services</h2>
          <div className="service-grid">
            <article className="service-card makeup">
              All Types
              <br />
              of Makeup
            </article>
            <article className="service-card hair">
              Hair
              <br />
              &amp; Care
            </article>
            <article className="service-card skin">Skin &amp; Face</article>
            <article className="service-card nails">
              Nails
              <br />
              &amp; Other
              <br />
              Services
            </article>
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
        <section id="gallery" className="section-wrap trust">
          <h2>Gallery &amp; Trusted by People</h2>
          <StudioGallery photos={gallery} />
        </section>
        <section id="offers" className="offers section-wrap">
          <div className="section-bar">Offers &amp; Combo Deals</div>
          <div className="offer-grid">
            <article>
              <img src={gallery[4].src} alt="Bridal makeup combo" />
              <h3>Signature Bridal Glow</h3>
              <p>
                Makeup and hair styling for your ceremony. Ask about
                availability for your wedding date.
              </p>
            </article>
            <article>
              <img src={gallery[7].src} alt="Beauty service combo" />
              <h3>Weekend Self-Care</h3>
              <p>
                A skin ritual and nail care in one visit. Weekend appointments
                subject to confirmation.
              </p>
            </article>
          </div>
          <h2>What Our Customers Are Saying</h2>
          <StudioReviews />
        </section>
        <section className="video section-wrap">
          <div className="video-placeholder">
            {video ? (
              <video
                controls
                playsInline
                preload="metadata"
                src="/media/real-video.mp4"
                onError={() => setVideo(false)}
              />
            ) : (
              hasImage && (
                <img
                  src="/media/real-image.jpg"
                  alt=""
                  onError={(e) => (e.currentTarget.hidden = true)}
                />
              )
            )}
          </div>
        </section>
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
      <footer>
        <div className="contact-row">
          <div>
            <strong>Get in Touch</strong>
            <a href="tel:+918273503801">+91 82735 03801</a>
            <span>Mathura, Uttar Pradesh, India</span>
          </div>
          <div>
            <strong>Follow Us</strong>
            <span className="social">
              <a
                href="https://instagram.com/dreamgirlmakeupstudio"
                aria-label="Instagram"
              >
                <Instagram />
              </a>
                <a aria-label="X" href="#">
                  <svg viewBox="0 0 24 24" width="24" fill="currentColor">
                    <path d="M18.9 2h3.68l-8.04 9.19L24 22h-7.4l-5.8-7.6L4.15 22H.47l8.6-9.83L0 2h7.6l5.24 6.94L18.9 2Zm-1.29 18.1h2.04L6.49 3.8H4.3z" />
                  </svg>
                </a>
              <a
                href="https://youtube.com/@dreamgirlmakeupstudio"
                aria-label="YouTube"
              >
                <Youtube />
              </a>
            </span>
          </div>
        </div>
        <nav aria-label="Footer">
          <a href="#about">Our Story</a>
          <a href="#services">Services</a>
          <a href="#booking">Booking</a>
          <Link href="/terms">Terms &amp; Conditions</Link>
          <Link href="/privacy">Privacy Policy</Link>
        </nav>
      </footer>
    </>
  );
}
