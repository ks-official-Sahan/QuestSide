import React from "react";
import Link from "next/link";
import { COMPANY } from "@/lib/constants/company";
import { Phone, Mail, MapPin } from "lucide-react";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { Logo } from "@/components/ui/Logo";

export async function Footer() {
  'use cache';
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#050505] text-white border-t border-white/10 pt-20 pb-12">
      <div className="max-w-screen-2xl mx-auto px-4 md:px-8">
        
        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          
          {/* Col 1: Brand & Regulatory Credentials (4 Cols) */}
          <div className="lg:col-span-4 space-y-6">
            <Logo size="lg" />

            <p className="text-white/60 text-xs md:text-sm font-body leading-relaxed max-w-sm">
              Abu Dhabi&apos;s premier brokerage and property management firm. Delivering end-to-end landlord representation, SLA-backed emergency maintenance, and high-yielding real estate portfolios.
            </p>

            {/* Regulatory Badges */}
            <div className="pt-2 flex flex-wrap gap-2 text-[10px] font-mono text-white/50">
              <div className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">
                TRADE LICENSE: <span className="text-white font-bold">{COMPANY.regulatory.trade_license}</span>
              </div>
              <div className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">
                RERA ORN: <span className="text-[#C5A059] font-bold">{COMPANY.regulatory.rera_orn}</span>
              </div>
              <div className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">
                DCC: <span className="text-white font-bold">{COMPANY.regulatory.dcc_number}</span>
              </div>
            </div>
          </div>

          {/* Col 2: Abu Dhabi Prime Destinations (3 Cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-headline font-bold uppercase tracking-widest text-[#C5A059]">
              Abu Dhabi Prime Hubs
            </h4>
            <ul className="space-y-2.5 text-xs text-white/70">
              {COMPANY.targetMarkets.map((m) => (
                <li key={m.name}>
                  <Link href="/properties" className="hover:text-[#C5A059] transition-colors flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059]/40"></span>
                    <span>{m.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Services & Solutions (2 Cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-headline font-bold uppercase tracking-widest text-[#C5A059]">
              Services
            </h4>
            <ul className="space-y-2.5 text-xs text-white/70">
              <li>
                <Link href="/services" className="hover:text-[#C5A059] transition-colors">Landlord SLA</Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#C5A059] transition-colors">24/7 Maintenance</Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#C5A059] transition-colors">Residential Sales</Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#C5A059] transition-colors">Commercial Leasing</Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#C5A059] transition-colors">Golden Visa</Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & SLA Hotline (3 Cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-headline font-bold uppercase tracking-widest text-[#C5A059]">
              Corporate Headquarters
            </h4>

            <div className="space-y-3 text-xs text-white/70">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                <span>{COMPANY.location.address}</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C5A059] shrink-0" />
                <a href={`tel:${COMPANY.contact.emergency_hotline}`} className="font-mono text-white font-bold hover:text-[#C5A059]">
                  {COMPANY.contact.emergency_hotline}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C5A059] shrink-0" />
                <a href={`mailto:${COMPANY.contact.email}`} className="font-mono text-white hover:text-[#C5A059]">
                  {COMPANY.contact.email}
                </a>
              </div>
            </div>

            {/* Social Icons with 44px min touch target */}
            <div className="pt-4 flex items-center gap-3">
              <a
                href={COMPANY.social_media.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-[#C5A059] hover:text-black flex items-center justify-center transition-colors text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
                aria-label="Facebook"
              >
                <FaFacebookF className="w-4 h-4" />
              </a>
              <a
                href={COMPANY.social_media.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-[#C5A059] hover:text-black flex items-center justify-center transition-colors text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
                aria-label="Instagram"
              >
                <FaInstagram className="w-4 h-4" />
              </a>
              <a
                href={COMPANY.social_media.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-[#C5A059] hover:text-black flex items-center justify-center transition-colors text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Sub-Footer */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-white/40">
          <div>
            © {currentYear} {COMPANY.name} ({COMPANY.parentCompany.name}). All Rights Reserved.
          </div>

          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-[#C5A059] transition-colors">Privacy Policy</Link>
            <Link href="/terms-and-conditions" className="hover:text-[#C5A059] transition-colors">Terms & Conditions</Link>
            <a href="/llms.txt" className="hover:text-[#C5A059] transition-colors">LLMs.txt</a>
            <Link href="/developer" className="hover:text-[#C5A059] transition-colors">Find the developer</Link>
          </div>
        </div>

      </div>
      {/* Credit for screen readers and crawlers; out of the tab order so no invisible focus stop. */}
      <Link href="/developer" className="sr-only" tabIndex={-1}>
        Website by Sahan Sachintha
      </Link>
    </footer>
  );
}
