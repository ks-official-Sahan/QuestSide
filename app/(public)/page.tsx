import React from "react";
import { HeroScrollSequence } from "@/components/sections/hero/HeroScrollSequence";
import { ValuePropositionSection } from "@/components/sections/value-prop/ValuePropositionSection";
import { ServicesBentoGrid } from "@/components/sections/services/ServicesBentoGrid";
import { PropertySection } from "@/components/sections/property/PropertySection";
import { PropertyManagementLifecycle } from "@/components/sections/management/PropertyManagementLifecycle";
import { FounderQuoteSection } from "@/components/sections/about/FounderQuoteSection";
import { GoogleReviewsSection } from "@/components/sections/reviews/GoogleReviewsSection";
import { GEOAccordionFAQ } from "@/components/sections/faq/GEOAccordionFAQ";
import { ContactFormSection } from "@/components/sections/contact/ContactFormSection";
import { getCachedAllListings } from "@/lib/propertyfinder/cache";

export default async function HomePage() {
  const properties = await getCachedAllListings();

  return (
    <>
      <HeroScrollSequence />
      <ValuePropositionSection />
      <ServicesBentoGrid />
      <PropertySection initialProperties={properties} />
      <PropertyManagementLifecycle />
      <FounderQuoteSection />
      <GoogleReviewsSection />
      <GEOAccordionFAQ />
      <ContactFormSection />
    </>
  );
}
