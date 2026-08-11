'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { BedDouble, Bath, Square, MapPin, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import type { AppProperty } from '@/lib/propertyfinder/types';

interface PropertyCardProps {
  property: AppProperty;
}

export function PropertyCard({ property }: PropertyCardProps) {
  const detailUrl = `/properties/${property.slug}`;

  return (
    <div className="double-bezel-outer group [@media(hover:hover)]:hover:-translate-y-1.5 transition-[transform,box-shadow] duration-200 ease-out h-full flex flex-col">
      <div className="double-bezel-inner flex-1 flex flex-col justify-between space-y-5 p-4 md:p-6">
        
        {/* Image Frame */}
        <Link href={detailUrl} className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-white/5 border border-white/10 block">
          <Image
            src={property.image_url}
            alt={property.title}
            width={1200}
            height={750}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover w-full h-full [@media(hover:hover)]:group-hover:scale-105 transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]"
          />
          <div className="absolute top-3 left-3 bg-[#050505]/85 backdrop-blur-md px-3 py-1 rounded-full border border-[#C5A059]/40 text-[10px] font-mono font-bold text-[#C5A059] uppercase tracking-wider">
            {property.status || property.category}
          </div>
          {property.developer && (
            <div className="absolute bottom-3 right-3 bg-black/80 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-mono text-white/80 border border-white/10">
              {property.developer}
            </div>
          )}
        </Link>

        {/* Details Content */}
        <div className="space-y-3 flex-1 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-1.5 text-xs text-[#C5A059] font-body">
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{property.location.fullAddress}</span>
            </div>

            <Link href={detailUrl} className="block">
              <h3 className="text-lg md:text-xl font-headline font-bold text-white [@media(hover:hover)]:group-hover:text-[#C5A059] transition-colors duration-160 line-clamp-2">
                {property.title}
              </h3>
            </Link>
          </div>

          {/* Specs */}
          <div className="grid grid-cols-3 gap-2 py-3 border-y border-white/10 text-xs font-mono text-white/70">
            {property.bedrooms !== undefined && property.bedrooms !== 0 && (
              <div className="flex items-center gap-1.5">
                <BedDouble className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span>{property.bedrooms} Beds</span>
              </div>
            )}
            {property.bathrooms !== undefined && property.bathrooms !== 0 && (
              <div className="flex items-center gap-1.5">
                <Bath className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span>{property.bathrooms} Baths</span>
              </div>
            )}
            {property.space_display && (
              <div className="flex items-center gap-1.5 col-span-1">
                <Square className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                <span className="truncate">{property.space_display}</span>
              </div>
            )}
          </div>

          {/* Price & Action */}
          <div className="pt-2 flex items-center justify-between gap-4">
            <div>
              <div className="text-[10px] font-mono uppercase text-white/40">Starting Price</div>
              <div className="text-lg font-headline font-bold text-[#C5A059] tabular-nums">
                {property.price_display}
              </div>
            </div>

            <Link href={detailUrl}>
              <Button size="sm" variant="outline" className="flex items-center gap-2">
                <span>View Listing</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
