import Link from 'next/link';

const groups = [
  ['Makeup', ['Bridal Makeup', 'Engagement Makeup', 'Party Makeup', 'Airbrush Makeup', 'HD Makeup', 'Kryolan Waterproof Makeup', 'Light Makeup', 'Fashion Show / Portfolio Shoot Makeup']],
  ['Hair Care', ['Hair Styling', 'Hair Straightening', 'Hair Smoothening', 'Hair Rebonding', 'Cysteine Hair Treatment', 'Hair Colouring', 'Hair Loss Treatment', 'Dandruff Treatment', 'Hair Weaving / Fixing']],
  ['Skin & Face', ['Facial', 'Skin Treatment', 'Waxing', 'Head Massage']],
  ['Nails & Other', ['Pedicure', 'Manicure', 'Nail Art', 'Artificial Nail Extension', 'False Lash Extensions', 'Draping (saree draping)']],
];

export default function ServicesPage() {
  return <main className="services-page"><Link href="/">← Back to Dream Girl Studio</Link><h1>Our Services</h1><p>Home services and outstation travel are available. Outstation makeup is ₹18,000 per function. Premium brands include MAC, Huda Beauty, NARS and YSL Beauty.</p><div>{groups.map(([title, items]) => <section key={title as string}><h2>{title as string}</h2><ul>{(items as string[]).map((item) => <li key={item}>{item}</li>)}</ul></section>)}</div></main>;
}
