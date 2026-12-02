import { Metadata } from 'next';
import { Header, Footer } from '@/components/layout';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'DreamGirl Makeup Studio Privacy Policy - How we collect, use, and protect your personal information.',
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen pt-20">
        <section className="section bg-background" aria-labelledby="privacy-title">
          <div className="container-custom max-w-3xl">
            <header className="section-header text-left max-w-none">
              <h1 id="privacy-title" className="text-display-md font-display font-medium text-text-primary">
                Privacy Policy
              </h1>
              <p className="section-subtitle text-left mx-0 mt-4">
                Last updated: December 2024
              </p>
            </header>

            <div className="mt-12 lg:mt-16 space-y-10 text-body-lg text-text-secondary leading-relaxed">
              <article>
                <h2 className="text-heading-lg text-text-primary mb-4">1. Information We Collect</h2>
                <p>
                  We collect information you provide directly to us when you book an appointment,
                  make an enquiry, or communicate with us. This includes:
                </p>
                <ul className="list-disc list-inside mt-4 space-y-2">
                  <li>Full name</li>
                  <li>Phone number and WhatsApp number</li>
                  <li>Email address</li>
                  <li>Service preferences and appointment details</li>
                  <li>Any additional information you choose to share</li>
                </ul>
              </article>

              <article>
                <h2 className="text-heading-lg text-text-primary mb-4">2. How We Use Your Information</h2>
                <p>
                  We use your information to:
                </p>
                <ul className="list-disc list-inside mt-4 space-y-2">
                  <li>Schedule and confirm appointments</li>
                  <li>Communicate about your booking via phone, WhatsApp, or email</li>
                  <li>Provide personalised service recommendations</li>
                  <li>Send service updates and promotional offers (with consent)</li>
                  <li>Improve our services and customer experience</li>
                </ul>
              </article>

              <article>
                <h2 className="text-heading-lg text-text-primary mb-4">3. Information Sharing</h2>
                <p>
                  We do not sell, trade, or rent your personal information to third parties.
                  We may share information only when:
                </p>
                <ul className="list-disc list-inside mt-4 space-y-2">
                  <li>Required by law or legal process</li>
                  <li>Necessary to protect our rights or safety</li>
                  <li>With service providers who assist in our operations (under strict confidentiality)</li>
                </ul>
              </article>

              <article>
                <h2 className="text-heading-lg text-text-primary mb-4">4. Data Security</h2>
                <p>
                  We implement appropriate security measures to protect your personal information
                  against unauthorised access, alteration, disclosure, or destruction. However,
                  no method of transmission over the Internet or electronic storage is 100% secure.
                </p>
              </article>

              <article>
                <h2 className="text-heading-lg text-text-primary mb-4">5. Your Rights</h2>
                <p>
                  You have the right to:
                </p>
                <ul className="list-disc list-inside mt-4 space-y-2">
                  <li>Access your personal information</li>
                  <li>Request correction of inaccurate data</li>
                  <li>Request deletion of your data</li>
                  <li>Opt out of promotional communications</li>
                  <li>Withdraw consent at any time</li>
                </ul>
                <p className="mt-4">
                  To exercise these rights, contact us at <a href="mailto:hello@dreamgirlmakeupstudio.com" className="text-primary hover:underline">hello@dreamgirlmakeupstudio.com</a>
                </p>
              </article>

              <article>
                <h2 className="text-heading-lg text-text-primary mb-4">6. Data Retention</h2>
                <p>
                  We retain your information only as long as necessary for the purposes
                  outlined in this policy, or as required by law. Booking records are typically
                  retained for 3 years after your last appointment.
                </p>
              </article>

              <article>
                <h2 className="text-heading-lg text-text-primary mb-4">7. Cookies & Analytics</h2>
                <p>
                  Our website uses essential cookies for functionality and optional analytics
                  cookies to understand visitor behaviour. You can manage cookie preferences
                  through your browser settings.
                </p>
              </article>

              <article>
                <h2 className="text-heading-lg text-text-primary mb-4">8. Changes to This Policy</h2>
                <p>
                  We may update this privacy policy from time to time. The updated version
                  will be posted on this page with a revised date. We encourage you to
                  review this policy periodically.
                </p>
              </article>

              <article>
                <h2 className="text-heading-lg text-text-primary mb-4">9. Contact Us</h2>
                <p>
                  If you have questions about this privacy policy or our data practices,
                  please contact us:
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