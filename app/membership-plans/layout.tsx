import { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Dental Membership Plans & Packages",
    description:
      "Save on family dental care with Fiji Dental Care membership plans. Complimentary consultations, free cleanings, and exclusive discounts on specialist procedures in Hosur.",
    path: '/membership-plans',
  }),
};

export default function MembershipPlansLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
