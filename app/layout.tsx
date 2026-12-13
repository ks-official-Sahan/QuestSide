import React from 'react';
import type { Metadata } from 'next';
import { Inter, Montserrat, Newsreader } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/ui/ThemeProvider';
import { COMPANY } from '@/lib/constants/company';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  adjustFontFallback: false,
});

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
  adjustFontFallback: false,
});

const newsreader = Newsreader({
  subsets: ['latin'],
  variable: '--font-newsreader',
  display: 'swap',
  style: ['normal', 'italic'],
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: {
    default: 'QuestSide Real Estate | Abu Dhabi Luxury Brokerage & Property Management',
    template: '%s | QuestSide Real Estate Abu Dhabi',
  },
  description: 'Premier Abu Dhabi real estate consultancy under Valorem Group. Landlord representation, 24/7 SLA emergency maintenance, and luxury sales across Saadiyat Island, Yas Island, and Al Reem.',
  keywords: [
    'QuestSide Real Estate',
    'Quest Side Real Estate Abu Dhabi',
    'Saadiyat Island Villas',
    'Yas Island Townhouses',
    'Al Reem Real Estate',
    'Abu Dhabi Property Management',
    'Landlord Representation Abu Dhabi',
    '24/7 Property Maintenance Abu Dhabi',
    'Abu Dhabi Golden Visa Real Estate',
    'Valorem Group Abu Dhabi',
  ],
  authors: [{ name: COMPANY.founder.name, url: COMPANY.contact.website }],
  creator: COMPANY.legalEntity,
  publisher: COMPANY.name,
  metadataBase: new URL(COMPANY.contact.website),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'QuestSide Real Estate | Abu Dhabi Luxury Brokerage & Property Management',
    description: 'Premier Abu Dhabi real estate consultancy under Valorem Group. Landlord representation, 24/7 SLA emergency maintenance, and luxury sales across Saadiyat Island, Yas Island, and Al Reem.',
    url: COMPANY.contact.website,
    siteName: COMPANY.name,
    images: [
      {
        url: '/images/logo.png',
        width: 1200,
        height: 630,
        alt: 'QuestSide Real Estate Logo',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  icons: {
    icon: '/images/logo.png',
    apple: '/images/logo.png',
  },
  verification: {
    google: 'mZRBzAevB794rOwUpQahdqyz_AQnBrWLDUBd0_uAbDY',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    name: COMPANY.name,
    legalName: COMPANY.legalEntity,
    url: COMPANY.contact.website,
    logo: `${COMPANY.contact.website}/images/logo.png`,
    image: `${COMPANY.contact.website}/images/logo.png`,
    description: 'Premier Abu Dhabi real estate consultancy under Valorem Group. Landlord representation, 24/7 SLA emergency maintenance, and luxury sales.',
    telephone: COMPANY.contact.phone_primary,
    email: COMPANY.contact.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: COMPANY.location.address,
      addressLocality: 'Abu Dhabi',
      addressCountry: 'AE',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 24.4539,
      longitude: 54.3773,
    },
    openingHoursSpecification: {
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
      opens: '00:00',
      closes: '23:59',
    },
    sameAs: [
      COMPANY.contact.website,
    ],
  };

  return (
    <html lang="en" className={`${inter.variable} ${montserrat.variable} ${newsreader.variable} dark`} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://static.shared.propertyfinder.ae" />
        <link rel="dns-prefetch" href="https://static.shared.propertyfinder.ae" />
        <link rel="preconnect" href="https://images.propertyfinder.ae" />
        <link rel="dns-prefetch" href="https://images.propertyfinder.ae" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </head>
      <body className="bg-[#050505] text-[#F5F5F0] antialiased min-h-screen flex flex-col font-sans selection:bg-[#C5A059] selection:text-black">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[#C5A059] focus:text-black font-headline font-bold text-xs uppercase tracking-widest rounded-full shadow-2xl transition-all"
        >
          Skip to main content
        </a>
        <ThemeProvider>
          <div className="flex-1 flex flex-col">
            {children}
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
