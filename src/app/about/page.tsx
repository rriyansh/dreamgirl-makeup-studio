import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Clock, MapPin, Phone } from 'lucide-react';
import { pageMetadata } from '../seo';
import { studioMaps, studioPortfolio } from '../studio-links';
import '../services/detail.css';

export const metadata = pageMetadata(
  'About Dream Girl Makeup & Studio, Mathura',
  'Meet Dream Girl Makeup & Studio near New Bus Stand in Mathura. Find studio hours, directions and advice for planning your bridal or salon visit.',
  '/about',
);

export default function AboutPage() {
  return (
    <main className="studio-inner studio-detail">
      <header className="studio-detail-heading">
        <Link href="/">Back to Dream Girl Studio</Link>
        <h1>About Dream Girl Makeup &amp; Studio</h1>
        <p>A Mathura beauty studio for bridal and occasion makeup, hairstyling, nail artistry and skincare.</p>
      </header>
      <section className="studio-detail-service" aria-labelledby="salon-visit">
        <div className="studio-detail-media about-route-media">
          <Image src="/images/studio/salon-lounge.webp" fill sizes="(max-width: 767px) 100vw, 46vw" alt="A nail salon interior with arched shelving and manicure chairs" />
        </div>
        <div className="studio-detail-service-copy">
          <h2 id="salon-visit">Plan Your Visit</h2>
          <p>Bring a reference photo if you have a look in mind. The studio can discuss your service, timing and a quote before you commit.</p>
          <address className="studio-visit-details">
            <a href={studioMaps}><MapPin size={18} aria-hidden="true" />Near New Bus Stand, near Hotel Brijwasi Centrum, Mathura, Uttar Pradesh 281001</a>
            <span><Clock size={18} aria-hidden="true" />Daily, 10:00 AM–8:00 PM IST</span>
            <a href="tel:+918273503801"><Phone size={18} aria-hidden="true" />+91 82735 03801</a>
          </address>
        </div>
      </section>
      <section className="studio-detail-content" aria-labelledby="studio-products">
        <h2 id="studio-products">Products &amp; Preferences</h2>
        <p>The studio is listed in the <a href="https://hair-salon-en.lorealprofessionnel.com/157404-dream-girl-makeup-studio">L’Oréal Professionnel salon finder</a>. Its <a href={studioPortfolio}>bridal portfolio</a> lists makeup brands such as MAC and Huda Beauty. Ask which products and polish ranges are available for your appointment.</p>
      </section>
      <section className="studio-detail-content" aria-labelledby="studio-prep">
        <h2 id="studio-prep">Before Your Appointment</h2>
        <p>Tell the studio about allergies or past reactions. Ask how tools are cleaned between clients, what applicators are used, and whether a patch test is appropriate for your service.</p>
        <Link href="/booking" className="studio-button">Plan an appointment <ArrowRight size={18} aria-hidden="true" /></Link>
      </section>
    </main>
  );
}
