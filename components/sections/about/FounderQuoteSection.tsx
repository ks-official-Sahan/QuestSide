"use client";

import React, { useRef } from "react";
import { COMPANY } from "@/lib/constants/company";
import { Quote, Award, GraduationCap } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

export function FounderQuoteSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from(".founder-reveal", {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        },
        y: 40,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: "power3.out",
      });
    },
    { scope: containerRef }
  );

  return (
    <section ref={containerRef} className="py-28 md:py-36 px-4 md:px-8 max-w-screen-2xl mx-auto border-t border-white/10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Managing Director Portrait Frame */}
        <div className="lg:col-span-5 founder-reveal">
          <div className="double-bezel-outer group">
            <div className="double-bezel-inner space-y-6">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-white/5 border border-white/10">
                <Image
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=1000&q=80"
                  alt={COMPANY.founder.name}
                  width={800}
                  height={1000}
                  className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
                  <div className="text-xl font-headline font-bold">{COMPANY.founder.name}</div>
                  <div className="text-xs text-[#C5A059] font-medium tracking-wider uppercase">
                    {COMPANY.founder.title}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Leadership Quote & Vision */}
        <div className="lg:col-span-7 space-y-8">
          
          <div className="founder-reveal inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C5A059]/15 border border-[#C5A059]/30 text-[#C5A059] text-[11px] font-semibold uppercase tracking-[0.2em]">
            <span>LEADERSHIP VISION</span>
          </div>

          <div className="founder-reveal relative pl-8 border-l-2 border-[#C5A059] space-y-4">
            <Quote className="w-10 h-10 text-[#C5A059]/40 absolute -left-5 -top-2 bg-[#050505] p-1" />
            <blockquote className="text-2xl md:text-4xl font-display italic font-normal leading-relaxed text-white">
              &ldquo;Real estate in Abu Dhabi is not merely about physical space; it is about engineering long-term wealth, institutional trust, and unmatched lifestyle standards.&rdquo;
            </blockquote>
          </div>

          <p className="founder-reveal text-white/70 text-base md:text-lg font-body leading-relaxed">
            {COMPANY.founder.bio}
          </p>

          {/* Credentials Grid */}
          <div className="founder-reveal grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/10">
            <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/5 border border-white/5">
              <Award className="w-6 h-6 text-[#C5A059] shrink-0" />
              <div>
                <div className="text-xs font-bold font-headline uppercase text-white">20+ Years Leadership</div>
                <div className="text-[11px] text-white/50">Established 2005 in UAE</div>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/5 border border-white/5">
              <GraduationCap className="w-6 h-6 text-[#C5A059] shrink-0" />
              <div>
                <div className="text-xs font-bold font-headline uppercase text-white">Academic Excellence</div>
                <div className="text-[11px] text-white/50">MBA in Business Management</div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
