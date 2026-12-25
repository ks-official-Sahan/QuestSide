"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { AppProperty } from "@/lib/propertyfinder/types";
import { Button } from "@/components/ui/Button";
import {
  MapPin,
  BedDouble,
  Bath,
  Square,
  Phone,
  Mail,
  ArrowLeft,
  Send,
  CheckCircle2,
  Building,
  Sparkles,
} from "lucide-react";
import { COMPANY } from "@/lib/constants/company";

interface PropertyPageContentProps {
  property: AppProperty;
  asOfYmd?: string | null;
  asOfYear?: string | null;
}

export function PropertyPageContent({ property }: PropertyPageContentProps) {
  const images = property.detail_page?.gallery_images?.length
    ? property.detail_page.gallery_images
    : [property.image_url];

  const [activeImage, setActiveImage] = useState(images[0]);
  const [inquirySuccess, setInquirySuccess] = useState(false);
  const [inquiryError, setInquiryError] = useState("");
  const [inquiryLoading, setInquiryLoading] = useState(false);
  const [inquiryForm, setInquiryForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: `Inquiring about ${property.title} (Ref: ${property.reference_number || property.id})`,
  });

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setInquiryLoading(true);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: inquiryForm.name,
          email: inquiryForm.email,
          phone: inquiryForm.phone,
          message: inquiryForm.message,
          propertyTitle: property.title,
          propertySlug: property.slug,
          source: "property",
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setInquiryError("");
      setInquirySuccess(true);
    } catch {
      setInquiryError("Your inquiry was not sent. Please try again.");
    } finally {
      setInquiryLoading(false);
    }
  };

  return (
    <div className="pt-24 pb-16 px-4 md:px-8 max-w-screen-2xl mx-auto text-white space-y-12">
      
      {/* Top Bar Navigation & Breadcrumbs */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6">
        <Link
          href="/properties"
          className="inline-flex items-center gap-2 text-xs font-mono text-[#C5A059] hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Properties Catalog</span>
        </Link>
        
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-white/50">
          <span>{COMPANY.name}</span>
          <span>/</span>
          <span>{property.location.name}</span>
          <span>/</span>
          <span className="text-white truncate max-w-xs">{property.title}</span>
        </div>
      </div>

      {/* Main Grid: Gallery & Quick Purchase Info */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Column: Gallery Frame (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative aspect-[16/10] overflow-hidden rounded-3xl double-bezel-outer bg-white/5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeImage}
                initial={{ opacity: 0.85, scale: 0.99 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.85, scale: 0.99 }}
                transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] as const }}
                className="w-full h-full"
              >
                <Image
                  src={activeImage}
                  alt={property.title}
                  fill
                  className="object-cover w-full h-full"
                  priority
                />
              </motion.div>
            </AnimatePresence>
            <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-[#C5A059]/40 text-xs font-mono font-bold text-[#C5A059] uppercase tracking-wider z-10">
              {property.status || property.category}
            </div>
            {property.reference_number && (
              <div className="absolute bottom-4 right-4 bg-black/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10 text-xs font-mono text-white/80 z-10">
                REF: {property.reference_number}
              </div>
            )}
          </div>

          {/* Thumbnails */}
          {images.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(img)}
                  className={`relative w-24 h-16 rounded-xl overflow-hidden shrink-0 border-2 transition-[border-color,opacity,transform] duration-160 ease-out cursor-pointer ${
                    activeImage === img ? "border-[#C5A059] scale-105" : "border-white/10 opacity-60 [@media(hover:hover)]:hover:opacity-100"
                  }`}
                >
                  <Image src={img} alt={`Gallery thumbnail ${idx + 1}`} fill className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Pricing, Specs & Direct Advisory (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="double-bezel-outer p-6 md:p-8 space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs text-[#C5A059] font-mono">
                <MapPin className="w-4 h-4 shrink-0" />
                <span>{property.location.fullAddress}</span>
              </div>

              <h1 className="text-2xl md:text-3xl font-headline font-bold text-white leading-tight">
                {property.title}
              </h1>

              {property.developer && (
                <div className="flex items-center gap-2 text-xs font-mono text-white/60">
                  <Building className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>Developer: {property.developer}</span>
                </div>
              )}
            </div>

            {/* Price Box */}
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
              <div className="text-[10px] font-mono uppercase text-white/40">OFFERED AT</div>
              <div className="text-3xl font-headline font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#C5A059] via-[#F5F0E8] to-[#C5A059]">
                {property.price_display}
              </div>
            </div>

            {/* Spec Icons Grid */}
            <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-white/5 border border-white/10 text-center text-xs font-mono text-white/80">
              {property.bedrooms !== undefined && property.bedrooms !== 0 && (
                <div className="space-y-1">
                  <BedDouble className="w-5 h-5 text-[#C5A059] mx-auto" />
                  <div>{property.bedrooms} Bedrooms</div>
                </div>
              )}
              {property.bathrooms !== undefined && property.bathrooms !== 0 && (
                <div className="space-y-1">
                  <Bath className="w-5 h-5 text-[#C5A059] mx-auto" />
                  <div>{property.bathrooms} Bathrooms</div>
                </div>
              )}
              {property.space_display && (
                <div className="space-y-1">
                  <Square className="w-5 h-5 text-[#C5A059] mx-auto" />
                  <div>{property.space_display}</div>
                </div>
              )}
            </div>

            {/* Fast Features Badges */}
            <div className="flex flex-wrap gap-2 text-[11px] font-mono">
              {property.furnished && (
                <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/70">
                  {property.furnished}
                </span>
              )}
              {property.completion_status && (
                <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/70">
                  {property.completion_status}
                </span>
              )}
              {property.permit_number && (
                <span className="px-3 py-1 rounded-full bg-[#C5A059]/15 border border-[#C5A059]/30 text-[#C5A059]">
                  Permit: {property.permit_number}
                </span>
              )}
            </div>

            {/* Direct Inquiry Form Card */}
            <div className="pt-4 border-t border-white/10 space-y-4">
              <h3 className="text-sm font-headline font-bold text-white uppercase tracking-wider">
                Request Private Viewing / Terms
              </h3>

              {inquirySuccess ? (
                <div className="p-4 rounded-2xl bg-[#C5A059]/15 border border-[#C5A059]/30 text-center space-y-2">
                  <CheckCircle2 className="w-8 h-8 text-[#C5A059] mx-auto" />
                  <div className="text-xs font-headline font-bold text-white">Inquiry Received</div>
                  <div className="text-[11px] text-white/70">
                    A senior QuestSide portfolio manager will contact you within 15 minutes.
                  </div>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} className="space-y-3">
                  <input
                    type="text"
                    required
                    value={inquiryForm.name}
                    onChange={(e) => setInquiryForm({ ...inquiryForm, name: e.target.value })}
                    placeholder="Full Name *"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:ring-2 focus:ring-[#C5A059]"
                  />
                  <input
                    type="tel"
                    required
                    value={inquiryForm.phone}
                    onChange={(e) => setInquiryForm({ ...inquiryForm, phone: e.target.value })}
                    placeholder="Phone / WhatsApp *"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:ring-2 focus:ring-[#C5A059]"
                  />
                  <input
                    type="email"
                    required
                    value={inquiryForm.email}
                    onChange={(e) => setInquiryForm({ ...inquiryForm, email: e.target.value })}
                    placeholder="Email Address *"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:ring-2 focus:ring-[#C5A059]"
                  />
                  {inquiryError ? <p role="alert" className="text-xs text-red-400">{inquiryError}</p> : null}
                  <Button type="submit" loading={inquiryLoading} size="md" className="w-full flex items-center justify-center gap-2">
                    <span>Submit Inquiry</span>
                    <Send className="w-3.5 h-3.5 text-black" />
                  </Button>
                </form>
              )}
            </div>

          </div>
        </div>

      </div>

      {/* Property Overview & Amenities Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 border-t border-white/10 pt-12">
        
        {/* Description & Specs (7 Cols) */}
        <div className="lg:col-span-7 space-y-8">
          <div className="space-y-4">
            <h2 className="text-2xl font-headline font-bold text-white">Property Overview</h2>
            <div className="text-white/80 font-body text-sm md:text-base leading-relaxed space-y-4 whitespace-pre-line">
              {property.description}
            </div>
          </div>

          {/* Amenities Grid */}
          {property.detail_page?.amenities && property.detail_page.amenities.length > 0 && (
            <div className="space-y-4 pt-6 border-t border-white/10">
              <h3 className="text-xl font-headline font-bold text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#C5A059]" />
                <span>Features & Amenities</span>
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {property.detail_page.amenities.map((amenity, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center gap-2 text-xs font-mono text-white/80"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-[#C5A059]" />
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Advisory Contacts & Location Breakdown (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="double-bezel-outer p-6 space-y-6">
            <h3 className="text-lg font-headline font-bold text-white">Dedicated Portfolio Advisor</h3>

            <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
              <div className="w-12 h-12 rounded-full bg-[#1B2A4A] text-[#C5A059] flex items-center justify-center font-bold text-lg font-headline">
                {property.agent?.name?.charAt(0) || "B"}
              </div>
              <div>
                <div className="text-sm font-headline font-bold text-white">
                  {property.agent?.name || "Baha Eldin Amir Mohamoud Mahgoub"}
                </div>
                <div className="text-xs text-[#C5A059] font-mono">Senior Abu Dhabi Luxury Specialist</div>
              </div>
            </div>

            <div className="space-y-3 text-xs font-mono text-white/70">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#C5A059]" />
                <a href={`tel:${COMPANY.contact.emergency_hotline}`} className="hover:text-[#C5A059] text-white font-bold">
                  {COMPANY.contact.emergency_hotline}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#C5A059]" />
                <a href={`mailto:${COMPANY.contact.email}`} className="hover:text-[#C5A059] text-white">
                  {COMPANY.contact.email}
                </a>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#1B2A4A]/50 border border-[#C5A059]/30 text-xs font-mono text-white/70 space-y-2">
              <div className="text-[#C5A059] font-bold uppercase">24/7 SLA Protection Guarantee</div>
              <div>All transactions backed by RERA ORN {COMPANY.regulatory.rera_orn} and Trade License {COMPANY.regulatory.trade_license}.</div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
