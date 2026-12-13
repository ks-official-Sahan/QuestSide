import { MetadataRoute } from 'next';
import { COMPANY } from '@/lib/constants/company';
import { getCachedAllListings } from '@/lib/propertyfinder/cache';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = COMPANY.contact.website;

  const staticEntries: MetadataRoute.Sitemap = [
    '',
    '/about',
    '/services',
    '/properties',
    '/contact',
    '/privacy-policy',
    '/terms-and-conditions',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'daily' : 'weekly',
    priority: route === '' ? 1.0 : 0.8,
  }));

  const serviceEntries: MetadataRoute.Sitemap = COMPANY.services.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  let propertyEntries: MetadataRoute.Sitemap = [];
  try {
    const properties = await getCachedAllListings();
    propertyEntries = properties.map((p) => {
      const modDate = p.pf_updated_at ?? p.pf_published_at;
      return {
        url: `${baseUrl}/properties/${p.slug}`,
        lastModified: modDate ? new Date(modDate) : new Date(),
        changeFrequency: 'daily' as const,
        priority: 0.9,
      };
    });
  } catch (err) {
    console.warn("[Sitemap] Failed to fetch property entries for sitemap", err);
  }

  return [
    ...staticEntries,
    ...serviceEntries,
    ...propertyEntries,
    { url: `${baseUrl}/developer`, priority: 0.3 },
  ];
}
