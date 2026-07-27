"use client";

import React, { useState } from "react";
import Link from "next/link";
import { formatCurrency, formatArea } from "@/lib/utils";
import { Bed, Bath, Maximize2, MapPin, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "@/components/ui/Button";

import Image from "next/image";

const SAMPLE_PROPERTIES = [
  {
    id: "prop-1",
    slug: "saadiyat-lagoons-waterfront-villa",
    title: "Saadiyat Lagoons Waterfront Villa",
    location: "Saadiyat Island, Abu Dhabi",
    category: "Saadiyat Island",
    price: 14500000,
    beds: 5,
    baths: 6,
    area: 7450,
    status: "FOR SALE",
    type: "Villa",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "prop-2",
    slug: "noya-viva-yas-island-townhouse",
    title: "Noya Viva Luxury Townhouse",
    location: "Yas Island, Abu Dhabi",
    category: "Yas Island",
    price: 3850000,
    beds: 3,
    baths: 4,
    area: 2890,
    status: "OFF-PLAN",
    type: "Townhouse",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "prop-3",
    slug: "reem-hills-waterfront-penthouse",
    title: "Reem Hills Waterfront Penthouse",
    location: "Al Reem Island, Abu Dhabi",
    category: "Al Reem",
    price: 6200000,
    beds: 4,
    baths: 5,
    area: 4120,
    status: "FOR SALE",
    type: "Penthouse",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "prop-4",
    slug: "al-raha-loft-executive-suite",
    title: "Al Raha Beach Coastal Residence",
    location: "Al Raha Beach, Abu Dhabi",
    category: "Commercial",
    price: 2450000,
    beds: 2,
    baths: 3,
    area: 1680,
    status: "FOR LEASE",
    type: "Apartment",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "prop-5",
    slug: "corniche-prime-office-space",
    title: "Corniche Tower Commercial Floor",
    location: "Corniche Road, Abu Dhabi",
    category: "Commercial",
    price: 18000000,
    beds: 0,
    baths: 6,
    area: 12400,
    status: "FOR SALE",
    type: "Commercial Office",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "prop-6",
    slug: "waters-edge-yas-marina",
    title: "Water's Edge Marina View Suite",
    location: "Yas Island, Abu Dhabi",
    category: "Yas Island",
    price: 1950000,
    beds: 1,
    baths: 2,
    area: 980,
    status: "FOR LEASE",
    type: "Apartment",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
  },
];

const CATEGORIES = ["All", "Saadiyat Island", "Yas Island", "Al Reem", "Commercial"];

export function PropertySection() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProperties = SAMPLE_PROPERTIES.filter(
    (prop) => activeCategory === "All" || prop.category === activeCategory
  );

  return (
    <section className="py-28 md:py-36 px-4 md:px-8 max-w-screen-2xl mx-auto">
      {/* Header & Filter Bar */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
        <div className="max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C5A059]/15 border border-[#C5A059]/30 text-[#C5A059] text-[11px] font-semibold uppercase tracking-[0.2em]">
            <span>FEATURED PORTFOLIO</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-headline font-bold tracking-tight text-white">
            Flagship Residences & <span className="italic font-display font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#C5A059] via-[#F5F0E8] to-[#C5A059]">Prime Assets</span>
          </h2>
          <p className="text-white/70 text-base font-body leading-relaxed">
            Curated luxury properties across Abu Dhabi&apos;s most coveted waterfront enclaves and commercial hubs.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2 p-1.5 rounded-full liquid-glass border border-white/10 w-fit">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-headline font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                activeCategory === cat
                  ? "bg-[#C5A059] text-black shadow-lg shadow-[#C5A059]/20"
                  : "text-white/70 hover:text-white hover:bg-white/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Property Cards Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredProperties.map((property) => (
            <motion.div
              key={property.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="double-bezel-outer group hover:-translate-y-2 transition-all duration-300"
            >
              <div className="double-bezel-inner space-y-6">
                
                {/* Property Image Frame */}
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-white/5">
                  <Image
                    src={property.image}
                    alt={property.title}
                    width={1200}
                    height={750}
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 text-[10px] font-mono font-bold text-[#C5A059] uppercase">
                    {property.status}
                  </div>
                  <div className="absolute bottom-4 right-4 bg-black/80 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 text-[11px] font-mono font-bold text-white">
                    {property.type}
                  </div>
                </div>

                {/* Property Details */}
                <div className="space-y-3">
                  <div className="flex items-center gap-1.5 text-xs text-[#C5A059] font-mono">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{property.location}</span>
                  </div>

                  <h3 className="text-xl font-headline font-bold text-white group-hover:text-[#C5A059] transition-colors leading-snug">
                    {property.title}
                  </h3>

                  {/* Specs */}
                  <div className="flex items-center gap-4 text-xs font-mono text-white/60 pt-2 border-t border-white/10">
                    {property.beds > 0 && (
                      <div className="flex items-center gap-1">
                        <Bed className="w-4 h-4 text-[#C5A059]" />
                        <span>{property.beds} Beds</span>
                      </div>
                    )}
                    <div className="flex items-center gap-1">
                      <Bath className="w-4 h-4 text-[#C5A059]" />
                      <span>{property.baths} Baths</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Maximize2 className="w-4 h-4 text-[#C5A059]" />
                      <span>{formatArea(property.area)}</span>
                    </div>
                  </div>
                </div>

                {/* Price & Action */}
                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <div>
                    <div className="text-[10px] font-mono text-white/40 uppercase">PRICING</div>
                    <div className="text-lg font-headline font-bold text-[#C5A059]">
                      {formatCurrency(property.price)}
                    </div>
                  </div>

                  <Link href="/contact">
                    <Button size="sm" variant="outline" className="flex items-center gap-2 text-[10px]">
                      <span>Inquire</span>
                      <ArrowRight className="w-3 h-3 text-[#C5A059]" />
                    </Button>
                  </Link>
                </div>

              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
