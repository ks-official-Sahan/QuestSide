'use client';

import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { COMPANY } from '@/lib/constants/company';

export function WhatsAppFAB() {
  const whatsappUrl = `https://wa.me/${COMPANY.contact.phone_primary.replace(/[^0-9]/g, '')}?text=${encodeURIComponent('Hello QuestSide Real Estate, I would like to inquire about your Abu Dhabi property management and luxury listings.')}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with QuestSide Real Estate on WhatsApp"
      className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 group"
    >
      <FaWhatsapp className="w-8 h-8 group-hover:rotate-12 transition-transform" />
      <span className="absolute right-16 bg-black/80 text-white text-[11px] font-mono font-bold px-3 py-1.5 rounded-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-white/10">
        24/7 SLA WhatsApp Dispatcher
      </span>
    </a>
  );
}
