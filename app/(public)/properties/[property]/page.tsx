import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getAllListingSlugs,
  getCachedAllListings,
  getListingBySlug,
} from "@/lib/propertyfinder/cache";
import { getRelatedListings } from "@/lib/propertyfinder/related";
import { PropertyPageContent } from "@/components/sections/property/PropertyPageContent";
import { RelatedListingsSection } from "@/components/sections/property/RelatedListingsSection";
import { COMPANY } from "@/lib/constants/company";

export async function generateStaticParams() {
  const slugs = await getAllListingSlugs();
  if (slugs.length === 0) {
    return [{ property: "saadiyat-lagoons-6-bedroom-waterfront-villa" }];
  }
  return slugs;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ property: string }>;
}): Promise<Metadata> {
  const { property: slug } = await params;
  const p = await getListingBySlug(slug);
  if (!p) return { title: "Property Not Found | QuestSide Real Estate" };

  const desc =
    (p.description ?? "").slice(0, 155) ||
    `${p.title} — luxury property in ${p.location.name} by QuestSide Real Estate Abu Dhabi.`;
  const pageUrl = `${COMPANY.contact.website}/properties/${slug}`;
  const brand = COMPANY.name;
  const titleBase = p.seo_title ?? p.title;
  const title = `${titleBase} | ${brand}`;

  return {
    title,
    description: desc,
    alternates: { canonical: pageUrl },
    openGraph: {
      siteName: COMPANY.name,
      title,
      description: desc,
      url: pageUrl,
      images: p.image_url
        ? [{ url: p.image_url, width: 1200, height: 630, alt: p.seo_title ?? p.title }]
        : [],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: desc,
      images: p.image_url ? [p.image_url] : [],
    },
  };
}

export default async function PropertyDetailPage({
  params,
}: {
  params: Promise<{ property: string }>;
}) {
  const { property: slug } = await params;
  const property = await getListingBySlug(slug);
  if (!property) notFound();

  const allListings = await getCachedAllListings();
  const related = getRelatedListings(property, allListings, 3);

  const asOfIso = property.pf_published_at ?? property.pf_updated_at;
  const asOfYmd =
    asOfIso && asOfIso.length >= 10 ? asOfIso.slice(0, 10) : null;
  const asOfYear =
    asOfIso && asOfIso.length >= 4 ? asOfIso.slice(0, 4) : null;

  const propertyJsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: property.title,
    description: property.description ?? property.title,
    url: `${COMPANY.contact.website}/properties/${slug}`,
    image: property.image_url ? [property.image_url] : [],
    datePosted: property.pf_published_at ?? new Date().toISOString(),
    offers: {
      "@type": "Offer",
      price: property.price_aed || 0,
      priceCurrency: "AED",
      availability: "https://schema.org/InStock",
      validFrom: property.pf_published_at ?? new Date().toISOString(),
    },
    itemOffered: {
      "@type": "SingleFamilyResidence",
      name: property.title,
      address: {
        "@type": "PostalAddress",
        addressLocality: property.location.name || "Abu Dhabi",
        addressRegion: "Abu Dhabi Emirate",
        addressCountry: "AE",
      },
      numberOfRooms: property.bedrooms ?? undefined,
      numberOfBathroomsTotal: property.bathrooms ?? undefined,
      floorSize: property.space_sqft ? {
        "@type": "QuantitativeValue",
        value: property.space_sqft,
        unitCode: "FTK",
      } : undefined,
    },
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(propertyJsonLd) }}
      />

      <PropertyPageContent
        property={property}
        asOfYmd={asOfYmd}
        asOfYear={asOfYear}
      />

      <RelatedListingsSection properties={related} />
    </div>
  );
}
