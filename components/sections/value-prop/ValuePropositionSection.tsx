"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { ShieldCheck, Clock, FileSpreadsheet, Users, BarChart3, ArrowRight, Sparkles } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { COMPANY } from "@/lib/constants/company";
import { Button } from "@/components/ui/Button";

gsap.registerPlugin(ScrollTrigger);

export function ValuePropositionSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ScrollTrigger.batch(".value-bento-card", {
        onEnter: (batch) => {
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            scale: 1,
            stagger: 0.12,
            duration: 0.7,
            ease: "power3.out",
            overwrite: true,
          });
        },
        start: "top 85%",
      });
    },
    { scope: containerRef }
  );

  return (
    <section ref={containerRef} className="py-28 md:py-36 px-4 md:px-8 max-w-screen-2xl mx-auto">
      {/* Header */}
      <div className="max-w-3xl mb-16 space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C5A059]/15 border border-[#C5A059]/30 text-[#C5A059] text-[11px] font-semibold uppercase tracking-[0.2em]">
          <span>THE QUESTSIDE ADVANTAGE</span>
        </div>

        <h2 className="text-3xl md:text-5xl font-headline font-bold tracking-tight leading-tight text-white">
          Engineered Real Estate Excellence in <span className="italic font-display font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#C5A059] via-[#F5F0E8] to-[#C5A059]">Abu Dhabi.</span>
        </h2>

        <p className="text-white/70 text-base md:text-lg font-body leading-relaxed">
          Grounding our operations in institutional rigor, QuestSide delivers landlord representation, tenant placement, and asset optimization backed by measurable SLAs.
        </p>
      </div>

      {/* Asymmetrical Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Featured Card: Zero-Fee Property Management (Col 12) */}
        <div className="value-bento-card md:col-span-12 double-bezel-outer opacity-0 translate-y-10 scale-95 group">
          <div className="double-bezel-inner h-full flex flex-col md:flex-row items-start md:items-center justify-between gap-8 p-6 md:p-10 bg-gradient-to-r from-[#1B2A4A]/50 via-[#050505] to-[#1B2A4A]/50">
            <div className="space-y-4 max-w-3xl">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1 rounded-full bg-[#C5A059]/15 border border-[#C5A059]/30 text-[#C5A059] text-[11px] font-semibold uppercase tracking-[0.2em]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>EXCLUSIVE LANDLORD BENEFIT</span>
              </div>

              <h3 className="text-3xl md:text-5xl font-headline font-bold text-white group-hover:text-[#C5A059] transition-colors [text-wrap:balance]">
                We Manage Your Properties <span className="text-[#C5A059]">Without Management Fees.</span>
              </h3>

              <p className="text-white/80 text-base md:text-lg font-body leading-relaxed max-w-2xl">
                Retain 100% of your rental income. QuestSide provides full institutional landlord representation, tenant background vetting, and 24/7 SLA emergency maintenance at zero management commission to owners.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-6 text-xs font-mono text-white/70">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#C5A059]" />
                  <span>0% Management Commissions</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#C5A059]" />
                  <span>100% Net Yield Retention</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#C5A059]" />
                  <span>24/7 SLA Emergency Dispatch</span>
                </div>
              </div>
            </div>

            <div className="shrink-0 pt-2 md:pt-0">
              <Link href="/contact">
                <Button size="lg" variant="primary" className="flex items-center gap-3">
                  <span>Enquire For Zero-Fee Management</span>
                  <span className="w-7 h-7 rounded-full bg-black/20 flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1">
                    <ArrowRight className="w-3.5 h-3.5 text-black" />
                  </span>
                </Button>
              </Link>
            </div>
          </div>
        </div>
        <div className="value-bento-card md:col-span-8 double-bezel-outer opacity-0 translate-y-10 scale-95 group">
          <div className="double-bezel-inner h-full flex flex-col justify-between space-y-8">
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-2xl bg-[#1B2A4A] text-[#C5A059] flex items-center justify-center shadow-lg group-hover:bg-[#C5A059] group-hover:text-black transition-colors">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <span className="text-xs font-mono text-[#C5A059] font-bold">SAADIYAT • YAS • AL REEM</span>
            </div>

            <div className="space-y-3">
              <h3 className="text-2xl md:text-3xl font-headline font-bold text-white group-hover:text-[#C5A059] transition-colors">
                Abu Dhabi Market Precision & Regulatory Authority
              </h3>
              <p className="text-white/70 text-sm md:text-base font-body leading-relaxed">
                Operating under Trade License {COMPANY.regulatory.trade_license} (RERA ORN {COMPANY.regulatory.rera_orn}, DCC {COMPANY.regulatory.dcc_number}). Full compliance under Department of Municipalities and Transport (DMT) guidelines.
              </p>
            </div>

            <div className="pt-4 border-t border-white/10 flex flex-wrap gap-4 text-xs font-mono text-white/50">
              <div>DMT Registered</div>
              <div>•</div>
              <div>Tawtheeq Contracts</div>
              <div>•</div>
              <div>Golden Visa Qualified</div>
            </div>
          </div>
        </div>

        {/* Card 2: 24/7 SLA Response (Col 4) */}
        <div className="value-bento-card md:col-span-4 double-bezel-outer opacity-0 translate-y-10 scale-95 group">
          <div className="double-bezel-inner h-full flex flex-col justify-between space-y-8">
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-2xl bg-[#C5A059]/20 text-[#C5A059] flex items-center justify-center shadow-lg group-hover:bg-[#C5A059] group-hover:text-black transition-colors">
                <Clock className="w-6 h-6" />
              </div>
              <span className="text-xs font-mono text-[#C5A059] font-bold">&lt; 15 MINS SLA</span>
            </div>

            <div className="space-y-3">
              <h3 className="text-xl md:text-2xl font-headline font-bold text-white group-hover:text-[#C5A059] transition-colors">
                24/7 Emergency Maintenance
              </h3>
              <p className="text-white/70 text-xs md:text-sm font-body leading-relaxed">
                Guaranteed rapid dispatcher response protecting asset structural and operational integrity around the clock.
              </p>
            </div>

            <div className="text-xs font-mono text-white/50">
              Hotline: {COMPANY.contact.emergency_hotline}
            </div>
          </div>
        </div>

        {/* Card 3: Financial Transparency (Col 4) */}
        <div className="value-bento-card md:col-span-4 double-bezel-outer opacity-0 translate-y-10 scale-95 group">
          <div className="double-bezel-inner h-full flex flex-col justify-between space-y-8">
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-2xl bg-[#1B2A4A] text-[#C5A059] flex items-center justify-center shadow-lg group-hover:bg-[#C5A059] group-hover:text-black transition-colors">
                <FileSpreadsheet className="w-6 h-6" />
              </div>
              <span className="text-xs font-mono text-[#C5A059] font-bold">TRIPLE AUDIT</span>
            </div>

            <div className="space-y-3">
              <h3 className="text-xl md:text-2xl font-headline font-bold text-white group-hover:text-[#C5A059] transition-colors">
                Triple-Audit Escrow Accounting
              </h3>
              <p className="text-white/70 text-xs md:text-sm font-body leading-relaxed">
                Itemized maintenance ledgers, automated rent collection, and transparent quarterly audited financial statements.
              </p>
            </div>
          </div>
        </div>

        {/* Card 4: Tenant Background Vetting (Col 4) */}
        <div className="value-bento-card md:col-span-4 double-bezel-outer opacity-0 translate-y-10 scale-95 group">
          <div className="double-bezel-inner h-full flex flex-col justify-between space-y-8">
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-2xl bg-[#1B2A4A] text-[#C5A059] flex items-center justify-center shadow-lg group-hover:bg-[#C5A059] group-hover:text-black transition-colors">
                <Users className="w-6 h-6" />
              </div>
              <span className="text-xs font-mono text-[#C5A059] font-bold">PREMIUM TENANTS</span>
            </div>

            <div className="space-y-3">
              <h3 className="text-xl md:text-2xl font-headline font-bold text-white group-hover:text-[#C5A059] transition-colors">
                Landlord Advocacy & Tenant Screening
              </h3>
              <p className="text-white/70 text-xs md:text-sm font-body leading-relaxed">
                Background verification and credit profiling ensuring high-quality corporate and executive tenants.
              </p>
            </div>
          </div>
        </div>

        {/* Card 5: High Yield ROI (Col 4) */}
        <div className="value-bento-card md:col-span-4 double-bezel-outer opacity-0 translate-y-10 scale-95 group">
          <div className="double-bezel-inner h-full flex flex-col justify-between space-y-8">
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-2xl bg-[#1B2A4A] text-[#C5A059] flex items-center justify-center shadow-lg group-hover:bg-[#C5A059] group-hover:text-black transition-colors">
                <BarChart3 className="w-6 h-6" />
              </div>
              <span className="text-xs font-mono text-[#C5A059] font-bold">8.4% AVERAGE ROI</span>
            </div>

            <div className="space-y-3">
              <h3 className="text-xl md:text-2xl font-headline font-bold text-white group-hover:text-[#C5A059] transition-colors">
                Yield Maximisation Engine
              </h3>
              <p className="text-white/70 text-xs md:text-sm font-body leading-relaxed">
                Strategic asset repositioning, lease restructuring, and targeted capital enhancements to maximize portfolio value.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
