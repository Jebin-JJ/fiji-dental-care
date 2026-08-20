"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { doctor } from '@/lib/db';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles, Award } from 'lucide-react';
import { MouseTiltContainer } from '@/components/shared/three-d-decorations';
import { useCmsContent } from '@/hooks/use-cms-content';

const fallbackDoctor = {
  doctorName: 'Dr. Ajila Theresita',
  qualifications: 'MDS (Prosthodontics and Implantology)',
  bio: 'Dr. Ajila Theresita, MDS, is a highly trained Prosthodontist and Implantologist dedicated to restoring smiles with precision and artistry. Specializing in dental implants, full-mouth rehabilitation, crowns, bridges, and smile makeovers, Dr. Ajila combines clinical excellence with a gentle, patient-centered approach. With a strong foundation in advanced prosthodontic techniques, she is passionate about helping patients regain not just their bite, but their confidence.',
  specializations: 'Dental Implants, Full-Mouth Rehabilitation, Crowns & Bridges, Smile Makeovers & Aesthetics',
  profileImage: '/images/dental_profile_aji.webp'
};

export function MeetDoctorTeaser() {
  const content = useCmsContent('meet-the-doctor', fallbackDoctor);
  return (
    <section className="py-20 md:py-28 bg-[#F8F3EB]/30 dark:bg-[#1A120B]/20 relative overflow-hidden border-t border-border">
      {/* Background decoration */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Visual Column - Large Avatar Profile (5 cols) */}
          <div className="lg:col-span-5 relative">
            <MouseTiltContainer className="relative w-full aspect-[4/5] max-w-[380px] lg:max-w-none mx-auto rounded-3xl overflow-hidden glass p-4 bg-[#F8F3EB]/40 dark:bg-[#2D2118]/40 shadow-2xl">
              <div className="w-full h-full rounded-2xl bg-gradient-to-br from-[#4A3428] via-[#2D2118] to-[#1A120B] relative overflow-hidden flex flex-col items-center justify-center p-6 text-center select-none">
                <div className="absolute inset-0 bg-[radial-gradient(rgba(201,166,107,0.15)_1px,transparent_1px)] bg-[size:1.25rem_1.25rem] opacity-35" />
                
                {/* Large Monogram Logo */}
                <div className="relative z-10 w-28 h-28 rounded-full bg-accent/15 border-2 border-accent/30 flex items-center justify-center text-accent font-extrabold text-4xl mb-4 font-serif shadow-xl">
                  AT
                </div>

                <span className="relative z-10 text-[9px] uppercase font-bold tracking-widest text-accent bg-accent/15 px-3 py-1 rounded-full border border-accent/25">
                  Chief Specialist
                </span>
                
                <h4 className="text-xl font-bold mt-4 text-white font-serif">{content.doctorName}</h4>
                <p className="text-xs text-accent mt-0.5 font-sans font-semibold uppercase tracking-wider">Founder & Chief Specialist</p>

                {content.profileImage && content.profileImage.startsWith('/') && (
                  <Image
                    src={content.profileImage}
                    alt={content.doctorName}
                    fill
                    className="object-cover opacity-55 mix-blend-luminosity hover:opacity-85 hover:mix-blend-normal transition-all duration-500"
                    onError={(e) => {
                      // fallback to monogram layout
                    }}
                  />
                )}
              </div>
            </MouseTiltContainer>
          </div>

          {/* Bio Description Column (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <span className="text-[10px] font-bold tracking-widest text-accent uppercase bg-accent/10 px-3 py-1 rounded-full inline-block font-sans">
              Meet Dr. Ajila Theresita
            </span>
            
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-foreground font-serif leading-tight">
              Led by a Specialist You Can Trust
            </h2>

            <p className="text-muted-foreground leading-relaxed text-sm md:text-base font-sans">
              {content.bio}
            </p>

            {/* Slogan Quote Block */}
            <div className="p-6 rounded-3xl border-l-4 border-accent bg-[#F8F3EB]/65 dark:bg-[#2D2118]/45 relative overflow-hidden pl-8">
              <span className="absolute -top-6 -left-2 text-accent/15 text-7xl font-serif">“</span>
              <p className="text-sm font-medium text-foreground/90 italic font-serif leading-relaxed relative z-10">
                "{content.bio.split('. ').slice(-1)[0] || 'My goal is to give every patient a smile that feels natural, functions perfectly, and lasts a lifetime.'}"
              </p>
              <cite className="block text-[10px] uppercase font-bold tracking-widest text-accent mt-3 not-italic font-sans">— {content.doctorName}, MDS</cite>
            </div>

            <div className="flex flex-wrap gap-4 pt-2 font-sans">
              <Link href="/appointment">
                <Button variant="premium" className="flex items-center gap-1.5 bg-accent text-primary-foreground font-bold btn-magnetic">
                  <span>Book a Consultation with Dr. Ajila</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Button>
              </Link>
              <Link href="/meet-the-doctor">
                <Button variant="outline" className="border-border hover:bg-secondary/10">
                  Read Full Profile
                </Button>
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
export default MeetDoctorTeaser;
