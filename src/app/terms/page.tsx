import { Metadata } from 'next';
import { Header, Footer } from '@/components/layout';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'DreamGirl Makeup Studio Terms of Service - Terms and conditions for using our website and booking services.',
  robots: { index: true, follow: true },
};

export default function TermsPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen pt-20">
        <section className="section bg-background" aria-labelledby="terms-title">
          <div className="container-custom max-w-3xl">
            <header className="section-header text-left max-w-none">
              <h1 id="terms-title" className="text-display-md font-display font-medium text-text-primary">
                Terms of Service
              </h1>
              <p className="section-subtitle text-left mx-0 mt-4">
                Last updated: December 2024
              </p>
            </header>

            <div className="mt-12 lg:mt-16 space-y-10 text-body-lg text-text-secondary leading-relaxed">
              <article>
                <h2 className="text-heading-lg text-text-primary mb-4">1. Acceptance of Terms</h2>
                <p>
                  By accessing and using the DreamGirl Makeup Studio website and booking services,
                  you agree to be bound by these Terms of Service. If you do not agree with any
                  part of these terms, please do not use our services.
                </p>
              </article>

              <article>
                <h2 className="text-heading-lg text-text-primary mb-4">2. Booking & Appointments</h2>
                <p>
                  <strong>Booking Requests:</strong> Submitting a booking form or WhatsApp enquiry
                  constitutes a request for an appointment, not a confirmed booking.
                </p>
                <p className="mt-4">
                  <strong>Confirmation:</strong> Appointments are only confirmed when our front desk
                  contacts you to verify availability and finalise the details. We aim to respond
                  within 2 hours during business hours (10:00 AM – 8:30 PM daily).
                </p>
                <p className="mt-4">
                  <strong>Cancellation & Rescheduling:</strong> We request at least 24 hours' notice
                  for cancellations or rescheduling. Late cancellations (less than 24 hours) or
                  no-shows may incur a fee of 50% of the service value.
                </p>
                <p className="mt-4">
                  <strong>Late Arrival:</strong> If you arrive more than 15 minutes late, we may
                  need to adjust your service or reschedule to accommodate other clients.
                </p>
              </article>

              <article>
                <h2 className="text-heading-lg text-text-primary mb-4">3. Pricing & Payment</h2>
                <p>
                  <strong>Enquiry-Based Pricing:</strong> Most services are priced on enquiry as they
                  are customised to your requirements. Price ranges shown are indicative only.
                </p>
                <p className="mt-4">
                  <strong>Final Quote:</strong> A final price will be provided during consultation
                  or when booking is confirmed, based on service complexity, duration, and products used.
                </p>
                <p className="mt-4">
                  <strong>Payment Methods:</strong> We accept Cash, Credit/Debit Cards, UPI, and Bank Transfer.
                  Payment is due on the day of service unless otherwise arranged.
                </p>
                <p className="mt-4">
                  <strong>Advance Payments:</strong> For bridal packages and large bookings, a 30–50%
                  non-refundable advance may be required to secure your date.
                </p>
              </article>

              <article>
                <h2 className="text-heading-lg text-text-primary mb-4">4. Services</h2>
                <p>
                  All services are performed by trained professionals using premium products.
                  Results may vary based on individual skin/hair type, condition, and aftercare.
                </p>
                <p className="mt-4">
                  <strong>Allergies & Sensitivities:</strong> Please inform us of any allergies,
                  skin conditions, or sensitivities before your service. We conduct patch tests
                  for chemical treatments upon request.
                </p>
                <p className="mt-4">
                  <strong>Service Modifications:</strong> We reserve the right to modify or decline
                  services if we believe they may cause harm or are unsuitable for your condition.
                </p>
              </article>

              <article>
                <h2 className="text-heading-lg text-text-primary mb-4">5. Client Conduct</h2>
                <p>
                  We strive to provide a safe, respectful environment for all clients and staff.
                  We reserve the right to refuse service to anyone who is disruptive, abusive,
                  under the influence of alcohol/drugs, or behaves inappropriately.
                </p>
              </article>

              <article>
                <h2 className="text-heading-lg text-text-primary mb-4">6. Liability</h2>
                <p>
                  While we take utmost care, DreamGirl Makeup Studio is not liable for:
                </p>
                <ul className="list-disc list-inside mt-4 space-y-2">
                  <li>Allergic reactions not disclosed prior to service</li>
                  <li>Damage to personal belongings</li>
                  <li>Dissatisfaction with subjective aesthetic outcomes</li>
                  <li>Services affected by client non-compliance with aftercare instructions</li>
                </ul>
                <p className="mt-4">
                  Our liability is limited to the value of the service provided.
                </p>
              </article>

              <article>
                <h2 className="text-heading-lg text-text-primary mb-4">7. Intellectual Property</h2>
                <p>
                  All content on this website — including images, text, logos, and designs — is
                  the intellectual property of DreamGirl Makeup Studio. Unauthorised use,
                  reproduction, or distribution is prohibited.
                </p>
                <p className="mt-4">
                  Client photographs taken during services may be used for our portfolio and
                  marketing with your consent. You may opt out at any time.
                </p>
              </article>

              <article>
                <h2 className="text-heading-lg text-text-primary mb-4">8. Force Majeure</h2>
                <p>
                  We are not responsible for delays or inability to provide services due to
                  circumstances beyond our control, including natural disasters, government
                  restrictions, pandemics, or other force majeure events.
                </p>
              </article>

              <article>
                <h2 className="text-heading-lg text-text-primary mb-4">9. Governing Law</h2>
                <p>
                  These terms are governed by the laws of India. Any disputes shall be subject
                  to the exclusive jurisdiction of courts in Mathura, Uttar Pradesh.
                </p>
              </article>

              <article>
                <h2 className="text-heading-lg text-text-primary mb-4">10. Changes to Terms</h2>
                <p>
                  We may update these terms from time to time. Continued use of our services
                  after changes constitutes acceptance of the new terms.
                </p>
              </article>

              <article>
                <h2 className="text-heading-lg text-text-primary mb-4">11. Contact Us</h2>
                <p>
                  For questions about these terms, please contact us:
                </p>
                <address className="not-italic mt-4 text-body-lg text-text-secondary leading-relaxed">
                  DreamGirl Makeup Studio<br />
                  [Studio Address Line 1]<br />
                  Mathura, Uttar Pradesh [PIN CODE], India<br />
                  Phone: +91 XXXXX XXXXX<br />
                  Email: <a href="mailto:hello@dreamgirlmakeupstudio.com" className="text-primary hover:underline">hello@dreamgirlmakeupstudio.com</a>
                </address>
              </article>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}