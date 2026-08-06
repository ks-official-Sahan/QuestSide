import React from 'react';
import { Metadata } from 'next';
import { FounderQuoteSection } from '@/components/sections/about/FounderQuoteSection';
import { ValuePropositionSection } from '@/components/sections/value-prop/ValuePropositionSection';
import { ContactFormSection } from '@/components/sections/contact/ContactFormSection';

export const metadata: Metadata = {
  title: 'About Us | QuestSide Real Estate Abu Dhabi',
  description: 'Learn about QuestSide Real Estate, our Founder Baha Eldin Amir Mahgoub Mahmoud, parent company Valorem Group, and our Abu Dhabi brokerage licenses.',
  openGraph: {
    title: 'About Us | QuestSide Real Estate Abu Dhabi',
    description: 'Learn about QuestSide Real Estate, our Founder Baha Eldin Amir Mahgoub Mahmoud, parent company Valorem Group, and our Abu Dhabi brokerage licenses.',
    type: 'website',
  },
};

export default function AboutPage() {
  return (
    <div className="pt-24 min-h-screen bg-[#050505] text-white">
      {/* Page Header */}
      <section className="py-20 px-4 md:px-8 max-w-screen-2xl mx-auto border-b border-white/10">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C5A059]/15 border border-[#C5A059]/30 text-[#C5A059] text-[11px] font-semibold uppercase tracking-[0.2em]">
            <span>HERITAGE & INSTITUTIONAL TRUST</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-headline font-extrabold tracking-tight leading-tight">
            Abu Dhabi Real Estate <span className="italic font-display font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#C5A059] via-[#F5F0E8] to-[#C5A059]">Pioneers</span>
          </h1>
          <p className="text-white/70 text-base md:text-lg font-body leading-relaxed">
            Operating under Valorem Group (established 2005), QuestSide Real Estate brings 20+ years of senior executive brokerage and 24/7 SLA property management mastery to Abu Dhabi.
          </p>
        </div>
      </section>

      {/* Managing Director & Founder Section */}
      <FounderQuoteSection />

      {/* Value Proposition */}
      <ValuePropositionSection />

      {/* Contact Section */}
      <ContactFormSection />
    </div>
  );
}
