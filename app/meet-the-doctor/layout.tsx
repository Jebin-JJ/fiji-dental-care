import { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Meet Dr. Ajila Theresita, MDS",
    description:
      "Meet Dr. Ajila Theresita, MDS in Prosthodontics and Crown & Bridge. Leading specialist in dental implants, full-mouth crowns, and aesthetic smile rehabilitation in Hosur.",
    path: '/meet-the-doctor',
  }),
};

export default function MeetDoctorLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
