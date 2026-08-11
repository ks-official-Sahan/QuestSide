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
      className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-2xl [@media(hover:hover)]:hover:scale-105 active:scale-[0.97] transition-[transform,box-shadow] duration-160 ease-out group"
    >
      <FaWhatsapp className="w-8 h-8 [@media(hover:hover)]:group-hover:rotate-12 transition-transform duration-200 ease-out" />
      <span className="absolute right-16 bg-black/80 text-white text-[11px] font-mono font-bold px-3 py-1.5 rounded-xl whitespace-nowrap opacity-0 scale-95 origin-right [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-hover:scale-100 transition-[opacity,transform] duration-160 ease-out pointer-events-none border border-white/10">
        24/7 SLA WhatsApp Dispatcher
      </span>
    </a>
  );
}
