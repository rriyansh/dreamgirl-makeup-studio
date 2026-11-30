export const SITE = {
  name: "DreamGirl Makeup Studio",
  // TODO: VERIFY with owner - do not use this placeholder as a real number
  phoneDisplay: "+91 XXXXX XXXXX",
  phoneHref: "tel:+91XXXXXXXXXX",
  whatsapp: "91XXXXXXXXXX",
  address: "DreamGirl Makeup Studio, Mathura, Uttar Pradesh",
  hoursLabel: "Open Daily: 10:00 AM - 8:30 PM",
  hours: { open: "10:00", close: "20:30", timezone: "Asia/Kolkata" },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=DreamGirl+Makeup+Studio+Mathura",
  instagram: "",
  facebook: "",
};

export function buildWhatsAppUrl(data: {
  name: string;
  phone: string;
  service: string;
  date: string;
}) {
  const clean = (v: string) =>
    v.replace(/[\n\r\t]/g, " ").trim().slice(0, 60);
  const msg = `New Appointment Enquiry - DreamGirl Makeup Studio\nName: ${clean(data.name)}\nPhone: ${clean(data.phone)}\nService: ${clean(data.service)}\nPreferred Date: ${clean(data.date)}\nSource: website`;
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;
}
