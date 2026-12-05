import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { pageMetadata } from "../seo";

export const metadata = pageMetadata(
  "Privacy Policy",
  "Learn how Dream Girl Makeup & Studio handles details entered in its appointment planner and information shared with the Mathura salon.",
  "/privacy",
);

export default function Page() {
  return (
    <main className="studio-legal studio-inner">
      <Link href="/"><ArrowLeft size={18} aria-hidden="true" /> Dream Girl Studio</Link>
      <h1>Privacy Policy</h1>
      <section>
        <h2>Appointment details</h2>
        <p>
          The appointment planner asks for your name, phone number, service, preferred date and time,
          and optional notes. Reviewing these details keeps them on this page; it does not send a
          message to the studio or reserve an appointment. If you call to confirm, the studio uses the
          details you share to discuss availability and arrange your visit. Avoid putting sensitive
          information in the optional notes.
        </p>
      </section>
      <section>
        <h2>What the website stores</h2>
        <p>
          The planner keeps entries in browser memory while the page is open and does not submit them
          to a booking database. It does not ask for payment details or ask you to register an account.
          The hosting provider may process technical details such as IP addresses and timestamps to
          deliver the site.
        </p>
      </section>
      <section>
        <h2>Your choices and rights</h2>
        <p>
          You may leave the form at any time or call instead. Contact the studio to request access,
          correction, erasure, withdrawal of consent, or grievance resolution. Information needed for
          an active appointment or legal obligation may need to be retained. If an eligible grievance
          remains unresolved, you may approach the Data Protection Board of India in accordance with
          applicable law.
        </p>
      </section>
      <a href="tel:+918273503801">Contact the studio: +91 82735 03801</a>
    </main>
  );
}
