import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import '../styles/globals.css';

const inter = localFont({ src: './fonts/inter.woff2', variable: '--font-inter', display: 'swap', weight: '300 700', preload: false });
const dmSans = localFont({ src: './fonts/dm-sans.woff2', variable: '--font-dm-sans', display: 'swap', weight: '300 700' });
const plusJakarta = localFont({ src: './fonts/plus-jakarta-sans.woff2', variable: '--font-plus-jakarta', display: 'swap', weight: '400 700', preload: false });
const ebGaramond = localFont({ src: './fonts/eb-garamond.woff2', variable: '--font-eb-garamond', display: 'swap', weight: '400 700' });
const sofia = localFont({ src: './fonts/sofia.woff2', variable: '--font-sofia', display: 'swap', weight: '400' });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'https://dreamgirlmakeupstudio.com'),
  title: {
    default: 'DreamGirl Makeup Studio — Luxury Bridal Makeup & Beauty Salon in Mathura',
    template: '%s | DreamGirl Makeup Studio',
  },
  description:
    'Premium bridal makeup, hair styling, and skincare studio in Mathura, Uttar Pradesh. HD and airbrush makeup, pre-bridal packages, nail art, and personalised beauty experiences. Open daily 10:00 AM to 8:00 PM.',
  keywords: [
    'bridal makeup',
    'makeup artist',
    'beauty salon',
    'hair styling',
    'skin care',
    'nail art',
    'Mathura',
    'Uttar Pradesh',
    'wedding makeup',
    'airbrush makeup',
    'HD makeup',
    'pre-bridal packages',
    'bridal hair',
    'keratin treatment',
  ],
  authors: [{ name: 'DreamGirl Makeup Studio' }],
  creator: 'DreamGirl Makeup Studio',
  publisher: 'DreamGirl Makeup Studio',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://dreamgirlmakeupstudio.com',
    siteName: 'DreamGirl Makeup Studio',
    title: 'DreamGirl Makeup Studio — Luxury Bridal Makeup & Beauty Salon in Mathura',
    description:
      'Premium bridal makeup, hair styling, and skincare studio in Mathura, Uttar Pradesh. HD and airbrush makeup, pre-bridal packages, nail art, and personalised beauty experiences.',
    images: [
      {
        url: '/images/gallery/image1.jpg',
        width: 1200,
        height: 630,
        alt: 'DreamGirl Makeup Studio - Luxury Bridal Makeup in Mathura',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DreamGirl Makeup Studio — Luxury Bridal Makeup in Mathura',
    description:
      'Premium bridal makeup, hair styling, and skincare studio in Mathura, Uttar Pradesh.',
    images: ['/images/gallery/image1.jpg'],
  },
  verification: {
    google: 'google-site-verification-code',
  },
};

export const viewport: Viewport = {
  themeColor: '#f6dfe8',
  viewportFit: 'cover',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${dmSans.variable} ${plusJakarta.variable} ${ebGaramond.variable} ${sofia.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              name: 'DreamGirl Makeup Studio',
              description:
                'Premium bridal makeup, hair styling, and skincare studio in Mathura, Uttar Pradesh. HD and airbrush makeup, pre-bridal packages, nail art, and personalised beauty experiences.',
              url: 'https://dreamgirlmakeupstudio.com',
              telephone: '+918273503801',
              address: {
                '@type': 'PostalAddress',

                addressLocality: 'Mathura',
                addressRegion: 'Uttar Pradesh',
                postalCode: '',
                addressCountry: 'IN',
              },
              geo: {
                '@type': 'GeoCoordinates',
                latitude: 27.4924,
                longitude: 77.6735,
              },
              openingHoursSpecification: [
                {
                  '@type': 'OpeningHoursSpecification',
                  dayOfWeek: [
                    'Monday',
                    'Tuesday',
                    'Wednesday',
                    'Thursday',
                    'Friday',
                    'Saturday',
                    'Sunday',
                  ],
                  opens: '10:00',
                  closes: '20:00',
                },
              ],
              priceRange: '₹₹₹',
              currenciesAccepted: 'INR',
              paymentAccepted: 'Cash, Credit Card, UPI, Bank Transfer',
              areaServed: 'Mathura, Vrindavan, Goverdhan, Uttar Pradesh',
              image: [
                'https://dreamgirlmakeupstudio.com/images/gallery/image1.jpg',
              ],
              sameAs: [
                'https://instagram.com/dreamgirlmakeupstudio',
                'https://facebook.com/dreamgirlmakeupstudio',
                'https://youtube.com/@dreamgirlmakeupstudio',
              ],
            }),
          }}
        />
      </head>
      <body className="bg-background text-text-primary font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
