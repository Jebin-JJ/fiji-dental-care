import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { ClientLayout } from "@/components/layout/client-layout";
import { JsonLd } from "@/components/shared/json-ld";
import { PromoPopup } from "@/components/shared/promo-popup";

const inter = Inter({
  variable: "--font-inter-sans",
  subsets: ["latin"],
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Best Dental Clinic in Hosur | Fiji Dental Care",
    template: "%s | Fiji Dental Care",
  },
  description: "Fiji Dental Care is Hosur's premium, specialist-led dental clinic headed by Dr. Ajila Theresita, MDS. Offering painless dental implants, prosthodontics, cosmetic smile makeovers, and family dentistry.",
  keywords: [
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
    title: "Best Dental Clinic in Hosur | Fiji Dental Care",
    description: "Fiji Dental Care offers specialist dental implants, prosthodontics, and cosmetic treatments in Hosur under Dr. Ajila Theresita, MDS.",
    url: "https://fijidentalcare.in",
    siteName: "Fiji Dental Care",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Dental Clinic in Hosur | Fiji Dental Care",
    description: "Fiji Dental Care offers specialist dental implants, prosthodontics, and cosmetic treatments in Hosur under Dr. Ajila Theresita, MDS.",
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
    image: "https://fijidentalcare.in/images/logo.png"
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfairDisplay.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col font-sans bg-background text-foreground antialiased pt-16">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <JsonLd type="Dentist" data={dentistSchemaData} />
          <PromoPopup />
          
          <ClientLayout>
            {children}
          </ClientLayout>
        </ThemeProvider>
      </body>
    </html>
  );
}
