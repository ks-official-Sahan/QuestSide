import { MetadataRoute } from 'next';
import { COMPANY } from '@/lib/constants/company';
import { getCachedAllListings } from '@/lib/propertyfinder/cache';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = COMPANY.contact.website;

  const staticRoutes = [
    '',
    '/about',
    '/services',
    '/properties',
    '/contact',
    '/privacy-policy',
    '/terms-and-conditions',
  ];

  const serviceRoutes = COMPANY.services.map((service) => `/services/${service.slug}`);

  let propertyRoutes: string[] = [];
  try {
    const properties = await getCachedAllListings();
    propertyRoutes = properties.map((p) => `/properties/${p.slug}`);
  } catch (err) {
    console.warn("[Sitemap] Failed to fetch property routes for sitemap", err);
  }

  const allRoutes = [...staticRoutes, ...serviceRoutes, ...propertyRoutes];

  return allRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route.startsWith('/properties/') ? 'daily' as const : 'weekly' as const,
    priority: route === '' ? 1.0 : route.startsWith('/properties/') ? 0.9 : 0.8,
  }));
}
