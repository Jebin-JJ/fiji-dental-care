"use client";

import React from 'react';
import { AppointmentForm } from '@/components/shared/appointment-form';
import { Sparkles, ShieldCheck, Stethoscope, Star } from 'lucide-react';
import { doctor } from '@/lib/db';

export function AppointmentCTA() {
  return (
    <section id="appointment-section" className="py-20 md:py-28 bg-[#FFF8F0] dark:bg-[#1A120B] relative overflow-hidden border-t border-border">
      {/* Background blur effects */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-accent/3 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Informational Column */}
          <div className="lg:col-span-6 space-y-6">
            <span className="text-[10px] font-bold tracking-widest text-accent uppercase bg-accent/10 px-3 py-1 rounded-full inline-block font-sans">
              Priority Booking
            </span>
            
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-foreground font-serif leading-tight">
              Ready for a Healthier, More Confident Smile?
            </h2>
            
            <p className="text-muted-foreground leading-relaxed text-sm md:text-base font-sans">
              Book your appointment with Dr. Ajila Theresita today. Our clinic coordinator will contact you immediately via phone or WhatsApp to finalize your booking details and confirm your preferred slot.
            </p>

            <div className="space-y-4 pt-4 border-t border-border/85 max-w-md font-sans">
              <div className="flex gap-3">
                <div className="w-10 h-10 rounded-xl bg-accent/5 dark:bg-accent/10 border border-accent/10 flex items-center justify-center text-accent shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-foreground text-sm font-serif">MDS Specialist Consultations</h4>
                  <p className="text-xs text-muted-foreground mt-0.5">Your evaluation is supervised directly by a qualified Prosthodontist & Implantologist.</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-10 h-10 rounded-xl bg-accent/5 dark:bg-accent/10 border border-accent/10 flex items-center justify-center text-accent shrink-0">
                  <Stethoscope className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-foreground text-sm font-serif">Painless Clinical Protocols</h4>
                  <p className="text-xs text-muted-foreground mt-0.5">We utilize rotary files, lasers, and computerized anesthetic techniques to maximize comfort.</p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2 font-sans">
              <div className="flex text-accent">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              <span className="text-xs text-muted-foreground font-semibold">Specialist-led dental care located in Hosur.</span>
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-6">
            <AppointmentForm />
          </div>

        </div>
      </div>
    </section>
  );
}
export default AppointmentCTA;
