"use client";

import React, { useState } from "react";
import { ShieldCheck, TrendingUp, Sparkles, CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";

const STAGE_DETAILS = [
  {
    stage: "PRESERVE",
    title: "Stage 01: Structural & Legal Asset Preservation",
    subtitle: "Safeguarding property condition and legal registration under DMT regulations.",
    icon: ShieldCheck,
    deliverables: [
      "Department of Municipalities and Transport (DMT) Tawtheeq Contract Registration.",
      "24/7 SLA Emergency Maintenance Dispatcher (< 15 Min Response).",
      "Architectural Snagging Survey & Structural Condition Audits.",
      "Comprehensive Property All-Risk Insurance Structuring.",
    ],
    metric: "< 15 Mins SLA Response",
  },
  {
    stage: "ENHANCE",
    title: "Stage 02: Tenant Qualification & Capital Enhancement",
    subtitle: "Elevating property positioning through executive tenant placement and upgrades.",
    icon: Sparkles,
    deliverables: [
      "Rigorous Executive & Corporate Tenant Background Screening.",
      "Automated Rent Escrow Collection & Direct Bank Transfer Integration.",
      "Strategic Capital Refurbishments & Aesthetic Upgrades.",
      "Preventative Facilities Maintenance Quarterly Inspection.",
    ],
    metric: "99.2% On-Time Rent Collection",
  },
  {
    stage: "OPTIMISE",
    title: "Stage 03: Portfolio Yield Maximisation & Exit Strategy",
    subtitle: "Triple-audit accounting and market timing for optimal exit valuation.",
    icon: TrendingUp,
    deliverables: [
      "Itemized Triple-Audit Ledger Reporting & Escrow Statements.",
      "Comparative Market Analysis (CMA) for Annual Rental Adjustments.",
      "10-Year UAE Golden Visa Portfolio Qualification Advisory.",
      "Targeted Portfolio Reallocation & High-Yield Reinvestment.",
    ],
    metric: "8.4% Average Net Yield",
  },
];

export function PropertyManagementLifecycle() {
  const [activeTab, setActiveTab] = useState(0);
  const currentStage = STAGE_DETAILS[activeTab];
  const IconComponent = currentStage.icon;

  return (
    <section className="py-28 md:py-36 bg-[#050505] text-white border-y border-white/10 relative overflow-hidden">
      
      {/* Background Radial Glow */}
      <div className="absolute inset-0 radial-glow pointer-events-none opacity-50" />

      <div className="max-w-screen-2xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C5A059]/20 border border-[#C5A059]/40 text-[#C5A059] text-[11px] font-semibold uppercase tracking-[0.2em]">
            <span>THE ASSET LIFECYCLE ENGINE</span>
          </div>

          <h2 className="text-3xl md:text-5xl font-headline font-bold tracking-tight leading-tight">
            Preserve • Enhance • <span className="italic font-display font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#C5A059] via-[#F5F0E8] to-[#C5A059]">Optimise</span>
          </h2>

          <p className="text-white/70 text-base md:text-lg font-body leading-relaxed">
            Our 3-stage property management framework ensures continuous value creation, minimal vacancy, and complete peace of mind for Abu Dhabi landlords.
          </p>
        </div>

        {/* Lifecycle Tabs */}
        <div className="flex flex-wrap gap-4 mb-12">
          {STAGE_DETAILS.map((item, idx) => (
            <button
              key={item.stage}
              onClick={() => setActiveTab(idx)}
              className={`px-6 py-3.5 rounded-full text-xs font-headline font-bold uppercase tracking-wider transition-[color,background-color,border-color,box-shadow,transform] duration-180 ease-out cursor-pointer flex items-center gap-3 ${
                activeTab === idx
                  ? "bg-[#C5A059] text-black shadow-lg shadow-[#C5A059]/25 [@media(hover:hover)]:hover:scale-105"
                  : "bg-white/5 border border-white/10 text-white/70 [@media(hover:hover)]:hover:text-white [@media(hover:hover)]:hover:bg-white/10"
              }`}
            >
              <span className="w-6 h-6 rounded-full bg-black/20 flex items-center justify-center text-[10px]">
                0{idx + 1}
              </span>
              <span>{item.stage}</span>
            </button>
          ))}
        </div>

        {/* Stage Content Frame (Double Bezel) */}
        <div className="double-bezel-outer">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
              className="double-bezel-inner grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
            >
              {/* Left Content */}
              <div className="lg:col-span-8 space-y-8">
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#C5A059] uppercase tracking-widest">
                    <IconComponent className="w-4 h-4" />
                    <span>{currentStage.subtitle}</span>
                  </div>

                  <h3 className="text-2xl md:text-4xl font-headline font-bold text-white">
                    {currentStage.title}
                  </h3>
                </div>

                {/* Deliverables Checklist */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                  {currentStage.deliverables.map((item) => (
                    <div key={item} className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/5">
                      <CheckCircle2 className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" />
                      <span className="text-xs md:text-sm font-body text-white/80 leading-relaxed">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 flex items-center gap-6">
                  <Link href="/contact">
                    <Button size="lg" className="flex items-center gap-2">
                      <span>Enrol Property</span>
                      <ArrowRight className="w-4 h-4 text-black" />
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Right Metric Highlight Frame */}
              <div className="lg:col-span-4 p-8 rounded-2xl bg-gradient-to-br from-[#1B2A4A] to-[#050505] border border-[#C5A059]/30 text-center space-y-6 flex flex-col justify-center items-center shadow-2xl">
                <div className="w-16 h-16 rounded-2xl bg-[#C5A059]/20 border border-[#C5A059]/40 flex items-center justify-center text-[#C5A059]">
                  <IconComponent className="w-8 h-8" />
                </div>

                <div>
                  <div className="text-[10px] font-mono text-[#C5A059] uppercase tracking-widest">PERFORMANCE BENCHMARK</div>
                  <div className="text-2xl md:text-3xl font-headline font-extrabold text-white mt-1">
                    {currentStage.metric}
                  </div>
                </div>

                <p className="text-xs font-body text-white/60 leading-relaxed">
                  Audited operational SLA enforced across all managed units in Saadiyat Island, Yas Island, and Al Reem.
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
