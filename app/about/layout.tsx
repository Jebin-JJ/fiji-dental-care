import { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = {
  ...pageMetadata({
    title: "About Us",
    description:
      "Learn about Fiji Dental Care in Hosur. Founded on clinical precision and compassionate care, led by Chief Specialist Dr. Ajila Theresita MDS.",
    path: '/about',
  }),
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
