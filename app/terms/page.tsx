import React from 'react';
import { Metadata } from 'next';
import { SectionHeader } from '@/components/shared/section-header';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Terms of Service",
    description:
      "Fiji Dental Care Terms and Conditions. Review details on dental appointment bookings, cancellations, clinical consultations, and estimates.",
    path: '/terms',
  }),
};

export default function TermsPage() {
  return (
    <section className="py-16 md:py-24 bg-[#3A2519] dark:bg-[#2B1A12] font-sans">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader as="h1"
          title="Terms of Service"
          subtitle="Legal"
          description="Last updated: July 18, 2026. Please review our terms of booking and treatment estimates before scheduling clinic appointments."
          align="left"
        />

        <div className="prose dark:prose-invert max-w-none text-muted-foreground text-sm leading-relaxed space-y-6">
          <div className="space-y-2">
            <h3 className="text-lg font-bold text-foreground font-serif">1. Consultation Scheduling & Cancellations</h3>
            <p>
              By booking an appointment online, you register a priority slot request. Standard confirmation is provided via call/WhatsApp. If you need to cancel or reschedule, please inform our Hosur desk at least 2 hours in advance.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-lg font-bold text-foreground font-serif">2. Estimates & Treatment Plans</h3>
            <p>
              Treatment cost guides (e.g., implants, root canals, dentures) provided online are standard baseline price ranges. Exact clinical estimates are only provided following physical oral examination, 3D CBCT scans, and diagnostic evaluations conducted by our MDS specialist at the clinic.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-lg font-bold text-foreground font-serif">3. Medical Emergencies</h3>
            <p>
              Our emergency dental care lines are active for acute infections, severe trauma, or bleeding. However, general dental appointments scheduled online do not constitute immediate critical hospital trauma services. For standard life-threatening emergencies, please call public healthcare helpline numbers immediately.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
