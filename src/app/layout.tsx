import type { Metadata, Viewport } from 'next';
import { Inter, DM_Sans, Plus_Jakarta_Sans, EB_Garamond, Sofia_Sans } from 'next/font/google';
import '../styles/globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});
const ebGaramond = EB_Garamond({ subsets: ['latin'], variable: '--font-eb-garamond', display: 'swap', weight: ['400', '500', '600', '700'] });
const sofiaSans = Sofia_Sans({ subsets: ['latin'], variable: '--font-sofia', display: 'swap', weight: ['400', '500', '600', '700'] });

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
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FFFEFD' },
    { media: '(prefers-color-scheme: dark)', color: '#1A1816' },
  ],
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
    <html lang="en-IN" className={`${inter.variable} ${dmSans.variable} ${plusJakarta.variable} ${ebGaramond.variable} ${sofiaSans.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="dns-prefetch"
          href="https://fonts.googleapis.com"
        />
        <link
          rel="dns-prefetch"
          href="https://fonts.gstatic.com"
        />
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
