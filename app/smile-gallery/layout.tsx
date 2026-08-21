import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Smile Gallery & Before-After Transformations | Fiji Dental Care",
  description: "View real patient smile transformations, before-and-after cases of dental implants, ceramic veneers, teeth whitening, and full mouth crowns at Fiji Dental Care Hosur.",
  alternates: {
    canonical: "https://fijidentalcare.in/smile-gallery",
  },
};

export default function SmileGalleryLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
