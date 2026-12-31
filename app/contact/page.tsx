import React from 'react';
import { Metadata } from 'next';
import { SectionHeader } from '@/components/shared/section-header';
import { ContactForm } from '@/components/shared/contact-form';
import { JsonLd } from '@/components/shared/json-ld';
import { MapPin, Phone, Mail, Clock, Navigation } from 'lucide-react';
import { getPageContent } from '@/lib/cms';
import { contactDefaults } from '@/lib/cms-schema';
import { pageMetadata } from '@/lib/seo';

// Read CMS copy on every request so admin edits show immediately.
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Contact Us & Directions in Hosur",
    description:
      "Get directions, contact numbers, and clinical schedule for Fiji Dental Care Hosur. Request appointments or message our coordinator on WhatsApp.",
    path: '/contact',
  }),
};

export default async function ContactPage() {
  const content = await getPageContent('contact', contactDefaults);
  const breadcrumbData = {
    items: [
      { name: "Home", url: "https://fijidentalcare.in" },
      { name: "Contact", url: "https://fijidentalcare.in/contact" }
    ]
  };

  const mapDirectionsUrl = "https://www.google.com/maps/place/12%C2%B043'24.1%22N+77%C2%B049'48.9%22E/@12.723353,77.83024,17z/data=!3m1!4b1!4m4!3m3!8m2!3d12.723353!4d77.83024!18m1!1e1?entry=ttu&g_ep=EgoyMDI2MDcxNS4wIKXMDSoASAFQAw%3D%3D";
  const mapEmbedUrl = "https://maps.google.com/maps?q=12.723353,%2077.83024&t=&z=16&ie=UTF8&iwloc=&output=embed";

  return (
    <>
      <JsonLd type="BreadcrumbList" data={breadcrumbData} />

      <article className="bg-[#3A2519] dark:bg-[#2B1A12] min-h-screen pt-16 md:pt-24 font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <SectionHeader as="h1"
            title={content.title}
            subtitle={content.subtitle}
            description={content.description}
            align="center"
          />
        </div>
        <div className="tone-light border-t border-border/40 pt-14 pb-20 md:pt-20 md:pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">


          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mt-8">
            
            {/* Contact details & Map */}
            <div className="lg:col-span-6 space-y-6 sm:space-y-8">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                
                {/* Address card */}
                <div className="p-5 sm:p-6 rounded-3xl border border-border bg-[#4A3021]/70 dark:bg-[#2B1A12]/35 space-y-3 shadow-xs">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <h4 className="font-bold text-foreground font-serif text-base">Address</h4>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    M579, Vruksha Plaza, Shop no. 4, Rayakotta Housing Board, Phase 10, Hosur - 635109
                  </p>
                  <a 
                    href={mapDirectionsUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-[10px] font-bold text-accent hover:underline inline-flex items-center gap-1.5 pt-1 uppercase tracking-wider"
                  >
                    <Navigation className="w-3 h-3" /> Get Directions
                  </a>
                </div>

                {/* Phone & WhatsApp card */}
                <div className="p-5 sm:p-6 rounded-3xl border border-border bg-[#4A3021]/70 dark:bg-[#2B1A12]/35 space-y-3 shadow-xs">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <h4 className="font-bold text-foreground font-serif text-base">Phone</h4>
                  </div>
                  <a href="tel:+919442157174" className="text-xs text-muted-foreground hover:text-accent transition-colors block font-medium">
                    +91 94421 57174
                  </a>
                  <a 
                    href="https://wa.me/919442157174?text=Hi%20Fiji%20Dental%20Care,%20I'd%20like%20to%20request%20an%20appointment."
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-[10px] font-bold text-accent hover:underline inline-flex items-center gap-1.5 pt-1 uppercase tracking-wider"
                  >
                    <svg className="w-3.5 h-3.5 fill-[#25D366]" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M17.472 14.382c-.301-.15-1.78-.879-2.056-.979-.276-.1-.476-.15-.677.15-.2.301-.777.979-.953 1.18-.175.2-.351.226-.652.075s-1.272-.469-2.423-1.496c-.896-.799-1.501-1.786-1.677-2.087-.175-.301-.019-.464.132-.614.136-.135.301-.351.451-.527.15-.176.2-.301.301-.502.1-.2.05-.376-.025-.527-.075-.15-.677-1.633-.928-2.235-.244-.587-.493-.507-.677-.517l-.577-.01c-.2 0-.526.075-.802.376-.276.301-1.053 1.029-1.053 2.509s1.078 2.91 1.229 3.111c.15.2 2.122 3.241 5.141 4.545.718.31 1.279.495 1.716.634.721.23 1.377.198 1.896.12.578-.088 1.78-.727 2.031-1.431.251-.703.251-1.305.175-1.431-.075-.125-.276-.201-.577-.351zM12.042 21.666a9.58 9.58 0 0 1-4.887-1.336l-.35-.208-3.633.953.97-3.543-.228-.363a9.588 9.588 0 0 1-1.472-5.116c0-5.304 4.316-9.62 9.625-9.62a9.58 9.58 0 0 1 6.806 2.82 9.58 9.58 0 0 1 2.819 6.8c0 5.305-4.316 9.621-9.629 9.621zM12.042 0C5.402 0 0 5.402 0 12.042c0 2.121.554 4.19 1.608 6.015L0 24l6.113-1.603a12.003 12.003 0 0 0 5.929 1.552h.005c6.638 0 12.04-5.402 12.04-12.043 0-3.218-1.253-6.242-3.528-8.518A11.96 11.96 0 0 0 12.042 0z"/>
                    </svg>
                    WhatsApp Chat
                  </a>
                </div>

                {/* Email card */}
                <div className="p-5 sm:p-6 rounded-3xl border border-border bg-[#4A3021]/70 dark:bg-[#2B1A12]/35 space-y-3 shadow-xs">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <h4 className="font-bold text-foreground font-serif text-base">Email</h4>
                  </div>
                  <a href="mailto:drajila@fijidentalcare.com" className="text-xs text-muted-foreground hover:text-accent transition-colors block">
                    drajila@fijidentalcare.com
                  </a>
                </div>

                {/* Hours card */}
                <div className="p-5 sm:p-6 rounded-3xl border border-border bg-[#4A3021]/70 dark:bg-[#2B1A12]/35 space-y-3 shadow-xs">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent shrink-0">
                      <Clock className="w-4 h-4" />
                    </div>
                    <h4 className="font-bold text-foreground font-serif text-base">Clinic Hours</h4>
                  </div>
                  <p className="text-xs text-muted-foreground leading-normal whitespace-pre-line">
                    {content.hours}
                  </p>
                  {content.hoursNote && (
                    <p className="text-[10px] text-[#F0E3D1] font-semibold uppercase">{content.hoursNote}</p>
                  )}
                </div>

              </div>

              {/* Styled Embedded Map */}
              <div className="h-[300px] sm:h-[340px] rounded-3xl overflow-hidden border border-border relative shadow-md">
                <div className="absolute inset-0 bg-[#4A3021]/5 pointer-events-none z-10 mix-blend-color" />
                <iframe
                  src={mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: 'contrast(1.05) saturate(0.85) sepia(0.2)' }}
                  allowFullScreen={true}
                  loading="lazy"
                  title="Fiji Dental Care Hosur Map"
                  className="w-full h-full relative z-0"
                />
              </div>

            </div>

            {/* Contact / Message Form */}
            <div className="lg:col-span-6">
              <ContactForm />
            </div>

          </div>

        </div>
      </div>
    </article>
    </>
  );
}
