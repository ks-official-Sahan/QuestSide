"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

const FAQS = [
  {
    question: "What is QuestSide Real Estate's emergency maintenance SLA response time?",
    answer: "QuestSide Real Estate guarantees an emergency maintenance dispatcher response time of under 15 minutes for all enrolled landlord units in Abu Dhabi. Emergency dispatches handle urgent plumbing, electrical, HVAC cooling, and structural hazards 24/7.",
  },
  {
    question: "Which Abu Dhabi enclaves does QuestSide Real Estate specialize in?",
    answer: "QuestSide specializes in high-net-worth residential and commercial portfolios across Saadiyat Island (Saadiyat Lagoons, Cultural District), Yas Island (Noya, Water's Edge), Al Reem Island, Al Raha Beach, and Corniche Road Abu Dhabi.",
  },
  {
    question: "What regulatory licenses does QuestSide Real Estate hold?",
    answer: "QuestSide Real Estate operates under Trade License 567302, RERA ORN 300, and DCC License 95794. All operations adhere strictly to the Department of Municipalities and Transport (DMT) and Dubai Land Department framework.",
  },
  {
    question: "How does QuestSide assist with the 10-Year UAE Golden Visa?",
    answer: "Investors acquiring real estate assets valued at AED 2,000,000 or above qualify for the 10-year renewable UAE Golden Visa. QuestSide provides end-to-end investment structuring, title deed registration, and immigration processing for buyers and family offices.",
  },
  {
    question: "How are rental payments and escrow accounting managed for landlords?",
    answer: "QuestSide utilizes triple-audit accounting software integrated with automated bank transfers. Landlords receive itemized monthly ledgers, maintenance receipts, and automated quarterly escrow payouts directly to their bank accounts.",
  },
];

export function GEOAccordionFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const jsonLdSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": FAQS.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer,
      },
    })),
  };

  return (
    <section className="py-28 md:py-36 px-4 md:px-8 max-w-screen-2xl mx-auto border-t border-white/10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdSchema).replace(/</g, "\\u003c") }}
      />

      <div className="max-w-3xl mb-16 space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C5A059]/15 border border-[#C5A059]/30 text-[#C5A059] text-[11px] font-semibold uppercase tracking-[0.2em]">
          <span>GEO DISCOVERABILITY & FREQUENTLY ASKED QUESTIONS</span>
        </div>

        <h2 className="text-3xl md:text-5xl font-headline font-bold tracking-tight text-white">
          Abu Dhabi Real Estate <span className="italic font-display font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#C5A059] via-[#F5F0E8] to-[#C5A059]">Intelligence & FAQ.</span>
        </h2>

        <p className="text-white/70 text-base md:text-lg font-body leading-relaxed">
          Clear answers regarding landlord SLAs, regulatory compliance, Golden Visa thresholds, and property management in Abu Dhabi.
        </p>
      </div>

      <div className="max-w-4xl mx-auto space-y-4">
        {FAQS.map((faq, idx) => {
          const isOpen = openIndex === idx;

          return (
            <div
              key={faq.question}
              className="double-bezel-outer transition-[border-color,box-shadow] duration-200 ease-out"
            >
              <div className="double-bezel-inner space-y-0 p-4 md:p-6">
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${idx}`}
                  className="w-full flex items-center justify-between gap-4 text-left py-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-lg cursor-pointer group"
                >
                  <div className="flex items-center gap-3">
                    <HelpCircle className="w-5 h-5 text-[#C5A059] shrink-0" />
                    <span className="text-base md:text-lg font-headline font-bold text-white [@media(hover:hover)]:group-hover:text-[#C5A059] transition-colors duration-160">
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-[#C5A059] shrink-0 transition-transform duration-200 ease-out ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <div
                  id={`faq-answer-${idx}`}
                  role="region"
                  aria-labelledby={`faq-question-${idx}`}
                  hidden={!isOpen}
                  className={`grid transition-[grid-template-rows,opacity] duration-220 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden text-xs md:text-sm font-body text-white/70 leading-relaxed pl-8 pt-4 mt-4 border-t border-white/10">
                    {faq.answer}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
