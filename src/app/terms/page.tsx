import Link from "next/link";
export const metadata = {
  title: "Terms & Conditions",
  description:
    "Terms & Conditions for studio appointments and WhatsApp enquiries.",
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
        Terms & Conditions
      </h1>
      <section style={{ marginBottom: "1.5rem" }}>
        <h2 style={{ fontSize: "1.125rem", marginBottom: 6 }}>Appointments</h2>
        <p>
          The form opens a WhatsApp enquiry. An appointment is confirmed when
          the studio agrees to the date, time, service and price with you. Times
          shown for booking are Indian Standard Time.
        </p>
      </section>
      <section style={{ marginBottom: "1.5rem" }}>
        <h2 style={{ fontSize: "1.125rem", marginBottom: 6 }}>
          Offers and changes
        </h2>
        <p>
          Ask the studio to confirm package availability, validity, inclusions,
          prices and any cancellation terms before committing to a booking.
          Contact the studio directly to change or cancel an appointment.
        </p>
      </section>
      <section style={{ marginBottom: "1.5rem" }}>
        <h2 style={{ fontSize: "1.125rem", marginBottom: 6 }}>
          Website content
        </h2>
        <p>
          Lookbook photographs illustrate styling ideas. Discuss the desired
          result, timing, product preferences and relevant sensitivities with
          the artist before the service. Your statutory consumer rights continue
          to apply.
        </p>
      </section>
      <a href="tel:+918273503801">Contact the studio · +91 82735 03801</a>
    </main>
  );
}
