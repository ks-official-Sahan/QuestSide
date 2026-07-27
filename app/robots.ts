import { MetadataRoute } from 'next';
import { COMPANY } from '@/lib/constants/company';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin/', '/api/'],
    },
    sitemap: `${COMPANY.contact.website}/sitemap.xml`,
  };
}
