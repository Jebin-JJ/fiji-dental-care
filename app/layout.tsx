import type { Metadata } from "next";
import { Jost, Fraunces } from "next/font/google";
import "./globals.css";
import { ClientLayout } from "@/components/layout/client-layout";
import { JsonLd } from "@/components/shared/json-ld";
import { PromoPopup } from "@/components/shared/promo-popup";

// Body / UI face: Jost — a clean geometric sans with warmth at small sizes.
const bodyFont = Jost({
  variable: "--font-body-face",
  subsets: ["latin"],
  display: "swap",
});

// Display face: Fraunces — a warm, elegant serif. Its strokes stay solid at large
// sizes (Bodoni Moda's hairlines thinned to nothing in big headings).
const displayFont = Fraunces({
  variable: "--font-display-face",
  subsets: ["latin"],
  axes: ["opsz"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Fiji Dental Care | Dental Implants & Prosthodontist in Hosur",
    template: "%s | Fiji Dental Care",
  },
  description: "Fiji Dental Care is Hosur's premier dental clinic led by Dr. Ajila Theresita MDS. Expert dental implants, prosthodontics, cosmetic smile makeovers, root canal, and family dental care in Hosur.",
  keywords: [
    "Fiji Dental Care",
    "Best Dental Clinic in Hosur",
    "Best Dentist in Hosur",
    "Dental Implants Hosur",
    "Prosthodontist in Hosur",
    "Implantologist in Hosur",
    "Cosmetic Dentist Hosur",
    "Family Dentist Hosur",
    "Smile Makeover Hosur",
    "Painless Dentistry Hosur",
    "Dr. Ajila Theresita MDS"
  ],
  metadataBase: new URL("https://fijidentalcare.in"),
  alternates: {
    canonical: "https://fijidentalcare.in",
  },
  openGraph: {
    title: "Fiji Dental Care | Dental Implants & Prosthodontist in Hosur",
    description: "Fiji Dental Care is Hosur's premier dental clinic led by Dr. Ajila Theresita MDS. Specialist dental implants, prosthodontics, and cosmetic treatments in Hosur.",
    url: "https://fijidentalcare.in",
    siteName: "Fiji Dental Care",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "Fiji Dental Care name plaque with Dr. Ajila Theresita F, MDS, Prosthodontist and Implantologist",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fiji Dental Care | Dental Implants & Prosthodontist in Hosur",
    description: "Fiji Dental Care is Hosur's premier dental clinic led by Dr. Ajila Theresita MDS. Specialist dental implants, prosthodontics, and cosmetic treatments in Hosur.",
    images: ["/images/og-default.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Global Dentist schema payload
  const dentistSchemaData = {
    name: "Fiji Dental Care",
    image: "https://fijidentalcare.in/images/og-default.jpg",
    logo: "https://fijidentalcare.in/images/fiji_logo.webp"
  };

  return (
    <html
      lang="en"
      className={`${bodyFont.variable} ${displayFont.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col font-sans bg-background text-foreground antialiased pt-16">
        <JsonLd type="Dentist" data={dentistSchemaData} />
        <PromoPopup />
        
        <ClientLayout>
          {children}
        </ClientLayout>
      </body>
    </html>
  );
}
