import type { Metadata } from 'next';

export const SITE_URL = 'https://fijidentalcare.in';
export const SITE_NAME = 'Fiji Dental Care';
export const DEFAULT_OG_IMAGE = {
  url: '/images/og-default.jpg',
  width: 1200,
  height: 630,
  alt: 'Fiji Dental Care name plaque with Dr. Ajila Theresita F, MDS, Prosthodontist and Implantologist',
};

/** Trim a description to ~160 characters at a word boundary. */
export function clampDescription(text: string, max = 160): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:.\s]+$/, '')}…`;
}

interface PageSeo {
  /** Page title without the brand; the root template appends " | Fiji Dental Care". */
  title: string;
  description: string;
  /** Path beginning with "/". */
  path: string;
  image?: { url: string; alt?: string; width?: number; height?: number } | null;
  type?: 'website' | 'article';
  /** Use the title as-is, without the brand template. */
  absoluteTitle?: boolean;
}

/**
 * Page metadata with its own canonical, Open Graph and Twitter card.
 * Next merges metadata shallowly, so a page that leaves openGraph/twitter out
 * inherits the homepage's title and URL — every page sets them here instead.
 */
export function pageMetadata({ title, description, path, image, type = 'website', absoluteTitle }: PageSeo): Metadata {
  const desc = clampDescription(description);
  const url = `${SITE_URL}${path === '/' ? '' : path}`;
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;
  const img = image ?? DEFAULT_OG_IMAGE;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description: desc,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description: desc,
      url,
      siteName: SITE_NAME,
      locale: 'en_IN',
      type,
      images: [img],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: desc,
      images: [img.url],
    },
  };
}
