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
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${montserrat.variable} ${newsreader.variable} dark`} suppressHydrationWarning>
      <body className="bg-[#050505] text-[#F5F5F0] antialiased min-h-screen flex flex-col font-sans selection:bg-[#C5A059] selection:text-black">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
