import { MapPin, Phone } from 'lucide-react';
import { pageMetadata } from '../seo';
import { studioMaps } from '../studio-links';
import '../services/detail.css';

export const metadata = pageMetadata(
  'Privacy Policy',
  'How Dream Girl Makeup & Studio in Mathura handles appointment enquiries, WhatsApp messages, cookies and requests about personal information.',
  '/privacy',
);

export default function PrivacyPage() {
  return (
    <main className="studio-inner studio-detail">
      <header className="studio-detail-heading">
        <h1>Privacy Policy</h1>
        <p>This notice covers this website and the appointment information you share with Dream Girl Makeup &amp; Studio in Mathura.</p>
      </header>
      <section className="studio-detail-content" aria-labelledby="privacy-collection">
        <h2 id="privacy-collection">What we collect and why</h2>
        <p>The appointment form asks for your name, mobile number, requested service, and preferred date and time. Notes are optional. The studio uses information you choose to send to answer enquiries, arrange or change appointments, and keep the appointment history needed to provide the service.</p>
        <p>Please do not include medical records, identity documents, passwords or payment information in the form. A parent or guardian should contact the studio when arranging an appointment for a child.</p>
      </section>
      <section className="studio-detail-content" aria-labelledby="privacy-whatsapp">
        <h2 id="privacy-whatsapp">Your draft and WhatsApp</h2>
        <p>The form keeps your draft in the current page. The website does not send it to a booking database or require an account. When you choose to open WhatsApp, that service receives the prefilled text; you can review, edit or discard it before sending. The studio receives the message only if you send it. You can also call instead.</p>
        <p>WhatsApp handles your information under its own <a href="https://www.whatsapp.com/legal/privacy-policy">privacy policy</a>. Sending an appointment enquiry does not reserve a time.</p>
      </section>
      <section className="studio-detail-content" aria-labelledby="privacy-cookies">
        <h2 id="privacy-cookies">Cookies, hosting and sharing</h2>
        <p>This website does not set advertising cookies or use form entries for ad targeting. Our host, <a href="https://vercel.com/legal/privacy-notice">Vercel</a>, may process technical information such as IP address, browser and request time to operate and protect the site. External sites, including Google Maps and WhatsApp, may apply their own cookie and privacy settings when you open them.</p>
        <p>We do not sell personal information. We use information to handle your enquiry and may share it with providers needed to deliver hosting or messaging, or where the law requires disclosure.</p>
      </section>
      <section className="studio-detail-content" aria-labelledby="privacy-rights">
        <h2 id="privacy-rights">Retention and your choices</h2>
        <p>The studio keeps appointment records only for as long as needed for the enquiry, service or a legal obligation. Contact us to ask for access to your information, correct it, request erasure, or withdraw consent. We may need to verify your identity; withdrawing consent may prevent us from handling an active enquiry, and some records may need to be kept by law.</p>
        <p>The <a href="https://www.indiacode.nic.in/indiacode/handle/123456789/1999?locale=en">Information Technology Act, 2000</a> and the <a href="https://upload.indiacode.nic.in/showfile?actid=AC_CEN_45_76_00001_200021_1517807324077&amp;filename=GSR313E_10511%281%29_0.pdf&amp;type=rule">2011 SPDI Rules</a> apply where relevant. The <a href="https://www.meity.gov.in/documents/act-and-policies/digital-personal-data-protection-rules-2025-gDOxUjMtQWa?pageTitle=Digital-Personal-Data-Protection-Rules-2025">Digital Personal Data Protection Act, 2023 and its rules</a> take effect in phases. When available under applicable law, you may take an eligible unresolved grievance to the Data Protection Board of India after first raising it with the studio.</p>
      </section>
      <section className="studio-detail-content" aria-labelledby="privacy-contact">
        <h2 id="privacy-contact">Privacy requests and grievances</h2>
        <p>Contact Dream Girl Makeup &amp; Studio and say that your request concerns privacy. Explain what you want us to check or change without sharing unrelated sensitive information.</p>
        <address className="studio-visit-details">
          <a href="tel:+918273503801"><Phone size={18} aria-hidden="true" />+91 82735 03801</a>
          <a href={studioMaps}><MapPin size={18} aria-hidden="true" />Near New Bus Stand, Mathura, Uttar Pradesh 281001</a>
        </address>
      </section>
    </main>
  );
}
