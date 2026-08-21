import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "About Us | Fiji Dental Care",
  description: "Learn about Fiji Dental Care in Hosur. Founded on clinical precision and compassionate care, led by Chief Specialist Dr. Ajila Theresita MDS.",
  alternates: {
    canonical: "https://fijidentalcare.in/about",
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
