import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Meet Dr. Ajila Theresita MDS - Chief Dental Specialist | Fiji Dental Care",
  description: "Meet Dr. Ajila Theresita, MDS in Prosthodontics and Crown & Bridge. Leading specialist in dental implants, full-mouth crowns, and aesthetic smile rehabilitation in Hosur.",
  alternates: {
    canonical: "https://fijidentalcare.in/meet-the-doctor",
  },
};

export default function MeetDoctorLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
