import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Dental Services & Treatments | Fiji Dental Care",
  description: "Explore advanced dental treatments in Hosur at Fiji Dental Care. Dental implants, prosthodontics, cosmetic dentistry, root canals, and family dental care.",
  alternates: {
    canonical: "https://fijidentalcare.in/services",
  },
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
