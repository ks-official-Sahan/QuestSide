import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Home, Building2, PhoneCall } from "lucide-react";

export default function NotFound() {
  return (
    <main id="main-content" className="min-h-[85dvh] flex items-center justify-center px-4 md:px-8 py-24 bg-[#050505] text-white">
      <div className="max-w-2xl w-full text-center space-y-8">
        
        {/* Double-Bezel Squircle Outer Badge */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#C5A059]/15 border border-[#C5A059]/30 text-[#C5A059] text-xs font-mono font-bold uppercase tracking-widest">
          <span>404 · PAGE UNEXPLORED</span>
        </div>

        {/* Display Heading */}
        <h1 className="text-4xl md:text-6xl font-headline font-extrabold tracking-[-0.03em] leading-tight text-white [text-wrap:balance]">
          This Property Location Cannot Be Found.
        </h1>

        {/* Narrative Description */}
        <p className="text-white/70 text-base md:text-lg font-body leading-relaxed max-w-xl mx-auto">
          The requested luxury listing or page route may have been relocated or updated. Explore our portfolio or connect with a senior advisor.
        </p>

        {/* Action Buttons */}
        <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
          <Link href="/">
            <Button size="lg" variant="primary" className="flex items-center gap-2">
              <Home className="w-4 h-4" />
              <span>Return Home</span>
            </Button>
          </Link>

          <Link href="/properties">
            <Button size="lg" variant="outline" className="flex items-center gap-2">
              <Building2 className="w-4 h-4" />
              <span>Explore Portfolio</span>
            </Button>
          </Link>
        </div>

        {/* Direct Advisory Contact */}
        <div className="pt-12 border-t border-white/10 flex items-center justify-center gap-2 text-xs font-mono text-white/50">
          <PhoneCall className="w-3.5 h-3.5 text-[#C5A059]" />
          <span>Need Assistance? Contact 24/7 SLA Hotline: <span className="text-[#C5A059] font-bold">+971 50 888 9477</span></span>
        </div>

      </div>
    </main>
  );
}
