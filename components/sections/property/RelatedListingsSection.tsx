"use client";

import React from "react";
import { AppProperty } from "@/lib/propertyfinder/types";
import { PropertyCard } from "./PropertyCard";
import { Building2 } from "lucide-react";

interface RelatedListingsSectionProps {
  properties: AppProperty[];
}

export function RelatedListingsSection({ properties }: RelatedListingsSectionProps) {
  if (!properties || properties.length === 0) return null;

  return (
    <section className="py-20 px-4 md:px-8 max-w-screen-2xl mx-auto border-t border-white/10 space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-3 max-w-xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C5A059]/15 border border-[#C5A059]/30 text-[#C5A059] text-[11px] font-semibold uppercase tracking-[0.2em]">
            <Building2 className="w-3.5 h-3.5" />
            <span>SIMILAR PORTFOLIOS</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-white tracking-tight">
            Related Luxury Residences
          </h2>
          <p className="text-white/70 text-xs md:text-sm font-body">
            Handpicked properties matching this location, category, and price range.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {properties.slice(0, 3).map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
    </section>
  );
}
