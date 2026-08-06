import React from 'react';
import { Metadata } from 'next';
import { ServicesBentoGrid } from '@/components/sections/services/ServicesBentoGrid';
import { PropertyManagementLifecycle } from '@/components/sections/management/PropertyManagementLifecycle';
import { ContactFormSection } from '@/components/sections/contact/ContactFormSection';

export const metadata: Metadata = {
  title: 'Our Verticals & Services | QuestSide Real Estate Abu Dhabi',
  description: 'Explore QuestSide Real Estate verticals: Landlord Representation, 24/7 SLA Property Management, Residential Sales, Commercial Leasing, and Golden Visa Advisory.',
  openGraph: {
    title: 'Our Verticals & Services | QuestSide Real Estate Abu Dhabi',
    description: 'Explore QuestSide Real Estate verticals: Landlord Representation, 24/7 SLA Property Management, Residential Sales, Commercial Leasing, and Golden Visa Advisory.',
    type: 'website',
  },
};

export default function ServicesPage() {
  return (
    <div className="pt-24 min-h-screen bg-[#050505] text-white">
      {/* Services Showcase */}
      <ServicesBentoGrid />

      {/* Asset Lifecycle Engine */}
      <PropertyManagementLifecycle />

      {/* Contact Section */}
      <ContactFormSection />
    </div>
  );
}
