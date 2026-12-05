import type { Metadata } from 'next';
import ServicesBackLink from './back-link';
import '../studio.css';

export const metadata: Metadata = {
  title: 'Our Services',
  description: 'Explore makeup, hair care, skin care, and nail services at Dream Girl Studio in Mathura.',
};

type ServiceGroup = {
  id: string;
  title: string;
  items: readonly string[];
};

const groups = [
  {
    id: 'makeup',
    title: 'Makeup',
    items: [
      'Bridal Makeup',
      'Engagement Makeup',
      'Party Makeup',
      'Airbrush Makeup',
      'HD Makeup',
      'Kryolan Waterproof Makeup',
      'Light Makeup',
      'Fashion Show / Portfolio Shoot Makeup',
    ],
  },
  {
    id: 'hair',
    title: 'Hair Care',
    items: [
      'Hair Styling',
      'Hair Straightening',
      'Hair Smoothening',
      'Hair Rebonding',
      'Cysteine Hair Treatment',
      'Hair Colouring',
      'Hair Loss Treatment',
      'Dandruff Treatment',
      'Hair Weaving / Fixing',
    ],
  },
  {
    id: 'skin',
    title: 'Skin & Face',
    items: ['Facial', 'Skin Treatment', 'Waxing', 'Head Massage'],
  },
  {
    id: 'nails',
    title: 'Nails & Other',
    items: [
      'Pedicure',
      'Manicure',
      'Nail Art',
      'Artificial Nail Extension',
      'False Lash Extensions',
      'Draping (saree draping)',
    ],
  },
] as const satisfies readonly ServiceGroup[];

export default function ServicesPage() {
  return (
    <main className="services-page">
      <ServicesBackLink />
      <h1>Our Services</h1>
      <div>
        {groups.map(({ id, title, items }) => (
          <section id={id} tabIndex={-1} aria-labelledby={`service-${id}`} key={id}>
            <h2 id={`service-${id}`}>{title}</h2>
            <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
        ))}
      </div>
      <p>
        Home services and outstation travel are available. Outstation makeup is ₹18,000 per function.
        Premium brands include MAC, Huda Beauty, NARS and YSL Beauty.
      </p>
    </main>
  );
}
