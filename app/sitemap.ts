import { MetadataRoute } from 'next';
import { COMPANY } from '@/lib/constants/company';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = COMPANY.contact.website;

  const routes = [
    '',
    '/about',
    '/services',
    '/properties',
    '/projects',
    '/blog',
    '/guides',
    '/contact',
    '/privacy-policy',
    '/terms-and-conditions',
  ];

  const serviceRoutes = COMPANY.services.map((service) => `/services/${service.id}`);

  return [...routes, ...serviceRoutes].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1.0 : 0.8,
  }));
}
