import React from 'react';
import { Metadata } from 'next';
import { SectionHeader } from '@/components/shared/section-header';
import { ContactForm } from '@/components/shared/contact-form';
import { JsonLd } from '@/components/shared/json-ld';
import { MapPin, Phone, Mail, Clock, MessageSquare, Navigation } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: "Contact Us | Fiji Dental Care Hosur",
  description: "Get directions, contact numbers, and clinical schedule for Fiji Dental Care Hosur. Request appointments or message our coordinator on WhatsApp.",
  alternates: {
    canonical: "https://fijidentalcare.in/contact",
  }
};

export default function ContactPage() {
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

      <article className="bg-[#FFF8F0] dark:bg-[#1A120B] min-h-screen py-16 md:py-24 font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <SectionHeader
            title="We'd Love to Welcome You"
            subtitle="Contact Us"
            description="Have questions about diagnostic pricing, implants, or booking schedules? Connect with our clinic manager or visit us today."
            align="center"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mt-8">
            
            {/* Contact details & Map */}
            <div className="lg:col-span-6 space-y-8">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                {/* Address card */}
                <div className="p-6 rounded-3xl border border-border bg-[#F8F3EB]/60 dark:bg-[#2D2118]/25 space-y-2">
                  <MapPin className="w-5 h-5 text-accent" />
                  <h4 className="font-bold text-foreground font-serif text-sm">Address</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">M579, Vruksha Plaza, Shop no. 4, Rayakotta Housing Board, Phase 10, Hosur - 635109</p>
                  <a 
                    href={mapDirectionsUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-[10px] font-bold text-accent hover:underline flex items-center gap-1 mt-2 uppercase tracking-wider"
                  >
                    <Navigation className="w-3 h-3" /> Get Directions
                  </a>
                </div>

                {/* Direct Call card */}
                <div className="p-6 rounded-3xl border border-border bg-[#F8F3EB]/60 dark:bg-[#2D2118]/25 space-y-2">
                  <Phone className="w-5 h-5 text-accent" />
                  <h4 className="font-bold text-foreground font-serif text-sm">Phone</h4>
                  <a href="tel:+919442157174" className="text-xs text-muted-foreground hover:text-accent transition-colors block leading-relaxed">
                    +91 94421 57174
                  </a>
                  <a 
                    href="https://wa.me/919442157174?text=Hi%20Fiji%20Dental%20Care,%20I'd%20like%20to%20request%20an%20appointment."
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-[10px] font-bold text-emerald-600 hover:underline flex items-center gap-1 mt-2 uppercase tracking-wider"
                  >
                    <MessageSquare className="w-3 h-3 fill-current" /> WhatsApp Chat
                  </a>
                </div>

                {/* Email card */}
                <div className="p-6 rounded-3xl border border-border bg-[#F8F3EB]/60 dark:bg-[#2D2118]/25 space-y-2">
                  <Mail className="w-5 h-5 text-accent" />
                  <h4 className="font-bold text-foreground font-serif text-sm">Email</h4>
                  <a href="mailto:info@fijidentalcare.in" className="text-xs text-muted-foreground hover:text-accent transition-colors block">
                    info@fijidentalcare.in
                  </a>
                </div>

                {/* Hours card */}
                <div className="p-6 rounded-3xl border border-border bg-[#F8F3EB]/60 dark:bg-[#2D2118]/25 space-y-2">
                  <Clock className="w-5 h-5 text-accent" />
                  <h4 className="font-bold text-foreground font-serif text-sm">Clinic Hours</h4>
                  <p className="text-xs text-muted-foreground leading-normal">
                    Mon, Wed – Sun: 11:00 AM – 8:00 PM<br />
                    Tue: 4:00 PM – 8:00 PM
                  </p>
                  <p className="text-[10px] text-slate-500 font-semibold uppercase">Open All Days of the Week</p>
                </div>

              </div>

              {/* Styled Embedded Map */}
              <div className="h-[320px] rounded-3xl overflow-hidden border border-border relative">
                <div className="absolute inset-0 bg-[#4A3428]/5 pointer-events-none z-10 mix-blend-color" />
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
              <div className="p-6 md:p-8 rounded-3xl border border-border bg-[#F8F3EB]/40 dark:bg-[#2D2118]/20 shadow-xl">
                <h3 className="text-xl font-bold text-foreground font-serif mb-6 text-center">Send Us a Message</h3>
                <ContactForm />
              </div>
            </div>

          </div>

        </div>
      </article>
    </>
  );
}
