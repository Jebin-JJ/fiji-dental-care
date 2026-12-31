import { MetadataRoute } from 'next';
import { prisma, services } from '@/lib/db';

const baseUrl = 'https://fijidentalcare.in';

// Rebuilt hourly so newly published (or newly due scheduled) posts appear.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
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
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1.0 : route === '/privacy-policy' || route === '/terms' ? 0.3 : 0.8,
  }));

  const servicePages = services.map((svc) => ({
    url: `${baseUrl}/services/${svc.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  // Same visibility rule as the public blog: Published, or Scheduled and due.
  let blogPages: MetadataRoute.Sitemap = [];
  try {
    const now = new Date();
    const posts = await prisma.blogPost.findMany({
      where: { OR: [{ status: 'Published' }, { status: 'Scheduled', publishedAt: { lte: now } }] },
      select: { slug: true, updatedAt: true },
      orderBy: { publishedAt: 'desc' },
    });
    blogPages = posts.map((p) => ({
      url: `${baseUrl}/blog/${p.slug}`,
      lastModified: p.updatedAt,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    }));
  } catch (err) {
    // Never fail the whole sitemap because the database is unavailable.
    console.error('[sitemap] Could not load blog posts:', err);
  }

  return [...corePages, ...servicePages, ...blogPages];
}
