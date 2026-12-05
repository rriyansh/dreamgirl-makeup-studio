import { Clock3, MapPin, Phone } from "lucide-react";
import { pageMetadata } from "../seo";
import { studioMaps } from "../studio-links";
import { BookingForm } from "./booking-form";

export const metadata = pageMetadata(
  "Book a Salon Appointment in Mathura",
  "Plan bridal makeup, party glam, nail art, hair styling or skincare at Dream Girl Makeup & Studio near New Bus Stand, Mathura. Request a time and confirm availability with the studio on WhatsApp.",
  "/booking",
);

export default function BookingPage() {
  return (
    <main className="studio-inner appointment-page">
      <h1>Book an appointment</h1>
      <p className="appointment-page-intro">
        Choose a service, date and preferred time. Review your details, then send your request on WhatsApp.
        The studio will confirm availability, the quote and any preparation instructions.
      </p>
      <section className="appointment-page-form" aria-label="Appointment planner">
        <BookingForm idPrefix="studio-appointment" />
      </section>
      <section aria-labelledby="booking-visit">
        <h2 id="booking-visit">Visit or call the studio</h2>
        <ul className="appointment-contact">
          <li><Clock3 size={18} aria-hidden="true" /> Daily, 10:00 AM to 8:00 PM IST</li>
          <li><MapPin size={18} aria-hidden="true" /> <a href={studioMaps}>Near New Bus Stand, Shanti Nagar, Mathura</a></li>
          <li><Phone size={18} aria-hidden="true" /> <a href="tel:+918273503801">+91 82735 03801</a></li>
        </ul>
      </section>
    </main>
  );
}
