import React from 'react';
import { Metadata } from 'next';
import { PropertiesClientView } from '@/components/sections/property/PropertiesClientView';
import { getCachedAllListings } from '@/lib/propertyfinder/cache';
import { ContactFormSection } from '@/components/sections/contact/ContactFormSection';

export const metadata: Metadata = {
  title: 'Luxury Property Finder | QuestSide Real Estate Abu Dhabi',
  description: 'Browse luxury waterfront villas, penthouses, commercial floors, and executive townhouses for sale and rent across Saadiyat Island, Yas Island, and Al Reem Abu Dhabi.',
};

export default async function PropertiesPage() {
  const properties = await getCachedAllListings();

  return (
    <div className="pt-24 min-h-screen bg-[#050505] text-white">
      {/* Header */}
      <section className="py-20 px-4 md:px-8 max-w-screen-2xl mx-auto border-b border-white/10">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C5A059]/15 border border-[#C5A059]/30 text-[#C5A059] text-[11px] font-semibold uppercase tracking-[0.2em]">
            <span>PROPERTY FINDER PORTFOLIO</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-headline font-extrabold tracking-tight leading-tight">
            Abu Dhabi Luxury <span className="italic font-display font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#C5A059] via-[#F5F0E8] to-[#C5A059]">Real Estate.</span>
          </h1>

          <p className="text-white/70 text-base md:text-lg font-body leading-relaxed">
            Filter our exclusive portfolio of waterfront villas, penthouses, and commercial corporate floors across Saadiyat Island, Yas Island, Al Reem Island, and Al Raha Beach.
          </p>
        </div>
      </section>

      {/* Property Finder Client View */}
      <section className="py-16 px-4 md:px-8 max-w-screen-2xl mx-auto">
        <PropertiesClientView initialProperties={properties} />
      </section>

      {/* Contact Advisory */}
      <ContactFormSection />
    </div>
  );
}
