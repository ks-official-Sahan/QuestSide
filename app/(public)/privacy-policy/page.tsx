import React from "react";
import { Metadata } from "next";
import { COMPANY } from "@/lib/constants/company";
import { ShieldCheck, ArrowLeft } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | QuestSide Real Estate Abu Dhabi",
  description:
    "Learn about QuestSide Real Estate's privacy practices, data protection compliance under UAE Federal Decree-Law No. 45 of 2021 (PDPL), and how we handle client data.",
};

export default function PrivacyPolicyPage() {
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
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>UAE PDPL Compliant</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-headline font-extrabold tracking-tight text-white">
            Privacy Policy
          </h1>
          <p className="text-white/60 text-xs font-mono">
            Last Updated: January 2026 • Applies to {COMPANY.name} ({COMPANY.parentCompany.name})
          </p>
        </div>

        {/* Content Body */}
        <div className="space-y-8 text-sm text-white/80 leading-relaxed font-body">
          <section className="space-y-3">
            <h2 className="text-xl font-headline font-bold text-[#C5A059]">1. Regulatory Overview</h2>
            <p>
              {COMPANY.name} (&quot;QuestSide&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) is a licensed real estate brokerage operating under Abu Dhabi Department of Economic Development (DCC: {COMPANY.regulatory.dcc_number}) and RERA registration ORN {COMPANY.regulatory.rera_orn}. We are committed to protecting the privacy and personal data of our clients in strict compliance with UAE Federal Decree-Law No. 45 of 2021 regarding Personal Data Protection (PDPL).
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-headline font-bold text-[#C5A059]">2. Information We Collect</h2>
            <p>We collect personal information necessary to deliver property brokerage, landlord representation, and asset management services, including:</p>
            <ul className="list-disc pl-5 space-y-1 text-white/70">
              <li>Contact Details: Full name, email address, telephone/WhatsApp number, nationality, and residency status.</li>
              <li>Property Interests: Desired location, budget, preferred property type, and investment timeline.</li>
              <li>Verification & Compliance Documents: Passport copies, Emirates ID details, and Know-Your-Customer (KYC) documentation required by anti-money laundering regulations.</li>
              <li>Technical Logs: IP addresses and session metadata automatically processed during website usage.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-headline font-bold text-[#C5A059]">3. Purpose of Processing</h2>
            <p>Your personal data is processed exclusively for authorized business activities, including:</p>
            <ul className="list-disc pl-5 space-y-1 text-white/70">
              <li>Facilitating property viewings, sales agreements, and tenancy contract registrations.</li>
              <li>Executing 24/7 SLA maintenance emergency dispatches and landlord reporting.</li>
              <li>Processing Golden Visa qualification inquiries in coordination with government authorities.</li>
              <li>Fulfilling legal obligations under UAE RERA, DLD, and anti-money laundering (AML) frameworks.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-headline font-bold text-[#C5A059]">4. Data Protection & Confidentiality</h2>
            <p>
              We implement enterprise-grade security protocols, including encrypted communications and access-controlled storage servers. We strictly prohibit the unauthorized sale, disclosure, or commercial distribution of client personal data to third-party marketing brokers.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-headline font-bold text-[#C5A059]">5. Data Subject Rights</h2>
            <p>
              Under the UAE PDPL, you possess the right to request access to your personal data, rectify inaccuracies, request erasure, or restrict processing. To exercise these rights, please contact our Compliance Officer at:
            </p>
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 font-mono text-xs text-white/90 space-y-1">
              <div>Email: <a href={`mailto:${COMPANY.contact.email}`} className="text-[#C5A059] underline">{COMPANY.contact.email}</a></div>
              <div>Address: {COMPANY.location.address}</div>
              <div>Official License: Trade License {COMPANY.regulatory.trade_license}</div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
