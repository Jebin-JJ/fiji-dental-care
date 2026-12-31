import { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Dental Services & Treatments in Hosur",
    description:
      "Explore advanced dental treatments in Hosur at Fiji Dental Care. Dental implants, prosthodontics, cosmetic dentistry, root canals, and family dental care.",
    path: '/services',
  }),
  // A plain-string title here would drop the root template for /services/[slug]; restate it.
  title: {
    default: 'Dental Services & Treatments in Hosur',
    template: '%s | Fiji Dental Care',
  },
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
