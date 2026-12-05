import Link from "next/link";
export const metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for studio appointments and WhatsApp enquiries.",
};
export default function Page() {
  return (
    <main
      style={{
        maxWidth: 720,
        margin: "auto",
        padding: "clamp(24px,6vw,72px) 20px",
        fontFamily: "var(--font-dm-sans)",
      }}
    >
      <Link href="/">← Dream Girl Studio</Link>
      <h1 style={{ fontSize: "2rem", margin: "2rem 0", fontWeight: 700 }}>
        Privacy Policy
      </h1>
      <section style={{ marginBottom: "1.5rem" }}>
        <h2 style={{ fontSize: "1.125rem", marginBottom: 6 }}>
          Your booking enquiry
        </h2>
        <p>
          The form asks for your name, phone number, service, and preferred date
          and time. Selecting Continue to WhatsApp passes those fields to
          WhatsApp as a draft. The studio receives the message when you send it
          and uses it to discuss availability and arrange your appointment.
        </p>
      </section>
      <section style={{ marginBottom: "1.5rem" }}>
        <h2 style={{ fontSize: "1.125rem", marginBottom: 6 }}>
          What the website stores
        </h2>
        <p>
          The booking form keeps entries in browser memory while the page is
          open. It has no booking database, payment fields, account
          registration, or advertising trackers. Hosting providers may process
          technical request details such as IP addresses and timestamps to
          deliver the site. WhatsApp processes data under its own privacy
          policy.
        </p>
      </section>
      <section style={{ marginBottom: "1.5rem" }}>
        <h2 style={{ fontSize: "1.125rem", marginBottom: 6 }}>
          Your choices and rights
        </h2>
        <p>
          You may leave the form at any time or call instead. Contact the studio
          to request access, correction, erasure, withdrawal of consent, or
          grievance resolution. Information needed for an active appointment or
          legal obligation may need to be retained. If an eligible grievance
          remains unresolved, you may approach the Data Protection Board of
          India in accordance with applicable law.
        </p>
      </section>
      <a href="tel:+918273503801">Contact the studio · +91 82735 03801</a>
    </main>
  );
}
