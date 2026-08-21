import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Dental Membership Plans & Packages | Fiji Dental Care",
  description: "Save on family dental care with Fiji Dental Care membership plans. Complimentary consultations, free cleanings, and exclusive discounts on specialist procedures in Hosur.",
  alternates: {
    canonical: "https://fijidentalcare.in/membership-plans",
  },
};

export default function MembershipPlansLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
