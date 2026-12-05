import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { pageMetadata } from '../seo';
import { studioPortfolio } from '../studio-links';
import ServicesBackLink from './back-link';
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
    description: 'Explore bridal, engagement and event looks, from light makeup to HD and airbrush finishes. Confirm what your package includes, such as hairstyling or draping, before you book.',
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
    description: 'Discuss your length, texture, treatment history and preferred finish, especially before booking colour, straightening or smoothing.',
    photo: 'service-hair',
    alt: 'Long, layered hair styled in loose waves at a salon station',
    items: [
      'Hair Styling', 'Hair Straightening', 'Hair Smoothening', 'Hair Rebonding',
      'Cysteine Hair Treatment', 'Hair Colouring', 'Hair Loss Treatment',
      'Dandruff Treatment', 'Hair Weaving / Fixing',
    ],
  },
  {
    id: 'skin',
    title: 'Skin & Face',
    description: 'Ask what a facial or waxing service involves and tell the studio about product sensitivities or recent treatments so you can decide if it is suitable.',
    photo: 'service-facial',
    alt: 'A beauty professional applying a facial treatment',
    items: ['Facial', 'Skin Treatment', 'Waxing', 'Head Massage'],
  },
  {
    id: 'nails',
    title: 'Nails & Other',
    description: 'Choose manicure, pedicure, extensions or a nail-art design. Confirm length, shape, product choices and whether removal is included.',
    photo: 'swirl-nail-art',
    alt: 'Glossy almond nails finished with white swirl nail art',
    items: ['Pedicure', 'Manicure', 'Nail Art', 'Artificial Nail Extension', 'False Lash Extensions', 'Draping (saree draping)'],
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
        <ServicesBackLink />
        <h1>Makeup &amp; Salon Services</h1>
        <p>Explore bridal and occasion makeup, hair care, skin services and nail artistry at Dream Girl Makeup &amp; Studio near New Bus Stand, Mathura.</p>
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
        <p>These rates are listed on the studio’s <a href={studioPortfolio}>WedMeGood profile</a>. Call for the current price, what is included, and any travel or add-on charges. Ask for individual quotes for hair, skin and nail services.</p>
        <dl className="studio-prices">
          {publishedPrices.map(([service, price]) => <div key={service}><dt>{service}</dt><dd>{price}</dd></div>)}
        </dl>
        <Link href="/booking" className="studio-button">Plan an appointment <ArrowRight size={18} aria-hidden="true" /></Link>
      </section>
    </main>
  );
}
