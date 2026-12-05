import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { pageMetadata } from '../seo';
import { studioLinkedIn, studioPortfolio } from '../studio-links';
import './detail.css';

export const metadata = pageMetadata(
  'Bridal Makeup, Hair Care & Nail Art in Mathura',
  'Browse bridal and party makeup, hair styling, beauty services, facials, manicures and nail extensions at Dream Girl Makeup & Studio in Mathura.',
  '/services',
);

const groups = [
  {
    id: 'makeup',
    title: 'Makeup',
    description: 'HD and airbrush bridal makeup, plus lighter looks for engagements and other events. Share your outfit, venue and ready-by time so the studio can price makeup, hair, lashes and saree or dupatta draping together.',
    photo: 'bridal-portrait',
    alt: 'Indian bridal makeup portrait with a red veil and gold jewelry',
    items: [
      'Bridal Makeup', 'Engagement Makeup', 'Party Makeup', 'Airbrush Makeup',
      'HD Makeup', 'Kryolan Waterproof Makeup', 'Light Makeup', 'Fashion Show / Portfolio Shoot Makeup',
    ],
  },
  {
    id: 'hair',
    title: 'Hair Care',
    description: 'Book occasion styling, hair spa or a GK Hair keratin service. For colour, straightening or smoothing, share your recent treatment history so the stylist can advise what suits your hair.',
    photo: 'service-hair',
    alt: 'Long, layered hair styled in loose waves at a salon station',
    items: [
      'Hair Styling', 'Hair Straightening', 'Hair Smoothening', 'Hair Rebonding',
      'Cysteine Hair Treatment', 'Hair Colouring', 'GK Hair Keratin Treatment', 'Hair Spa',
      'Hair Loss Treatment', 'Dandruff Treatment', 'Hair Weaving / Fixing',
    ],
  },
  {
    id: 'skin',
    title: 'Skin & Face',
    description: 'Facials, waxing and head massage are available. If you have a recent peel, irritation or a product sensitivity, ask the studio whether to allow extra time before an event.',
    photo: 'service-facial',
    alt: 'A beauty professional applying a facial treatment',
    items: ['Facial', 'Skin Treatment', 'Waxing', 'Head Massage'],
  },
  {
    id: 'nails',
    title: 'Nails & Other',
    description: 'Choose a manicure, pedicure, nail art or extensions. Send your reference design and mention any existing product so the studio can include removal and nail art in the quote.',
    photo: 'swirl-nail-art',
    alt: 'Glossy almond nails finished with white swirl nail art',
    items: ['Pedicure', 'Manicure', 'Nail Art', 'Gel Nail Extensions', 'False Lash Extensions', 'Draping (saree draping)'],
  },
] as const;

const publishedPrices = [
  ['Party makeup for family', '₹2,000 per person'],
  ['Engagement makeup', '₹10,000'],
  ['Bridal makeup', '₹12,000 per function'],
  ['Airbrush makeup', '₹16,000'],
  ['Outstation makeup', '₹18,000 per function'],
] as const;

export default function ServicesPage() {
  return (
    <main className="studio-inner studio-detail">
      <header className="studio-detail-heading">
        <h1>Makeup &amp; Salon Services</h1>
        <p>Bridal and occasion makeup, hair care, facials and nail services near New Bus Stand, Mathura. See the treatments below and ask the studio for a current quote.</p>
      </header>
      <div className="studio-detail-service-list">
        {groups.map(({ id, title, description, photo, alt, items }) => (
          <section className="studio-detail-service" id={id} tabIndex={-1} aria-labelledby={`service-${id}`} key={id}>
            <div className="studio-detail-media service-route-media">
              <Image src={`/images/studio/${photo}.webp`} fill sizes="(max-width: 767px) 100vw, 46vw" alt={alt} />
            </div>
            <div className="studio-detail-service-copy">
              <h2 id={`service-${id}`}>{title}</h2>
              <p>{description}</p>
              <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          </section>
        ))}
      </div>
      <section className="studio-detail-content" aria-labelledby="service-prices">
        <h2 id="service-prices">Published Starting Prices</h2>
        <p>These rates are listed on the studio’s <a href={studioPortfolio}>WedMeGood profile</a>. Call for the current price, what is included, and any travel or add-on charges. Ask for individual quotes for hair, skin and nail services. The studio’s <a href={studioLinkedIn}>hair service listing</a> includes GK Hair keratin and hair spa.</p>
        <dl className="studio-prices">
          {publishedPrices.map(([service, price]) => <div key={service}><dt>{service}</dt><dd>{price}</dd></div>)}
        </dl>
        <Link href="/booking" className="studio-button">Plan an appointment <ArrowRight size={18} aria-hidden="true" /></Link>
      </section>
    </main>
  );
}
