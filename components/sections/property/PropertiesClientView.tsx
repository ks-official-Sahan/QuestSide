'use client';

import React, { useState, useMemo, useDeferredValue } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, SlidersHorizontal, Building2 } from 'lucide-react';
import { PropertyCard } from './PropertyCard';
import type { AppProperty, PropertyCategory } from '@/lib/propertyfinder/types';
import { cn } from '@/lib/utils';

type CategoryFilter = 'All' | PropertyCategory;
type SortOption = 'default' | 'price_asc' | 'price_desc';

const CATEGORIES: { label: string; value: CategoryFilter }[] = [
  { label: 'All Portfolios', value: 'All' },
  { label: 'Residential Buy', value: 'Buy' },
  { label: 'Residential Rent', value: 'Rent' },
  { label: 'Commercial Buy', value: 'Commercial Buy' },
  { label: 'Commercial Rent', value: 'Commercial Rent' },
];

interface PropertiesClientViewProps {
  initialProperties: AppProperty[];
}

export function PropertiesClientView({ initialProperties }: PropertiesClientViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const deferredSearch = useDeferredValue(searchQuery);
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');
  const [sortBy, setSortBy] = useState<SortOption>('default');

  const filteredProperties = useMemo(() => {
    return initialProperties.filter((p) => {
      const matchesCategory =
        activeCategory === 'All' || p.category === activeCategory;

      const q = deferredSearch.toLowerCase().trim();
      const matchesSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.location.fullAddress.toLowerCase().includes(q) ||
        (p.developer && p.developer.toLowerCase().includes(q)) ||
        (p.type && p.type.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    }).sort((a, b) => {
      if (sortBy === 'price_asc') return (a.price_aed || 0) - (b.price_aed || 0);
      if (sortBy === 'price_desc') return (b.price_aed || 0) - (a.price_aed || 0);
      return 0;
    });
  }, [initialProperties, activeCategory, deferredSearch, sortBy]);

  return (
    <div className="space-y-12">
      
      {/* Control Bar: Search & Category Filter */}
      <div className="double-bezel-outer p-4 md:p-6 space-y-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
          
          {/* Search Box */}
          <div className="relative w-full lg:w-96">
            <Search className="w-4 h-4 text-[#C5A059] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Saadiyat, Yas, Al Reem, or Villa..."
              className="w-full pl-11 pr-4 py-3 rounded-full bg-white/5 border border-white/10 text-xs md:text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#C5A059] placeholder:text-white/40 transition-[border-color,box-shadow,background-color] duration-160 ease-out"
            />
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.value;
              return (
                <button
                  key={cat.value}
                  onClick={() => setActiveCategory(cat.value)}
                  className={cn(
                    'px-4 py-2 rounded-full text-xs font-headline uppercase tracking-wider transition-[background-color,border-color,color,box-shadow] duration-160 ease-out cursor-pointer',
                    isActive
                      ? 'bg-[#C5A059] text-black font-bold shadow-lg shadow-[#C5A059]/20'
                      : 'bg-white/5 text-white/70 [@media(hover:hover)]:hover:text-white [@media(hover:hover)]:hover:bg-white/10 border border-white/10'
                  )}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Sort Selector */}
          <div className="flex items-center gap-2 self-end lg:self-center">
            <SlidersHorizontal className="w-4 h-4 text-[#C5A059]" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="bg-[#16181b] border border-white/10 text-white text-xs font-mono px-3 py-2 rounded-full focus:outline-none focus:ring-2 focus:ring-[#C5A059] cursor-pointer"
            >
              <option value="default">Default Order</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </select>
          </div>

        </div>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between text-xs font-mono text-white/60">
        <div>
          SHOWING <span className="text-[#C5A059] font-bold">{filteredProperties.length}</span> LUXURY PORTFOLIOS
        </div>
        {activeCategory !== 'All' && (
          <div className="text-white/40 uppercase">FILTER: {activeCategory}</div>
        )}
      </div>

      {/* Property Grid */}
      {filteredProperties.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      ) : (
        <AnimatePresence mode="wait">
          <motion.div
            key="empty-state"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] as const }}
            className="py-20 text-center double-bezel-outer space-y-4"
          >
            <Building2 className="w-12 h-12 text-[#C5A059]/50 mx-auto" />
            <h3 className="text-xl font-headline font-bold text-white">No Properties Matched Your Criteria</h3>
            <p className="text-xs text-white/60 max-w-sm mx-auto">
              Try adjusting your search keywords or switching category filters.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('All');
              }}
              className="px-6 py-2.5 rounded-full bg-[#C5A059] text-black font-bold text-xs uppercase tracking-wider hover:bg-white transition-colors cursor-pointer"
            >
              Reset All Filters
            </button>
          </motion.div>
        </AnimatePresence>
      )}

    </div>
  );
}
