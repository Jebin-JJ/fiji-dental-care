import { MetadataRoute } from 'next';
import { services } from '@/lib/db';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://fijidentalcare.in';

  // Core kept pages list
  const corePages = [
    '',
    '/about',
    '/services',
    '/meet-the-doctor',
    '/smile-gallery',
    '/membership-plans',
    '/blog',
    '/appointment',
    '/contact',
    '/privacy-policy',
    '/terms',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1.0 : 0.8,
  }));

  // Dynamic services pages
  const servicePages = services.map((svc) => ({
    url: `${baseUrl}/services/${svc.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...corePages, ...servicePages];
}
export const dynamic = 'force-static';
