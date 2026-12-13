import React from 'react';
import { notFound } from 'next/navigation';
import { COMPANY } from '@/lib/constants/company';
import { ContactFormSection } from '@/components/sections/contact/ContactFormSection';
import Link from 'next/link';
import { ArrowLeft, ShieldCheck, CheckCircle2 } from 'lucide-react';

export function generateStaticParams() {
  return COMPANY.services.map((service) => ({
    slug: service.id,
  }));
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = COMPANY.services.find((s) => s.id === slug);

  if (!service) {
    notFound();
  }

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    serviceType: service.title,
    provider: {
      '@type': 'RealEstateAgent',
      name: COMPANY.name,
      url: COMPANY.contact.website,
    },
    areaServed: {
      '@type': 'AdministrativeArea',
      name: 'Abu Dhabi Emirate',
    },
    description: service.fullDescription,
    url: `${COMPANY.contact.website}/services/${slug}`,
  };

  return (
    <div className="pt-24 min-h-screen bg-[#050505] text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd).replace(/</g, "\\u003c") }}
      />
      <section className="py-20 px-4 md:px-8 max-w-screen-2xl mx-auto border-b border-white/10">
        <Link href="/services" className="inline-flex items-center gap-2 text-xs font-mono text-[#C5A059] mb-8 hover:underline">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Verticals</span>
        </Link>

        <div className="max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C5A059]/15 border border-[#C5A059]/30 text-[#C5A059] text-[11px] font-semibold uppercase tracking-[0.2em]">
            <span>SPECIALIZED SERVICE VERTICAL</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-headline font-extrabold tracking-tight leading-tight">
            {service.title}
          </h1>

          <p className="text-white/80 text-base md:text-xl font-body leading-relaxed">
            {service.fullDescription}
          </p>
        </div>
      </section>

      {/* Service Details Section */}
      <section className="py-24 px-4 md:px-8 max-w-screen-2xl mx-auto space-y-12">
        <div className="double-bezel-outer">
          <div className="double-bezel-inner space-y-8">
            <h2 className="text-2xl font-headline font-bold text-white">
              Institutional Deliverables & SLA Guarantees
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-3">
                <ShieldCheck className="w-8 h-8 text-[#C5A059]" />
                <h3 className="text-lg font-headline font-bold text-white">Regulatory Compliance</h3>
                <p className="text-xs text-white/70 leading-relaxed">
                  Full alignment with Department of Municipalities and Transport (DMT) and Tawtheeq registration standards.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-3">
                <CheckCircle2 className="w-8 h-8 text-[#C5A059]" />
                <h3 className="text-lg font-headline font-bold text-white">Dedicated Account Director</h3>
                <p className="text-xs text-white/70 leading-relaxed">
                  Direct escalation line to senior executive management led by Managing Director Baha Eldin Amir.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <ContactFormSection />
    </div>
  );
}
