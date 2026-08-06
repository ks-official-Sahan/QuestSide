import React from "react";
import { Metadata } from "next";
import { COMPANY } from "@/lib/constants/company";
import { FileText, ArrowLeft, Scale } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms & Conditions | QuestSide Real Estate Abu Dhabi",
  description:
    "Review the terms and conditions governing property brokerage services, landlord representation, and website usage with QuestSide Real Estate Abu Dhabi.",
};

export default function TermsAndConditionsPage() {
  return (
    <div className="min-h-screen bg-[#050505] text-white pt-32 pb-24 px-4 md:px-8">
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Navigation */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-mono text-[#C5A059] hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Homepage</span>
        </Link>

        {/* Page Header */}
        <div className="space-y-4 border-b border-white/10 pb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C5A059]/15 border border-[#C5A059]/30 text-[#C5A059] text-[11px] font-mono uppercase tracking-widest">
            <Scale className="w-3.5 h-3.5" />
            <span>Legal Framework</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-headline font-extrabold tracking-tight text-white">
            Terms & Conditions
          </h1>
          <p className="text-white/60 text-xs font-mono">
            Last Updated: January 2026 • Registered Business Unit of {COMPANY.parentCompany.name}
          </p>
        </div>

        {/* Content Body */}
        <div className="space-y-8 text-sm text-white/80 leading-relaxed font-body">
          <section className="space-y-3">
            <h2 className="text-xl font-headline font-bold text-[#C5A059]">1. Agreement to Terms</h2>
            <p>
              By accessing or utilizing the digital platforms, property search engines, and advisory services provided by {COMPANY.name} (&quot;QuestSide&quot;), you confirm your agreement to abide by these Terms and Conditions and all applicable regulations issued by the Abu Dhabi Department of Economic Development and RERA (ORN {COMPANY.regulatory.rera_orn}).
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-headline font-bold text-[#C5A059]">2. Brokerage & Property Listings</h2>
            <p>
              All property information, pricing, availability, and unit specifications displayed on our platform are synchronized via official real estate feeds and developer disclosures. While we make every effort to verify listing accuracy, property availability and valuations remain subject to contract and formal owner authorization.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-headline font-bold text-[#C5A059]">3. Landlord Representation & SLA Maintenance</h2>
            <p>
              Property management agreements, landlord representation services, and emergency maintenance response times are governed by individual Service Level Agreements (SLAs) executed between QuestSide and the registered property owner.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-headline font-bold text-[#C5A059]">4. Intellectual Property</h2>
            <p>
              All text, architectural rendering layouts, branded design components, logo marks, and custom graphics published on this site are the exclusive property of {COMPANY.name} and {COMPANY.parentCompany.name}. Unauthorized reproduction or redistribution without explicit written consent is strictly prohibited.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-headline font-bold text-[#C5A059]">5. Governing Law & Jurisdiction</h2>
            <p>
              These Terms and Conditions shall be governed by and construed in accordance with the laws of the Emirate of Abu Dhabi and the federal laws of the United Arab Emirates. Any disputes arising hereunder shall fall under the exclusive jurisdiction of the Abu Dhabi Courts.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
