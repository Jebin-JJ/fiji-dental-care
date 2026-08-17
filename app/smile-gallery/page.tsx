"use client";

import React, { useState } from 'react';
import { SectionHeader } from '@/components/shared/section-header';
import { BeforeAfterSlider } from '@/components/shared/before-after-slider';
import { JsonLd } from '@/components/shared/json-ld';
import { galleryCases } from '@/lib/db';
import { X, Sparkles, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useCmsContent } from '@/hooks/use-cms-content';

const fallbackGallery = {
  title: 'Real Smiles, Real Transformations',
  subtitle: 'Smile Gallery',
  description: 'Explore our clinic\'s collection of smile transformations achieved through implants, cosmetic treatments, and full-mouth restorations in Hosur.'
};

export default function SmileGalleryPage() {
  const content = useCmsContent('gallery', fallbackGallery);
  const [selectedCaseIdx, setSelectedCaseIdx] = useState<number | null>(null);

  const breadcrumbData = {
    items: [
      { name: "Home", url: "https://fijidentalcare.in" },
      { name: "Smile Gallery", url: "https://fijidentalcare.in/smile-gallery" }
    ]
  };

  return (
    <>
      <JsonLd type="BreadcrumbList" data={breadcrumbData} />

      <article className="bg-[#FFF8F0] dark:bg-[#1A120B] min-h-screen py-16 md:py-24 font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <SectionHeader
            title={content.title}
            subtitle={content.subtitle}
            description={content.description}
            align="center"
          />

          {/* Interactive Masonry Grid representing cases */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mt-12">
            {galleryCases.map((c, idx) => (
              <div 
                key={c.id} 
                className="group border border-border bg-[#F8F3EB]/45 dark:bg-[#2D2118]/25 rounded-3xl p-6 relative overflow-hidden flex flex-col justify-between hover:border-accent/30 transition-all duration-300 shadow-sm cursor-pointer"
                onClick={() => setSelectedCaseIdx(idx)}
              >
                <div>
                  <span className="text-[9px] font-bold tracking-widest text-accent uppercase font-sans bg-accent/10 px-2.5 py-1 rounded w-fit block mb-4 border border-accent/20">
                    {c.category}
                  </span>
                  
                  <h3 className="text-xl font-bold text-foreground font-serif mb-2 group-hover:text-accent transition-colors">
                    {c.title}
                  </h3>
                  
                  <p className="text-xs text-muted-foreground leading-relaxed font-sans mb-6">
                    {c.description}
                  </p>
                </div>

                <div className="relative aspect-video rounded-2xl overflow-hidden border border-border shadow-inner">
                  {/* Subtle hover prompt overlay */}
                  <div className="absolute inset-0 bg-[#2D2118]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex items-center justify-center">
                    <span className="text-xs font-bold text-white uppercase tracking-wider bg-accent/90 px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-md">
                      <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                      View Interactive Slider
                    </span>
                  </div>
                  
                  {/* Static double image split preview representation */}
                  <div className="w-full h-full flex">
                    <div className="w-1/2 bg-slate-800 relative border-r border-white/20">
                      <div className="absolute inset-0 bg-gradient-to-tr from-amber-950 to-orange-950 flex items-center justify-center text-center p-3">
                        <span className="text-[10px] font-bold text-amber-200">Before</span>
                      </div>
                    </div>
                    <div className="w-1/2 bg-[#2D2118] relative">
                      <div className="absolute inset-0 bg-gradient-to-br from-[#4A3428] to-[#1A120B] flex items-center justify-center text-center p-3">
                        <span className="text-[10px] font-bold text-accent">After</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-border/60 text-xs font-bold text-accent text-right">
                  Click to open slider
                </div>
              </div>
            ))}
          </div>

          {/* Lightbox / Modal for active case interactive slider */}
          {selectedCaseIdx !== null && (
            <div className="fixed inset-0 z-50 bg-[#1A120B]/90 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6 md:p-10 animate-fade-in">
              <div 
                className="absolute inset-0 z-0" 
                onClick={() => setSelectedCaseIdx(null)} 
              />
              
              <div className="bg-[#FFF8F0] dark:bg-[#2D2118] border border-accent/25 rounded-3xl p-6 md:p-8 max-w-4xl w-full relative z-10 shadow-2xl flex flex-col md:flex-row gap-6 md:gap-8 items-center max-h-[90vh] overflow-y-auto">
                {/* Close Button */}
                <button
                  onClick={() => setSelectedCaseIdx(null)}
                  className="absolute top-4 right-4 p-2 rounded-xl bg-background/50 border border-border text-foreground hover:text-accent transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Left Side: Before-After interactive canvas */}
                <div className="w-full md:w-3/5">
                  <BeforeAfterSlider
                    beforeImage={galleryCases[selectedCaseIdx].beforeImage}
                    afterImage={galleryCases[selectedCaseIdx].afterImage}
                    beforeLabel="Before Treatment"
                    afterLabel="Beautiful Restoration"
                  />
                </div>

                {/* Right Side: Case particulars */}
                <div className="w-full md:w-2/5 space-y-4 text-left">
                  <span className="text-[9px] font-bold tracking-widest text-accent uppercase bg-accent/15 px-3 py-1 rounded-full border border-accent/20 w-fit block font-sans">
                    {galleryCases[selectedCaseIdx].category}
                  </span>
                  
                  <h3 className="text-2xl font-black text-foreground font-serif leading-tight">
                    {galleryCases[selectedCaseIdx].title}
                  </h3>
                  
                  <p className="text-xs text-muted-foreground leading-relaxed font-sans">
                    {galleryCases[selectedCaseIdx].description}
                  </p>

                  <div className="pt-4 border-t border-border/80 space-y-2.5 text-xs font-semibold text-foreground/80 font-sans">
                    <div className="flex gap-2.5 items-center">
                      <Sparkles className="w-4 h-4 text-accent" />
                      <span>Specialist Prosthodontist care</span>
                    </div>
                    <div className="flex gap-2.5 items-center">
                      <Sparkles className="w-4 h-4 text-accent" />
                      <span>Micro-aesthetic CAD/CAM design</span>
                    </div>
                  </div>

                  <div className="pt-6">
                    <Link href="/appointment" onClick={() => setSelectedCaseIdx(null)} className="w-full">
                      <Button className="w-full bg-accent text-primary-foreground font-bold btn-magnetic" size="lg">
                        Request Smile Consultation
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Clinical advisory */}
          <div className="mt-20 glass bg-[#F8F3EB]/50 dark:bg-[#2D2118]/30 border border-accent/25 rounded-3xl p-6 max-w-3xl mx-auto flex gap-4 items-start font-sans">
            <AlertCircle className="w-6 h-6 text-accent shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h5 className="font-bold text-foreground text-sm font-serif">Clinical Image Notice</h5>
              <p className="text-xs text-muted-foreground leading-relaxed">All images representing dental diagnostics and before/after treatments are for documentation purposes only. Individual results vary based on oral environment parameters and bone structures.</p>
            </div>
          </div>

        </div>
      </article>
    </>
  );
}
