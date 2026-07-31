import React from 'react';
import { Metadata } from 'next';
import { ContactFormSection } from '@/components/sections/contact/ContactFormSection';
import { COMPANY } from '@/lib/constants/company';
import { Mail, Clock, ShieldCheck } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact Us & 24/7 SLA Hotline | QuestSide Real Estate Abu Dhabi',
  description: 'Get in touch with QuestSide Real Estate Abu Dhabi. Connect with senior advisors for landlord representation, property management, or 24/7 SLA emergency dispatcher support.',
};

export default function ContactPage() {
  return (
    <div className="pt-24 min-h-screen bg-[#050505] text-white">
      {/* Page Header */}
      <section className="py-20 px-4 md:px-8 max-w-screen-2xl mx-auto border-b border-white/10">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C5A059]/15 border border-[#C5A059]/30 text-[#C5A059] text-[11px] font-semibold uppercase tracking-[0.2em]">
            <span>DIRECT LANDLORD & INVESTOR ADVISORY</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-headline font-extrabold tracking-tight leading-tight">
            Connect With Our <span className="italic font-display font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#C5A059] via-[#F5F0E8] to-[#C5A059]">Abu Dhabi Advisors.</span>
          </h1>
          <p className="text-white/70 text-base md:text-lg font-body leading-relaxed">
            Whether enrolling property units into our 24/7 SLA management engine, acquiring luxury off-plan villas, or requesting a landlord yield audit, our senior team is at your disposal.
          </p>
        </div>
      </section>

      {/* Key Headquarters & SLA Information Grid */}
      <section className="py-16 px-4 md:px-8 max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: Emergency SLA Dispatcher */}
          <div className="double-bezel-outer group">
            <div className="double-bezel-inner h-full space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#1B2A4A] text-[#C5A059] flex items-center justify-center shadow-lg group-hover:bg-[#C5A059] group-hover:text-black transition-colors">
                <Clock className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <div className="text-xs font-mono font-bold text-[#C5A059]">&lt; 15 MINS DISPATCH SLA</div>
                <h3 className="text-xl font-headline font-bold text-white">24/7 Emergency Hotline</h3>
              </div>
              <p className="text-white/70 text-xs md:text-sm font-body leading-relaxed">
                Around-the-clock emergency support handling urgent maintenance, HVAC, electrical, and structural incidents.
              </p>
              <div className="pt-2 border-t border-white/10">
                <a href={`tel:${COMPANY.contact.emergency_hotline}`} className="font-mono text-sm text-[#C5A059] font-bold hover:underline">
                  {COMPANY.contact.emergency_hotline}
                </a>
              </div>
            </div>
          </div>

          {/* Card 2: Corporate Email & Communications */}
          <div className="double-bezel-outer group">
            <div className="double-bezel-inner h-full space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#1B2A4A] text-[#C5A059] flex items-center justify-center shadow-lg group-hover:bg-[#C5A059] group-hover:text-black transition-colors">
                <Mail className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <div className="text-xs font-mono font-bold text-[#C5A059]">OFFICIAL INQUIRIES</div>
                <h3 className="text-xl font-headline font-bold text-white">Official Correspondence</h3>
              </div>
              <p className="text-white/70 text-xs md:text-sm font-body leading-relaxed">
                Direct channel for institutional property proposals, tenancy agreements, and investor valuation audits.
              </p>
              <div className="pt-2 border-t border-white/10">
                <a href={`mailto:${COMPANY.contact.email}`} className="font-mono text-sm text-[#C5A059] font-bold hover:underline">
                  {COMPANY.contact.email}
                </a>
              </div>
            </div>
          </div>

          {/* Card 3: Regulatory & Licensing */}
          <div className="double-bezel-outer group">
            <div className="double-bezel-inner h-full space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#1B2A4A] text-[#C5A059] flex items-center justify-center shadow-lg group-hover:bg-[#C5A059] group-hover:text-black transition-colors">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <div className="text-xs font-mono font-bold text-[#C5A059]">DMT & RERA COMPLIANT</div>
                <h3 className="text-xl font-headline font-bold text-white">Regulatory Authority</h3>
              </div>
              <p className="text-white/70 text-xs md:text-sm font-body leading-relaxed">
                Operating under Trade License {COMPANY.regulatory.trade_license}, RERA ORN {COMPANY.regulatory.rera_orn}, and DCC License {COMPANY.regulatory.dcc_number}.
              </p>
              <div className="pt-2 border-t border-white/10 text-xs font-mono text-white/50">
                Abu Dhabi & Dubai Multi-Licensure
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Main Interactive Contact Form Section */}
      <ContactFormSection />
    </div>
  );
}
