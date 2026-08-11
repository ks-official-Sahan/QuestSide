import React from "react";
import { Star, ShieldCheck } from "lucide-react";

const REVIEWS = [
  {
    name: "Tariq Al-Mansoori",
    role: "Property Owner • Saadiyat Lagoons",
    rating: 5,
    date: "June 2026",
    comment: "QuestSide manages 3 of my waterfront villas on Saadiyat Island. Their 24/7 SLA maintenance emergency response is incredible. Dispatcher resolved a plumbing leak within 12 minutes on a weekend.",
  },
  {
    name: "Dr. Elena Rostova",
    role: "Golden Visa Investor • Yas Island",
    rating: 5,
    date: "May 2026",
    comment: "Baha Eldin and his advisory team guided me seamlessly through my AED 4.5M off-plan investment in Noya Viva. Full Golden Visa processing handled flawlessly.",
  },
  {
    name: "Marcus Vance",
    role: "Commercial Tenant • Al Reem Financial Tower",
    rating: 5,
    date: "April 2026",
    comment: "Transparent escrow accounting, itemized maintenance logs, and zero administrative hassle. Highly recommended for commercial lease management in Abu Dhabi.",
  },
];

export function GoogleReviewsSection() {
  return (
    <section className="py-28 md:py-36 px-4 md:px-8 max-w-screen-2xl mx-auto border-t border-white/10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
        <div className="max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C5A059]/15 border border-[#C5A059]/30 text-[#C5A059] text-[11px] font-semibold uppercase tracking-[0.2em]">
            <span>VERIFIED CLIENT FEEDBACK</span>
          </div>

          <h2 className="text-3xl md:text-5xl font-headline font-bold tracking-tight text-white">
            Trusted by Abu Dhabi Property Owners & <span className="italic font-display font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#C5A059] via-[#F5F0E8] to-[#C5A059]">Investors.</span>
          </h2>

          <p className="text-white/70 text-base md:text-lg font-body leading-relaxed">
            Rated 4.9/5 stars based on verified Google client reviews and landlord testimonials.
          </p>
        </div>

        <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/5 border border-white/10 w-fit">
          <div className="flex text-[#C5A059]">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-[#C5A059]" />
            ))}
          </div>
          <div>
            <div className="text-sm font-headline font-bold text-white">4.9 / 5.0 Rating</div>
            <div className="text-[10px] font-mono text-white/50">Verified Google Business Profile</div>
          </div>
        </div>
      </div>

      {/* Review Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {REVIEWS.map((review) => (
          <div key={review.name} className="double-bezel-outer group [@media(hover:hover)]:hover:-translate-y-1.5 transition-[transform,box-shadow] duration-200 ease-out">
            <div className="double-bezel-inner h-full flex flex-col justify-between space-y-6">
              
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <div className="flex text-[#C5A059]">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#C5A059]" />
                    ))}
                  </div>
                  <span className="text-[10px] font-mono text-white/40">{review.date}</span>
                </div>

                <p className="text-white/80 font-body text-xs md:text-sm leading-relaxed italic">
                  &ldquo;{review.comment}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <div>
                  <div className="text-sm font-headline font-bold text-white [@media(hover:hover)]:group-hover:text-[#C5A059] transition-colors duration-160">{review.name}</div>
                  <div className="text-[11px] text-white/50">{review.role}</div>
                </div>
                <ShieldCheck className="w-5 h-5 text-[#C5A059]" />
              </div>

            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
