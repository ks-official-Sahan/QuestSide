"use client";

import React, { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Image from "next/image";
import Link from "next/link";
import { COMPANY } from "@/lib/constants/company";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const HERO_IMAGE_URL =
  "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=2400&q=85";
const HERO_BG2_URL =
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2400&q=85";

interface HeroScrollSequenceProps {
  content?: {
    headline?: string;
    subheadline?: string;
  };
}

export function HeroScrollSequence({ content }: HeroScrollSequenceProps) {
  const outerWrapperRef = useRef<HTMLDivElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);
  const bgImageRef = useRef<HTMLDivElement>(null);
  const bgImageRef2 = useRef<HTMLDivElement>(null);
  const centerLogoRef = useRef<HTMLDivElement>(null);

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(motionQuery.matches);
    const handleMotionChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    motionQuery.addEventListener("change", handleMotionChange);

    const mobileQuery = window.matchMedia("(max-width: 767px)");
    setIsMobile(mobileQuery.matches);
    const handleMobileChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mobileQuery.addEventListener("change", handleMobileChange);

    return () => {
      motionQuery.removeEventListener("change", handleMotionChange);
      mobileQuery.removeEventListener("change", handleMobileChange);
    };
  }, []);

  useGSAP(
    () => {
      if (prefersReducedMotion || isMobile) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: outerWrapperRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });

      // Background Layer 1 subtle zoom out & fade
      tl.to(
        bgImageRef.current,
        { scale: 1.1, opacity: 0.15, ease: "none" },
        0
      );

      // Background Layer 2 crossfade in
      tl.to(
        bgImageRef2.current,
        { opacity: 0.45, scale: 1.05, ease: "none" },
        0.15
      );

      // Hero Content text fade out & scale
      tl.to(
        heroContentRef.current,
        { opacity: 0, y: -80, scale: 0.95, ease: "power1.in" },
        0.3
      );

      // Center Emblem reveal
      tl.fromTo(
        centerLogoRef.current,
        { opacity: 0, scale: 0.94 },
        { opacity: 1, scale: 1, ease: "power2.out" },
        0.55
      );

      // Center Emblem exit
      tl.to(
        centerLogoRef.current,
        { opacity: 0, scale: 1.1, ease: "power1.in" },
        0.85
      );
    },
    { scope: outerWrapperRef, dependencies: [prefersReducedMotion, isMobile] }
  );

  return (
    <div
      ref={outerWrapperRef}
      className={cn(
        "relative w-full bg-[#050505] text-white",
        prefersReducedMotion || isMobile ? "h-[100dvh]" : "h-[220vh]"
      )}
    >
      {/* Sticky Viewport Frame */}
      <div className="sticky top-0 w-full h-[100dvh] overflow-hidden flex flex-col justify-between">
        
        {/* Background Layer 1 */}
        <div ref={bgImageRef} className="absolute inset-0 z-0 opacity-40">
          <Image
            src={HERO_IMAGE_URL}
            alt="QuestSide Luxury Villa Architecture"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        {/* Background Layer 2 */}
        <div ref={bgImageRef2} className="absolute inset-0 z-0 opacity-0">
          <Image
            src={HERO_BG2_URL}
            alt="Abu Dhabi Skyline Dusk View"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        {/* Hero Fog & Dark Vignette */}
        <div className="absolute inset-0 hero-fog z-[1] pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-black/60 z-[1] pointer-events-none" />

        {/* Center Brand Emblem with Official Logo */}
        <div
          ref={centerLogoRef}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none flex flex-col items-center justify-center opacity-0"
        >
          <div className="p-6 rounded-3xl bg-[#050505]/90 border-2 border-[#C5A059] flex items-center justify-center shadow-2xl backdrop-blur-2xl">
            <Image
              src="/images/logo.png"
              alt="QuestSide Real Estate Logo"
              width={260}
              height={78}
              className="h-16 md:h-22 w-auto object-contain"
            />
          </div>
        </div>

        {/* Hero Content */}
        <div
          ref={heroContentRef}
          className={cn(
            "relative z-10 w-full max-w-screen-2xl mx-auto px-6 md:px-12 pt-20 md:pt-28 pb-12 flex flex-col justify-between h-full text-white",
            (prefersReducedMotion || isMobile) && "animate-in fade-in slide-in-from-bottom-3 duration-300 ease-out"
          )}
        >
          <div className="max-w-4xl space-y-6">
            
            {/* Eyebrow Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#C5A059]/15 backdrop-blur-md border border-[#C5A059]/30 text-[#C5A059] text-xs font-semibold uppercase tracking-[0.2em]">
              <span className="w-2 h-2 rounded-full bg-[#C5A059] animate-pulse"></span>
              <span>Abu Dhabi Brokerage & Property Management</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-headline font-extrabold tracking-[-0.03em] leading-[1.08] drop-shadow-2xl [text-wrap:balance]">
              {content?.headline || "Your Property,"}{" "}
              <span className="block text-[#C5A059]">
                {content?.subheadline || "Our Priority."}
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base md:text-xl text-white/80 font-body max-w-2xl leading-relaxed drop-shadow-md">
              Abu Dhabi&apos;s premier real estate consultancy. Delivering end-to-end landlord representation, SLA-backed emergency maintenance, and high-yielding investment portfolios across Saadiyat Island, Yas Island, and Al Reem.
            </p>

            {/* CTA Buttons */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <Link href="/properties">
                <Button size="lg" variant="primary" className="group flex items-center gap-3">
                  <span>Explore Properties</span>
                  <span className="w-7 h-7 rounded-full bg-black/20 flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1">
                    <ArrowRight className="w-3.5 h-3.5 text-black" />
                  </span>
                </Button>
              </Link>

              <Link href="/contact">
                <Button size="lg" variant="outline">
                  Request Proposal
                </Button>
              </Link>
            </div>
          </div>

          {/* Footer Metrics */}
          <div className="pt-8 border-t border-white/10 flex flex-wrap justify-between items-center text-xs font-mono text-white/60 gap-4">
            <div className="flex items-center gap-6">
              <div>TRADE LICENSE: <span className="text-white font-bold">{COMPANY.regulatory.trade_license}</span></div>
              <div>RERA ORN: <span className="text-[#C5A059] font-bold">{COMPANY.regulatory.rera_orn}</span></div>
            </div>
            <div className="text-[#C5A059]">
              24/7 SLA EMERGENCY DISPATCHER: {COMPANY.contact.emergency_hotline}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
