import React from 'react';
import { PropertySection } from '@/components/sections/property/PropertySection';
import { ContactFormSection } from '@/components/sections/contact/ContactFormSection';

export const metadata = {
  title: 'Luxury Abu Dhabi Properties | QuestSide Real Estate',
  description: 'Browse luxury waterfront villas, townhouses, and penthouses for sale and lease across Saadiyat Island, Yas Island, and Al Reem Abu Dhabi.',
};

export default function PropertiesPage() {
  return (
    <div className="pt-24 min-h-screen bg-[#050505] text-white">
      {/* Property Showcase */}
      <PropertySection />

      {/* Contact Section */}
      <ContactFormSection />
    </div>
  );
}
