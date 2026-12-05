import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { homeDescription, pageMetadata, studioBusinessSchema } from "./seo";
import { StudioHeader, StudioFooter } from "./studio-shell";
import "../styles/globals.css";
import "./studio.css";
import "./storefront.css";
import "./enterprise.css";
import "./editorial.css";

const inter = localFont({
  src: "./fonts/inter.woff2",
  variable: "--font-inter",
  display: "swap",
  weight: "400 600",
  preload: true,
});
const plusJakarta = localFont({
  src: "./fonts/plus-jakarta-sans.woff2",
  variable: "--font-plus-jakarta",
  display: "swap",
  weight: "600 800",
  preload: true,
});

const garamond = localFont({
  src: [
    { path: "./fonts/eb-garamond.woff2", weight: "400 700", style: "normal" },
    { path: "./fonts/eb-garamond-italic.woff2", weight: "400 700", style: "italic" },
  ],
  variable: "--font-eb-garamond",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  ...pageMetadata("Bridal Makeup & Luxury Salon in Mathura | Dream Girl Studio", homeDescription, "/"),
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

export const viewport: Viewport = {
  themeColor: "#f3ebe1",
  viewportFit: "cover",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${plusJakarta.variable} ${garamond.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(studioBusinessSchema).replace(/</g, "\\u003c") }}
        />
      </head>
      <body className="bg-background text-text-primary font-sans antialiased">
        <StudioHeader />
        <div id="studio-content" tabIndex={-1}>{children}</div>
        <StudioFooter />
      </body>
    </html>
  );
}
