import type { Metadata } from "next";
import { studioInstagram, studioLinkedIn, studioMaps, studioPortfolio } from "./studio-links";

export const studioName = "Dream Girl Makeup & Studio";
const fallbackOrigin = "https://dreamgirlmakeupstudio.com";

function canonicalOrigin() {
  for (const value of [process.env.SITE_URL, process.env.VERCEL_PROJECT_PRODUCTION_URL, fallbackOrigin]) {
    if (!value?.trim()) continue;
    try {
      const normalized = value.trim();
      const origin = new URL(normalized.includes("://") ? normalized : `https://${normalized}`);
      if (origin.protocol === "https:" || origin.protocol === "http:") return origin.origin;
    } catch {
      // Try the next configured hostname.
    }
  }
  return fallbackOrigin;
}

export const studioOrigin = canonicalOrigin();

export function absoluteUrl(path: `/${string}`) {
  return new URL(path, studioOrigin).toString();
}

export const studioRoutes = ["/", "/services", "/gallery", "/about", "/booking", "/terms", "/privacy"] as const;
// Shared links use the studio’s confirmed public host, even if a deployment
// supplies an old production origin or runs on a protected preview hostname.
const shareOrigin = "https://dreamgirlmakeup.vercel.app";
const socialImage = new URL("/og-preview.png?v=blush-signature", shareOrigin).toString();
const socialImageAlt = "Dream Girl Makeup and Studio. Luxury Salon | Best Celebrity Signature";

export function pageMetadata(title: string, description: string, path: `/${string}`): Metadata {
  const url = absoluteUrl(path);
  return {
    metadataBase: new URL(studioOrigin),
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: studioName,
      title,
      description,
      url: new URL(path, shareOrigin).toString(),
      images: [{ url: socialImage, width: 1200, height: 630, type: "image/png", alt: socialImageAlt }],
    },
    twitter: { card: "summary_large_image", title, description, images: [{ url: socialImage, alt: socialImageAlt }] },
  };
}

export const homeDescription = "Book bridal and occasion makeup, hairstyling, facials, nail extensions and nail art at Dream Girl Makeup & Studio near New Bus Stand, Mathura.";

export const studioBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  "@id": `${absoluteUrl("/")}#studio`,
  name: studioName,
  description: homeDescription,
  url: absoluteUrl("/"),
  image: [absoluteUrl("/og-preview.png")],
  logo: absoluteUrl("/media/dream-girl-logo.png"),
  telephone: "+918273503801",
  hasMap: studioMaps,
  sameAs: [studioInstagram, studioLinkedIn, studioPortfolio],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Near New Bus Stand and Hotel Brijwasi Centrum, Shanti Nagar",
    addressLocality: "Mathura",
    addressRegion: "Uttar Pradesh",
    postalCode: "281001",
    addressCountry: "IN",
  },
  openingHoursSpecification: [{
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "10:00",
    closes: "20:00",
  }],
  priceRange: "₹2,000–₹18,000 (published makeup starting estimates)",
  currenciesAccepted: "INR",
};
