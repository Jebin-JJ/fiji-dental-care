import React from 'react';
import { Metadata } from 'next';
import { SectionHeader } from '@/components/shared/section-header';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Privacy Policy",
    description:
      "Fiji Dental Care Privacy Policy. Learn how we collect, store and process patient diagnostic records and appointment queries securely.",
    path: '/privacy-policy',
  }),
};

export default function PrivacyPolicyPage() {
  return (
    <section className="py-16 md:py-24 bg-[#3A2519] dark:bg-[#2B1A12] font-sans">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader as="h1"
          title="Privacy Policy"
          subtitle="Legal"
          description="Last updated: July 18, 2026. This privacy policy describes our policies on the collection, use and disclosure of your clinical records."
          align="left"
        />

        <div className="prose dark:prose-invert max-w-none text-muted-foreground text-sm leading-relaxed space-y-6">
          <div className="space-y-2">
            <h3 className="text-lg font-bold text-foreground font-serif">1. Collection of Personal & Health Data</h3>
            <p>
              We collect information you provide directly to us when requesting appointments or sending queries. This includes your name, phone number, email address, choice of dental service, preferred date/time, and any dental symptoms or medical history notes you voluntarily share.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-lg font-bold text-foreground font-serif">2. Use of Information</h3>
            <p>
              We use your submitted contact information strictly to coordinate appointment bookings, confirm clinic slot times, respond to dental queries, and issue post-treatment care directions. We do not sell, distribute, or lease your personal information to third parties.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-lg font-bold text-foreground font-serif">3. Security of Clinical Records</h3>
            <p>
              Patient dental records, digital X-rays, and 3D CBCT scans are stored on secure local clinical databases accessible only by authorized MDS specialists and administrative coordination team members.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-lg font-bold text-foreground font-serif">4. Contacting Us</h3>
            <p>
              If you have any questions regarding this privacy policy or wish to request erasure of your appointment query records, contact our privacy desk at: <a href="mailto:privacy@fijidentalcare.in" className="text-accent hover:underline">privacy@fijidentalcare.in</a>.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
