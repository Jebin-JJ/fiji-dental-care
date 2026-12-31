import React from 'react';
import { Metadata } from 'next';
import { SectionHeader } from '@/components/shared/section-header';
import { AppointmentForm } from '@/components/shared/appointment-form';
import { JsonLd } from '@/components/shared/json-ld';
import { Clock, Phone, ShieldCheck } from 'lucide-react';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Book an Appointment in Hosur",
    description:
      "Schedule your specialist prosthodontic or implant consultation at Fiji Dental Care. Secure online scheduling with Dr. Ajila Theresita, MDS.",
    path: '/appointment',
  }),
};

export default function AppointmentPage() {
  const breadcrumbData = {
    items: [
      { name: "Home", url: "https://fijidentalcare.in" },
      { name: "Book Appointment", url: "https://fijidentalcare.in/appointment" }
    ]
  };

  return (
    <>
      <JsonLd type="BreadcrumbList" data={breadcrumbData} />

      <article className="bg-[#3A2519] dark:bg-[#2B1A12] min-h-screen pt-16 md:pt-24 font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <SectionHeader as="h1"
            title="Book Your Consultation"
            subtitle="Priority Booking"
            description="Submit your details below to request a priority consultation slot. Our patient care coordinator will call or WhatsApp you within 2 business hours to finalize timings."
            align="center"
          />
        </div>
        <div className="tone-light border-t border-border/40 pt-14 pb-20 md:pt-20 md:pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">


          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mt-8 max-w-5xl mx-auto">
            
            {/* Left informational sidebar */}
            <div className="lg:col-span-5 space-y-6">
              <div className="p-6 rounded-3xl border border-border bg-[#4A3021]/70 dark:bg-[#2B1A12]/35 space-y-4">
                <h3 className="text-lg font-bold text-foreground font-serif">Booking Guidelines</h3>
                
                <div className="space-y-3.5 text-xs text-muted-foreground leading-relaxed">
                  <div className="flex gap-2.5 items-start">
                    <ShieldCheck className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <span>Provide your correct 10-digit phone number so we can reach you.</span>
                  </div>
                  <div className="flex gap-2.5 items-start">
                    <ShieldCheck className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <span>Choose the service representing your symptom/treatment target.</span>
                  </div>
                  <div className="flex gap-2.5 items-start">
                    <ShieldCheck className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <span>Appointments are confirmed subject to doctor weekly schedule timings.</span>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-3xl border border-border bg-[#4A3021]/70 dark:bg-[#2B1A12]/35 space-y-2">
                <Clock className="w-5 h-5 text-accent" />
                <h4 className="font-bold text-foreground font-serif text-sm">Consultation Timings</h4>
                <p className="text-xs text-muted-foreground leading-normal">
                  Monday, Wednesday – Sunday: 11:00 AM – 8:00 PM<br />
                  Tuesday: 4:00 PM – 8:00 PM
                </p>
                <p className="text-[10px] text-[#F0E3D1] font-semibold uppercase">Open All Days of the Week</p>
              </div>

              <div className="p-6 rounded-3xl border border-border bg-[#4A3021]/70 dark:bg-[#2B1A12]/35 space-y-2">
                <Phone className="w-5 h-5 text-accent" />
                <h4 className="font-bold text-foreground font-serif text-sm">Urgent Consultation?</h4>
                <p className="text-xs text-muted-foreground">For dental pain or urgent questions, call direct:</p>
                <a href="tel:+919442157174" className="text-sm font-bold text-accent hover:underline block mt-1">
                  +91 94421 57174
                </a>
              </div>
            </div>

            {/* Right Booking Form */}
            <div className="lg:col-span-7">
              <div className="p-6 md:p-8 rounded-3xl border border-border bg-[#2B1A12]/60 dark:bg-[#2B1A12]/20 shadow-xl">
                <AppointmentForm />
              </div>
            </div>

          </div>

        </div>
      </div>
    </article>
    </>
  );
}
