"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { JsonLd } from '@/components/shared/json-ld';
import { Calendar, FileText, Star } from 'lucide-react';
import { useCmsContent } from '@/hooks/use-cms-content';
import { doctorFallback } from '@/lib/home-content';

export default function MeetDoctorPage() {
  const content = useCmsContent('meet-the-doctor', doctorFallback);
  const breadcrumbData = {
    items: [
      { name: "Home", url: "https://fijidentalcare.in" },
      { name: "Meet the Doctor", url: "https://fijidentalcare.in/meet-the-doctor" }
    ]
  };

  const badges = [
    "MDS — Dr. MGR University",
    "Prosthodontics & Crown & Bridge",
    "IDA member"
  ];

  const specialties = [
    "Dental implants",
    "Crowns & bridges",
    "Full-mouth rehabilitation",
    "Veneers",
    "Dentures"
  ];

  return (
    <>
      <JsonLd type="BreadcrumbList" data={breadcrumbData} />

      <article className="bg-[#3A2519] dark:bg-[#2B1A12] min-h-screen py-16 md:py-24 font-sans text-foreground relative overflow-hidden">
        
        {/* Soft Background Gradients */}
        <div className="absolute top-[10%] left-[-15%] w-[50%] aspect-square rounded-full bg-[radial-gradient(ellipse_at_center,rgba(201,166,107,0.06),transparent_60%)] pointer-events-none" />
        <div className="absolute bottom-[10%] right-[-15%] w-[50%] aspect-square rounded-full bg-[radial-gradient(ellipse_at_center,rgba(74,52,40,0.05),transparent_60%)] pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Column: Portrait & Avatar Card */}
            <div className="lg:col-span-5 relative">
              <div className="w-full rounded-3xl border border-border bg-[#4A3021]/70 dark:bg-[#2B1A12]/35 p-6 shadow-2xl relative overflow-hidden group">
                <div className="absolute inset-0 w-full h-full -z-10 bg-[radial-gradient(rgba(201,166,107,0.1)_1px,transparent_1px)] bg-[size:1rem_1rem] opacity-35" />
                
                {/* Header Profile Info inside Left Card */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full bg-accent/15 border border-accent/20 flex items-center justify-center text-accent font-extrabold text-2xl font-serif shadow-sm shrink-0">
                    AT
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 text-accent font-semibold text-[10px] uppercase tracking-wider bg-accent/10 px-2.5 py-0.5 rounded-full w-fit">
                      <Star className="w-3 h-3 fill-accent" /> Lead dentist
                    </div>
                    <h1 className="text-xl font-bold text-foreground font-serif mt-1">{content.doctorName}</h1>
                    <p className="text-xs text-muted-foreground font-medium font-sans">{content.qualifications}</p>
                  </div>
                </div>

                {/* Doctor Portrait Image */}
                <div className="w-full aspect-[4/5] rounded-2xl overflow-hidden relative border border-accent/20 bg-[#4A3021] dark:bg-[#2B1A12]">
                  <Image 
                    src={content.profileImage} 
                    alt={`${content.doctorName} MDS`} 
                    fill
                    sizes="(max-width: 767px) 100vw, 400px"
                    className="object-cover transition-transform duration-700 group-hover:scale-102"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent" />
                </div>
              </div>
            </div>

            {/* Right Column: Bio Copy & Badges */}
            <div className="lg:col-span-7 space-y-8 text-left">
              
              {/* Badges Panel */}
              <div className="flex flex-wrap gap-3">
                {badges.map((b, i) => (
                  <span key={i} className="text-xs font-semibold text-muted-foreground bg-[#4A3021] dark:bg-[#2B1A12] border border-border px-4 py-2 rounded-xl shadow-sm">
                    {b}
                  </span>
                ))}
              </div>

              {/* Specializes in Panel */}
              <div className="space-y-3 font-sans">
                <span className="text-[10px] font-bold tracking-widest text-accent uppercase block">
                  Specialises in
                </span>
                <div className="flex flex-wrap gap-2.5">
                  {specialties.map((s, i) => (
                    <span key={i} className="text-xs font-bold text-[#DCC7AC] dark:text-[#DCC7AC] bg-accent/10 border border-accent/15 px-3.5 py-1.5 rounded-full shadow-inner">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* Doctor Bio Copy */}
              <div className="space-y-6 text-foreground/90 text-sm md:text-base leading-relaxed font-sans">
                <p>{content.bio}</p>
              </div>

              {/* CTA Action Panel */}
              <div className="flex flex-wrap gap-4 pt-4 font-sans">
                <Link href="/appointment">
                  <Button variant="premium" className="bg-[#D6AD63] text-[#2B1A12] dark:bg-[#3A2519] dark:text-[#D6AD63] border border-[#D6AD63]/30 hover:bg-[#E8C77E] hover:text-[#2B1A12] font-bold shadow-xl shadow-black/10 px-8 py-6 rounded-2xl btn-magnetic transition-all duration-300 text-xs">
                    <Calendar className="w-4 h-4 mr-2" /> Book with Dr. Ajila
                  </Button>
                </Link>
                <Link href="/meet-the-doctor">
                  <Button variant="outline" className="border-border text-foreground hover:bg-secondary/15 rounded-2xl px-6 py-6 text-xs">
                    <FileText className="w-4 h-4 mr-2 text-accent" /> Full profile
                  </Button>
                </Link>
              </div>

            </div>

          </div>
        </div>
      </article>
    </>
  );
}
export const dynamic = 'force-static';
