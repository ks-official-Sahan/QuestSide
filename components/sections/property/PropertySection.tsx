"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "@/components/ui/Button";
import { PropertyCard } from "./PropertyCard";
import type { AppProperty, PropertyCategory } from "@/lib/propertyfinder/types";
import { cn } from "@/lib/utils";

type CategoryFilter = "All" | PropertyCategory;

const CATEGORIES: { label: string; value: CategoryFilter }[] = [
  { label: "All Portfolios", value: "All" },
  { label: "Residential Buy", value: "Buy" },
  { label: "Residential Rent", value: "Rent" },
  { label: "Commercial Buy", value: "Commercial Buy" },
  { label: "Commercial Rent", value: "Commercial Rent" },
];

interface PropertySectionProps {
  initialProperties?: AppProperty[];
}

export function PropertySection({ initialProperties = [] }: PropertySectionProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");

  const filteredProperties = useMemo(() => {
    const list = initialProperties.filter(
      (prop) => activeCategory === "All" || prop.category === activeCategory
    );
    // Return top 6 featured live properties for home page grid
    return list.slice(0, 6);
  }, [initialProperties, activeCategory]);

  return (
    <section className="py-28 md:py-36 px-4 md:px-8 max-w-screen-2xl mx-auto">
      {/* Header & Filter Bar */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
        <div className="max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C5A059]/15 border border-[#C5A059]/30 text-[#C5A059] text-[11px] font-semibold uppercase tracking-[0.2em]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>LIVE PROPERTY FINDER INVENTORY</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-headline font-bold tracking-tight text-white">
            Flagship Residences & <span className="italic font-display font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#C5A059] via-[#F5F0E8] to-[#C5A059]">Prime Assets</span>
          </h2>
          <p className="text-white/70 text-base font-body leading-relaxed">
            Real-time verified listings from our official Property Finder portfolio across Saadiyat Island, Yas Island, Al Reem Island, and Al Raha Beach.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2 p-1.5 rounded-full liquid-glass border border-white/10 w-fit">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.value;
            return (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                className={cn(
                  "px-4 py-2 rounded-full text-xs font-headline uppercase tracking-wider transition-[background-color,color,box-shadow] duration-160 ease-out cursor-pointer",
                  isActive
                    ? "bg-[#C5A059] text-black font-bold shadow-lg shadow-[#C5A059]/20"
                    : "text-white/70 [@media(hover:hover)]:hover:text-white [@media(hover:hover)]:hover:bg-white/10"
                )}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Property Cards Grid */}
      {filteredProperties.length > 0 ? (
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProperties.map((property) => (
              <motion.div
                key={property.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
              >
                <PropertyCard property={property} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <div className="text-center py-16 double-bezel-outer p-8">
          <p className="text-white/60 font-mono text-sm">No live properties match the selected category right now.</p>
          <Link href="/properties" className="inline-block mt-4">
            <Button size="sm" variant="outline">Browse Entire Portfolio</Button>
          </Link>
        </div>
      )}

      {/* Bottom CTA */}
      <div className="mt-16 text-center">
        <Link href="/properties">
          <Button size="lg" variant="primary" className="inline-flex items-center gap-3 group">
            <span>Explore All {initialProperties.length > 0 ? initialProperties.length : ""} Live Properties</span>
            <span className="w-7 h-7 rounded-full bg-black/20 flex items-center justify-center transition-transform duration-160 ease-out [@media(hover:hover)]:group-hover:translate-x-1">
              <ArrowRight className="w-3.5 h-3.5 text-black" />
            </span>
          </Button>
        </Link>
      </div>
    </section>
  );
}
