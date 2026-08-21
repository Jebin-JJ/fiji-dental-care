"use client";

import React from 'react';
import { SectionHeader } from '@/components/shared/section-header';
import { MapPin, Phone, Mail, Clock, Navigation, Calendar } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function MapSection() {
  const mapDirectionsUrl = "https://www.google.com/maps/place/12%C2%B043'24.1%22N+77%C2%B049'48.9%22E/@12.723353,77.83024,17z/data=!3m1!4b1!4m4!3m3!8m2!3d12.723353!4d77.83024!18m1!1e1?entry=ttu&g_ep=EgoyMDI2MDcxNS4wIKXMDSoASAFQAw%3D%3D";
  
  // Custom embed map centered around coordinates 12.723353, 77.83024 (Hosur)
  const mapEmbedUrl = "https://maps.google.com/maps?q=12.723353,%2077.83024&t=&z=16&ie=UTF8&iwloc=&output=embed";

  return (
    <section className="py-20 md:py-28 bg-[#F8F3EB]/30 dark:bg-[#1A120B]/20 relative overflow-hidden border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <SectionHeader
          title="Visit Us in Hosur"
          subtitle="Location & Contact"
          description="We'd love to welcome you to Fiji Dental Care. Book your appointment today and take the first step toward a healthier, more confident smile."
          align="center"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch mt-8">
          
          {/* Contact Details Card (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between p-6 md:p-8 rounded-3xl border border-border bg-[#F8F3EB]/60 dark:bg-[#2D2118]/25 relative overflow-hidden">
            <div className="space-y-6">
              <div className="space-y-2">
                <span className="text-[9px] font-bold tracking-widest text-accent uppercase font-sans">
                  Dental Office Details
                </span>
                <h3 className="text-2xl font-black text-foreground font-serif">
                  Fiji Dental Care
                </h3>
              </div>

              <div className="space-y-5 text-sm font-sans">
                <div className="flex gap-3.5 items-start">
                  <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-semibold text-foreground text-xs uppercase tracking-wider">Address</h5>
                    <p className="text-muted-foreground mt-0.5 text-xs">M579, Vruksha Plaza, Shop no. 4, Rayakotta Housing Board, Phase 10, Hosur - 635109</p>
                  </div>
                </div>

                <div className="flex gap-3.5 items-start">
                  <Phone className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-semibold text-foreground text-xs uppercase tracking-wider">Phone</h5>
                    <a href="tel:+919442157174" className="text-muted-foreground hover:text-accent transition-colors text-xs block mt-0.5">
                      +91 94421 57174
                    </a>
                  </div>
                </div>

                <div className="flex gap-3.5 items-start">
                  <Mail className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-semibold text-foreground text-xs uppercase tracking-wider">Email</h5>
                    <a href="mailto:drajila@fijidentalcare.com" className="text-muted-foreground hover:text-accent transition-colors text-xs block mt-0.5">
                      drajila@fijidentalcare.com
                    </a>
                  </div>
                </div>

                <div className="flex gap-3.5 items-start">
                  <Clock className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-semibold text-foreground text-xs uppercase tracking-wider">Clinic Hours</h5>
                    <p className="text-muted-foreground text-xs mt-0.5 leading-normal">
                      Mon, Wed – Sun: 11:00 AM – 8:00 PM<br />
                      Tue: 4:00 PM – 8:00 PM
                    </p>
                    <p className="text-[10px] text-slate-500 font-medium">Open All Days of the Week</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-8 font-sans">
              <Link href="/appointment" className="flex-1">
                <Button className="w-full bg-accent text-primary-foreground font-bold btn-magnetic" size="lg">
                  <Calendar className="w-4 h-4 mr-2" />
                  Book Appointment
                </Button>
              </Link>
              <a href={mapDirectionsUrl} target="_blank" rel="noopener noreferrer" className="flex-1">
                <Button variant="outline" className="w-full border-border hover:bg-secondary/15" size="lg">
                  <Navigation className="w-4 h-4 mr-2" />
                  Get Directions
                </Button>
              </a>
            </div>
          </div>

          {/* Embedded Google Map (7 cols) */}
          <div className="lg:col-span-7 h-[380px] md:h-auto rounded-3xl overflow-hidden border border-border shadow-md relative">
            {/* Overlay to style Map dynamically using CSS filters to blend in with warm theme */}
            <div className="absolute inset-0 bg-[#4A3428]/5 pointer-events-none z-10 mix-blend-color" />
            <iframe
              src={mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'contrast(1.05) saturate(0.85) sepia(0.2)' }}
              allowFullScreen={true}
              loading="lazy"
              title="Fiji Dental Care Hosur Map Location"
              className="w-full h-full relative z-0"
            />
          </div>

        </div>

      </div>
    </section>
  );
}
export default MapSection;
