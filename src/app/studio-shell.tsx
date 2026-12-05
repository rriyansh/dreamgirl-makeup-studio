"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Clock3, MapPin, Menu, Phone, Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { studioInstagram, studioLinkedIn, studioMaps } from "./studio-links";

const pages = [
  { name: "Home", href: "/", keywords: "landing" },
  { name: "Our Studio", href: "/about", keywords: "about story mathura hours brands" },
  { name: "Our Services", href: "/services", keywords: "makeup bridal nail manicure hair spa facial skincare" },
  { name: "Gallery", href: "/gallery", keywords: "photos transformation inspiration" },
  { name: "Book Appointment", href: "/booking", keywords: "contact call date time booking appointment" },
] as const;

export function StudioHeader() {
  const [panel, setPanel] = useState<"menu" | "search" | null>(null);
  const [query, setQuery] = useState("");
  const dock = useRef<HTMLDivElement>(null);
  const menu = useRef<HTMLButtonElement>(null);
  const search = useRef<HTMLButtonElement>(null);
  const searchField = useRef<HTMLInputElement>(null);
  const matches = pages.filter(({ name, keywords }) => `${name} ${keywords}`.toLowerCase().includes(query.trim().toLowerCase()));

  useEffect(() => {
    if (!panel) return;
    if (panel === "search") searchField.current?.focus();
    const outside = (event: PointerEvent) => {
      if (!dock.current?.contains(event.target as Node)) setPanel(null);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setPanel(null);
      (panel === "search" ? search : menu).current?.focus();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [panel]);

  function toggle(next: "menu" | "search") {
    setQuery("");
    setPanel(panel === next ? null : next);
  }

  return (
    <>
      <a className="studio-skip" href="#studio-content">Skip to content</a>
      <header className="site-header studio-dock">
        <div className="dock-inner" ref={dock}>
          <Link className="brand" href="/" onClick={() => setPanel(null)}>
            <Image src="/media/hero-emblem-420.webp" width={38} height={35} unoptimized alt="" className="editorial-wordmark-emblem" />
            <div><strong>Dream Girl</strong><span>Makeup &amp; Studio</span></div>
          </Link>
          <nav className="studio-desktop-nav" aria-label="Primary navigation">
            {pages.slice(0, 4).map(({ name, href }) => <Link key={href} href={href} onClick={() => setPanel(null)}>{name}</Link>)}
          </nav>
          <div className="dock-menu">
            <button ref={search} className="dock-icon" type="button" aria-label="Search sections"
              aria-expanded={panel === "search"} aria-controls="studio-navigation" onClick={() => toggle("search")}>
              <Search size={20} aria-hidden="true" />
            </button>
            <button ref={menu} className="dock-icon" type="button" aria-label={panel === "menu" ? "Close navigation" : "Open navigation"}
              aria-expanded={panel === "menu"} aria-controls="studio-navigation" onClick={() => toggle("menu")}>
              {panel === "menu" ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
            <Link className="studio-button studio-header-book" href="/booking" onClick={() => setPanel(null)}>Book appointment</Link>
          </div>
          <nav id="studio-navigation" className="dock-panel" aria-label="Main navigation" hidden={!panel}>
            {panel === "search" && <input ref={searchField} type="search" placeholder="Find a service or page"
              aria-label="Find a service or page" value={query} onChange={(event) => setQuery(event.target.value)} />}
            {matches.map(({ name, href }) => <Link key={href} href={href} onClick={() => setPanel(null)}>{name}</Link>)}
            {!matches.length && <span role="status">No matching pages</span>}
          </nav>
        </div>
      </header>
    </>
  );
}

export function StudioFooter() {
  return (
    <footer className="studio-footer studio-footer-expanded">
      <div className="studio-footer-grid">
        <div className="studio-footer-brand">
          <Link href="/" className="studio-footer-wordmark">Dream Girl<span>Makeup &amp; Studio</span></Link>
          <p>Bridal makeup, hairstyling, nail art and skincare in Mathura.</p>
          <div className="social" aria-label="Social profiles">
            <a className="social-instagram" href={studioInstagram} aria-label="Instagram"><Image src="/brands/instagram.svg" width={19} height={19} unoptimized alt="" /></a>
            <a className="social-linkedin" href={studioLinkedIn} aria-label="LinkedIn"><Image src="/brands/linkedin.svg" width={19} height={19} unoptimized alt="" /></a>
          </div>
        </div>
        <div>
          <h2>Quick Links</h2>
          <nav aria-label="Footer">
            <Link href="/services">Our Services</Link>
            <Link href="/about">About the Studio</Link>
            <Link href="/gallery">Gallery</Link>
            <Link href="/booking">Book Appointment</Link>
          </nav>
        </div>
        <div className="studio-visit-column">
          <h2>Visit the Studio</h2>
          <address className="studio-footer-contact">
            <p><MapPin size={18} aria-hidden="true" /><span>Near New Bus Stand and Hotel Brijwasi Centrum, Mathura, Uttar Pradesh 281001</span></p>
            <p><Clock3 size={18} aria-hidden="true" /><span>Open daily: 10:00 AM – 8:00 PM (IST)</span></p>
            <a href="tel:+918273503801"><Phone size={18} aria-hidden="true" /><span>+91 82735 03801</span></a>
            <a href={studioMaps}><ArrowUpRight size={18} aria-hidden="true" /><span>Get directions</span></a>
          </address>
        </div>
        <div>
          <h2>Studio Policies</h2>
          <nav aria-label="Policies">
            <Link href="/terms">Terms &amp; Conditions</Link>
            <Link href="/privacy">Privacy Policy</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
