import Link from 'next/link';
import { Phone } from 'lucide-react';
import { pageMetadata } from '../seo';
import '../services/detail.css';

export const metadata = pageMetadata(
  'Terms & Conditions',
  'Read how to confirm, change or cancel a makeup or salon appointment with Dream Girl Makeup & Studio in Mathura.',
  '/terms',
);

export default function TermsPage() {
  return (
    <main className="studio-inner studio-detail">
      <header className="studio-detail-heading">
        <h1>Terms &amp; Conditions</h1>
        <p>What to confirm with the Mathura studio before your appointment.</p>
      </header>
      <section className="studio-detail-content" aria-labelledby="terms-appointments">
        <h2 id="terms-appointments">Appointments</h2>
        <p>Review your preferred service and time, then choose WhatsApp to open a prefilled appointment enquiry. The studio only receives it if you send it. A requested time is not held or booked until the studio replies to confirm availability, the service and the price. Times on this website are Indian Standard Time.</p>
      </section>
      <section className="studio-detail-content" aria-labelledby="terms-quote">
        <h2 id="terms-quote">Quotes, Deposits &amp; Changes</h2>
        <p>Confirm package inclusions, travel or add-on fees, and any taxes or deposit requirements with the studio. This site does not accept payments. Ask the studio about the cancellation or rescheduling terms before paying a deposit; contact it directly if your plans change.</p>
      </section>
      <section className="studio-detail-content" aria-labelledby="terms-photo">
        <h2 id="terms-photo">Reference Photos &amp; Preferences</h2>
        <p>Gallery images can illustrate styling ideas but do not guarantee a particular result. Discuss your preferences, timing, allergies and sensitivities with your artist. Nothing on this page is intended to limit your statutory consumer rights.</p>
        <Link href="/privacy">Read the Privacy Policy</Link>
      </section>
      <a className="studio-button" href="tel:+918273503801"><Phone size={18} aria-hidden="true" />Call the studio</a>
    </main>
  );
}
