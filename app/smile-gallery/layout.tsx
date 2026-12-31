import { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Smile Gallery & Before-After Cases",
    description:
      "View real patient smile transformations, before-and-after cases of dental implants, ceramic veneers, teeth whitening, and full mouth crowns at Fiji Dental Care Hosur.",
    path: '/smile-gallery',
  }),
};

export default function SmileGalleryLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
