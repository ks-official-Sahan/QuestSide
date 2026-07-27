'use client';

import React from 'react';
import { COMPANY } from '@/lib/constants/company';
import { ShieldCheck, Phone } from 'lucide-react';

export function MarqueeBanner() {
  return (
    <div className="w-full bg-[#1B2A4A] border-b border-white/10 text-[11px] font-mono py-2.5 px-4 md:px-8 uppercase tracking-widest text-[#C5A059] flex justify-between items-center z-50 relative">
      <div className="flex items-center gap-2">
        <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059]" />
        <span>QUESTSIDE REAL ESTATE ABU DHABI • TRADE LICENSE: {COMPANY.regulatory.trade_license} (RERA ORN: {COMPANY.regulatory.rera_orn})</span>
      </div>
      <div className="hidden md:flex items-center gap-2 text-white">
        <Phone className="w-3.5 h-3.5 text-[#C5A059]" />
        <span>24/7 SLA DISPATCHER: {COMPANY.contact.emergency_hotline}</span>
      </div>
    </div>
  );
}
