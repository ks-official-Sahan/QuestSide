import React from "react";
import Link from "next/link";
import { COMPANY } from "@/lib/constants/company";
import {
  ShieldCheck,
  Clock,
  Home,
  Building2,
  FileSpreadsheet,
  Award,
  ArrowRight,
} from "lucide-react";

const iconMap = {
  ShieldCheck,
  Clock,
  Home,
  Building2,
  FileSpreadsheet,
  Award,
};

export function ServicesBentoGrid() {
  return (
    <section className="py-28 md:py-36 px-4 md:px-8 max-w-screen-2xl mx-auto border-t border-white/10">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
        <div className="max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C5A059]/15 border border-[#C5A059]/30 text-[#C5A059] text-[11px] font-semibold uppercase tracking-[0.2em]">
            <span>6 STRATEGIC VERTICALS</span>
          </div>

          <h2 className="text-3xl md:text-5xl font-headline font-bold tracking-[-0.03em] leading-tight text-white [text-wrap:balance]">
            The 6 Sides of <span className="italic font-display font-normal text-[#C5A059]">Real Estate Excellence.</span>
          </h2>

          <p className="text-white/70 text-base md:text-lg font-body leading-relaxed">
            Full-spectrum real estate services tailored for high-net-worth investors, family offices, and property owners in Abu Dhabi.
          </p>
        </div>

        <Link href="/services">
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white/10 border border-white/20 [@media(hover:hover)]:hover:border-[#C5A059] text-xs font-headline font-bold uppercase tracking-wider transition-[border-color,background-color] duration-160 ease-out text-white cursor-pointer">
            <span>View All Verticals</span>
            <ArrowRight className="w-4 h-4 text-[#C5A059]" />
          </div>
        </Link>
      </div>

      {/* Services Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {COMPANY.services.map((service, idx) => {
          const IconComponent = iconMap[service.icon as keyof typeof iconMap] || Home;

          return (
            <Link
              key={service.id}
              href={`/services/${service.slug}`}
              className="block group"
            >
              <div className="service-card double-bezel-outer [@media(hover:hover)]:group-hover:-translate-y-1.5 transition-[transform,box-shadow] duration-200 ease-out">
                <div className="double-bezel-inner h-full flex flex-col justify-between space-y-6">
                  
                  {/* Icon & Index */}
                  <div className="flex items-center justify-between">
                    <div className="w-14 h-14 rounded-2xl bg-[#1B2A4A] text-[#C5A059] flex items-center justify-center shadow-lg [@media(hover:hover)]:group-hover:bg-[#C5A059] [@media(hover:hover)]:group-hover:text-black transition-colors duration-200 ease-out">
                      <IconComponent className="w-7 h-7" />
                    </div>
                    <span className="text-xs font-mono font-bold text-[#C5A059]">
                      0{idx + 1}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-3">
                    <h3 className="text-xl font-headline font-bold text-white [@media(hover:hover)]:group-hover:text-[#C5A059] transition-colors duration-160">
                      {service.title}
                    </h3>
                    <p className="text-white/70 font-body text-xs md:text-sm leading-relaxed">
                      {service.fullDescription}
                    </p>
                  </div>

                  {/* CTA Link */}
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                    <span className="text-xs font-semibold text-white/80 [@media(hover:hover)]:group-hover:text-[#C5A059] transition-colors duration-160">
                      Explore Service Details
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#C5A059] [@media(hover:hover)]:group-hover:translate-x-1 transition-transform duration-160 ease-out" />
                  </div>

                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
